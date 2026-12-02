import { useRef, useState, useEffect } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useMotionTemplate,
  useReducedMotion,
} from "framer-motion";

// Curva editorial compartida para entradas en scroll
export const REVEAL_EASE = [0.22, 1, 0.36, 1];
export const REVEAL_VIEWPORT = { once: true, amount: 0.15 };

export const fadeUpVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: REVEAL_EASE },
  },
};

export const staggerContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

/**
 * Detecta si el dispositivo principal tiene puntero fino y hover real (mouse/trackpad).
 * En pantallas táctiles evita cálculos de cursor para mantener 60fps.
 */
export function usePointerFine() {
  const [isFine, setIsFine] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setIsFine(mq.matches);
    update();

    if (mq.addEventListener) {
      mq.addEventListener("change", update);
      return () => mq.removeEventListener("change", update);
    }
    mq.addListener(update);
    return () => mq.removeListener(update);
  }, []);

  return isFine;
}

/**
 * A) Botón Magnético:
 * - En PC con mouse: sigue suavemente al cursor (factor 0.25) mientras el contenido
 *   interno se desplaza ligeramente en sentido inverso (factor -0.12) con física spring.
 * - En móvil / táctil: feedback táctil nítido (whileTap scale 0.96).
 */
export function MagneticButton({
  children,
  className = "",
  innerClassName = "inline-flex items-center justify-center gap-2.5",
  href,
  type = "button",
  onClick,
  disabled = false,
  ...rest
}) {
  const ref = useRef(null);
  const isPointerFine = usePointerFine();
  const prefersReducedMotion = useReducedMotion();
  const enableMagnet = isPointerFine && !prefersReducedMotion && !disabled;

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const rawInnerX = useMotionValue(0);
  const rawInnerY = useMotionValue(0);

  const springConfig = { stiffness: 260, damping: 18, mass: 0.55 };
  const x = useSpring(rawX, springConfig);
  const y = useSpring(rawY, springConfig);
  const innerX = useSpring(rawInnerX, springConfig);
  const innerY = useSpring(rawInnerY, springConfig);

  const handleMouseMove = (e) => {
    if (!enableMagnet || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const offsetX = e.clientX - (rect.left + rect.width / 2);
    const offsetY = e.clientY - (rect.top + rect.height / 2);

    rawX.set(offsetX * 0.25);
    rawY.set(offsetY * 0.25);
    rawInnerX.set(-offsetX * 0.12);
    rawInnerY.set(-offsetY * 0.12);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
    rawInnerX.set(0);
    rawInnerY.set(0);
  };

  const Component = href ? motion.a : motion.button;

  return (
    <Component
      ref={ref}
      href={href}
      type={href ? undefined : type}
      onClick={onClick}
      disabled={href ? undefined : disabled}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={enableMagnet ? { x, y } : undefined}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
      className={className}
      {...rest}
    >
      <motion.span
        style={enableMagnet ? { x: innerX, y: innerY } : undefined}
        className={innerClassName}
      >
        {children}
      </motion.span>
    </Component>
  );
}

/**
 * B) Tilt 3D Suave:
 * - En PC con mouse: inclinación sutil hacia el cursor (máx ±8deg, perspective 1000px)
 *   con brillo especular sutil y retorno elástico al salir.
 * - En móvil: entrada animada limpia y whileTap={{ scale: 0.98 }} sin bloquear scroll.
 */
export function TiltCard({
  children,
  className = "",
  maxTilt = 8,
  as = "div",
  ...rest
}) {
  const ref = useRef(null);
  const isPointerFine = usePointerFine();
  const prefersReducedMotion = useReducedMotion();
  const enableTilt = isPointerFine && !prefersReducedMotion;

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);
  const glareOpacity = useMotionValue(0);

  const springConfig = { stiffness: 220, damping: 20, mass: 0.6 };
  const rotateX = useSpring(rawRotateX, springConfig);
  const rotateY = useSpring(rawRotateY, springConfig);
  const smoothGlareOpacity = useSpring(glareOpacity, {
    stiffness: 200,
    damping: 25,
  });

  const glareBg = useMotionTemplate`radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255, 255, 255, 0.24) 0%, rgba(255, 255, 255, 0) 62%)`;

  const handleMouseMove = (e) => {
    if (!enableTilt || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    rawRotateY.set((px - 0.5) * 2 * maxTilt);
    rawRotateX.set((0.5 - py) * 2 * maxTilt);
    glareX.set(px * 100);
    glareY.set(py * 100);
    glareOpacity.set(1);
  };

  const handleMouseLeave = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
    glareOpacity.set(0);
  };

  const MotionTag = as === "article" ? motion.article : motion.div;

  return (
    <MotionTag
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={
        enableTilt
          ? {
              transformPerspective: 1000,
              rotateX,
              rotateY,
              transformStyle: "preserve-3d",
            }
          : undefined
      }
      whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
      className={`relative ${className}`}
      {...rest}
    >
      {children}
      {enableTilt && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] z-20"
          style={{
            background: glareBg,
            opacity: smoothGlareOpacity,
          }}
        />
      )}
    </MotionTag>
  );
}

/**
 * C) Spotlight Sutil en Bloques Oscuros:
 * - En PC con mouse: resplandor cálido crema/caramelo (rgba(244,236,227,0.12))
 *   sigue al cursor sobre los bordes y el fondo oscuro.
 */
export function SpotlightCard({ children, className = "", ...rest }) {
  const ref = useRef(null);
  const isPointerFine = usePointerFine();
  const prefersReducedMotion = useReducedMotion();
  const enableSpotlight = isPointerFine && !prefersReducedMotion;

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const spotOpacity = useMotionValue(0);

  const smoothOpacity = useSpring(spotOpacity, {
    stiffness: 220,
    damping: 26,
  });

  const spotlightBg = useMotionTemplate`radial-gradient(280px circle at ${mouseX}px ${mouseY}px, rgba(244, 236, 227, 0.12), transparent 72%)`;

  const handleMouseMove = (e) => {
    if (!enableSpotlight || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
    spotOpacity.set(1);
  };

  const handleMouseLeave = () => {
    spotOpacity.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative overflow-hidden ${className}`}
      {...rest}
    >
      {enableSpotlight && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] z-0"
          style={{
            background: spotlightBg,
            opacity: smoothOpacity,
          }}
        />
      )}
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}

/**
 * D) Underline Draw Editorial:
 * - Línea inferior animada en #A67C52 que se dibuja de izquierda a derecha
 *   (scaleX: 0 -> 1, origin-left, duration-300).
 */
export function EditorialLink({ children, href, className = "", onClick, ...rest }) {
  return (
    <a
      href={href}
      onClick={onClick}
      className={`group relative inline-block py-1 ${className}`}
      {...rest}
    >
      <span>{children}</span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-0 bottom-0 h-[1.5px] w-full bg-[#A67C52] origin-left scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100"
      />
    </a>
  );
}
