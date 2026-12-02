import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  ChevronUp,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  ArrowRight,
  HeartHandshake,
} from "lucide-react";
import { HERO_CAKES } from "../data/cakes";
import SafeImage from "./SafeImage";
import { MagneticButton, REVEAL_EASE } from "./MotionEffects";

export default function Hero({ onCustomizeClick }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  const total = HERO_CAKES.length;
  const activeCake = HERO_CAKES[activeIndex];
  const prevIndex = (activeIndex - 1 + total) % total;
  const nextIndex = (activeIndex + 1) % total;
  const prevCake = HERO_CAKES[prevIndex];
  const nextCake = HERO_CAKES[nextIndex];

  const handlePrev = () => setActiveIndex((prev) => (prev - 1 + total) % total);
  const handleNext = () => setActiveIndex((prev) => (prev + 1) % total);

  return (
    <section
      id="inicio"
      className="relative min-h-[calc(100vh-76px)] flex items-center overflow-hidden bg-[#F4ECE3] py-6 sm:py-8 lg:py-10"
    >
      {/* Textura editorial muy sutil sobre crema cálido */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            "radial-gradient(rgba(44, 27, 18, 0.055) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      {/* Resplandor cálido muy ligero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-1/4 w-96 h-96 rounded-full bg-[#EBDCD0]/65 blur-3xl"
      />

      <div className="relative z-10 max-w-7xl w-full mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
        {/* Columna Izquierda: Contenido Editorial + 2 CTAs */}
        <div className="lg:col-span-5 space-y-4 sm:space-y-5 text-left order-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCake.id}
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: REVEAL_EASE }}
              className="space-y-3.5 sm:space-y-4"
            >
              <span className="inline-flex items-center gap-2 rounded-full bg-[#EBDCD0] px-4 py-1.5 text-[11px] sm:text-xs font-bold uppercase tracking-[0.16em] text-[#2C1B12]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#A67C52]" />
                {activeCake.badge}
              </span>

              <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.95rem] xl:text-[3.35rem] font-bold text-[#2C1B12] leading-[1.08] tracking-tight">
                {activeCake.title}
              </h1>

              <p className="text-sm sm:text-base text-[#2C1B12]/78 leading-relaxed max-w-lg">
                {activeCake.subtitle}
              </p>

              <p className="text-xs sm:text-sm font-semibold text-[#A67C52] tracking-wide">
                {activeCake.metaText}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* Botones de Acción */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
            <MagneticButton
              type="button"
              onClick={() => onCustomizeClick?.(activeCake)}
              className="inline-flex items-center justify-center rounded-full bg-[#2C1B12] px-6 sm:px-7 py-3.5 text-sm sm:text-base font-semibold text-[#F4ECE3] shadow-[0_12px_28px_rgba(44,27,18,0.22)] hover:bg-[#3D261A] transition-colors cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-[#EBDCD0]" />
              <span>Cotizar esta Torta</span>
            </MagneticButton>

            <motion.a
              href="#tortas-base"
              whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
              className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#2C1B12] bg-transparent px-6 sm:px-7 py-3 text-sm sm:text-base font-semibold text-[#2C1B12] hover:bg-[#2C1B12] hover:text-[#F4ECE3] transition-colors"
            >
              <span>Ver Catálogo</span>
              <ArrowRight className="w-4 h-4" />
            </motion.a>
          </div>

          <div className="pt-2 flex items-center gap-2 text-xs text-[#2C1B12]/65">
            <HeartHandshake className="w-4 h-4 text-[#A67C52] shrink-0" />
            <span>
              Chimbote &amp; Nuevo Chimbote · Taller artesanal de mujeres
            </span>
          </div>
        </div>

        {/* Columna Central-Derecha: Escenario de la Torta PNG sin fondo */}
        <div className="lg:col-span-6 relative flex flex-col items-center justify-center order-2">
          {/* Marca de agua gigante dinámica detrás de la torta */}
          <div
            aria-hidden="true"
            className="pointer-events-none select-none absolute inset-0 flex items-center justify-center overflow-hidden"
          >
            <AnimatePresence mode="wait">
              <motion.span
                key={activeCake.watermark}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.03 }}
                transition={{ duration: 0.4, ease: REVEAL_EASE }}
                className="font-display font-bold uppercase tracking-[0.14em] text-[#2C1B12]/[0.06] text-[17vw] sm:text-[13vw] lg:text-[7.2rem] xl:text-[8.6rem] leading-none whitespace-nowrap"
              >
                {activeCake.watermark}
              </motion.span>
            </AnimatePresence>
          </div>

          {/* Escenario con profundidad de las otras 2 tortas desenfocadas a los costados */}
          <div className="relative w-full h-[290px] sm:h-[360px] md:h-[420px] xl:h-[465px] flex items-center justify-center">
            {/* Silueta desenfocada izquierda */}
            <div
              aria-hidden="true"
              className="hidden sm:flex pointer-events-none absolute -left-2 md:left-2 top-1/2 -translate-y-1/2 w-36 md:w-44 h-36 md:h-44 items-center justify-center blur-sm opacity-25 scale-75"
            >
              <SafeImage
                src={prevCake.image}
                fallbackSrc={prevCake.fallbackImages}
                alt=""
                className="w-full h-full object-contain"
              />
            </div>

            {/* Silueta desenfocada derecha */}
            <div
              aria-hidden="true"
              className="hidden sm:flex pointer-events-none absolute -right-2 md:right-2 top-1/2 -translate-y-1/2 w-36 md:w-44 h-36 md:h-44 items-center justify-center blur-sm opacity-25 scale-75"
            >
              <SafeImage
                src={nextCake.image}
                fallbackSrc={nextCake.fallbackImages}
                alt=""
                className="w-full h-full object-contain"
              />
            </div>

            {/* Torta Central Protagonista */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCake.id}
                initial={
                  prefersReducedMotion
                    ? { opacity: 1 }
                    : { opacity: 0, scale: 0.92, y: 18 }
                }
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, scale: 0.94, y: -14 }
                }
                transition={{ duration: 0.42, ease: REVEAL_EASE }}
                className="relative z-10 flex flex-col items-center justify-center"
              >
                <motion.div
                  animate={prefersReducedMotion ? undefined : { y: [0, -8, 0] }}
                  transition={{
                    duration: 4.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="flex items-center justify-center"
                >
                  <SafeImage
                    src={activeCake.image}
                    fallbackSrc={activeCake.fallbackImages}
                    alt={`${activeCake.badge} — ${activeCake.title}`}
                    loading="eager"
                    fallbackLabel={activeCake.badge}
                    className="max-h-[260px] sm:max-h-[330px] md:max-h-[380px] xl:max-h-[440px] w-auto object-contain drop-shadow-[0_18px_24px_rgba(44,27,18,0.22)]"
                  />
                </motion.div>

                {/* Sombra elíptica realista en el piso */}
                <div
                  aria-hidden="true"
                  className="mt-1 w-44 sm:w-56 md:w-64 h-6 bg-[#2C1B12]/20 blur-xl rounded-full"
                />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Selector Horizontal en Móvil (< 768px) */}
          <div className="md:hidden mt-3 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Torta anterior"
              className="w-9 h-9 rounded-full border border-[#2C1B12]/20 bg-[#FAF6F0] text-[#2C1B12] flex items-center justify-center hover:bg-[#2C1B12] hover:text-[#F4ECE3] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-3" role="tablist" aria-label="Elegir torta destacada">
              {HERO_CAKES.map((cake, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={cake.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Ver ${cake.badge}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`w-12 h-12 rounded-full overflow-hidden bg-[#FAF6F0] p-1 transition-all duration-300 cursor-pointer ${
                      isActive
                        ? "border-2 border-[#2C1B12] ring-2 ring-[#A67C52]/50 scale-110 shadow-md opacity-100"
                        : "border border-[#2C1B12]/15 opacity-60 hover:opacity-90"
                    }`}
                  >
                    <SafeImage
                      src={cake.image}
                      fallbackSrc={cake.fallbackImages}
                      alt={cake.badge}
                      className="w-full h-full object-contain"
                    />
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Siguiente torta"
              className="w-9 h-9 rounded-full border border-[#2C1B12]/20 bg-[#FAF6F0] text-[#2C1B12] flex items-center justify-center hover:bg-[#2C1B12] hover:text-[#F4ECE3] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Selector Vertical en Desktop (>= 768px) */}
        <div className="hidden md:flex lg:col-span-1 flex-col items-center justify-center gap-3.5 order-3">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Torta anterior"
            className="w-10 h-10 rounded-full border border-[#2C1B12]/20 bg-[#FAF6F0] text-[#2C1B12] flex items-center justify-center hover:bg-[#2C1B12] hover:text-[#F4ECE3] hover:border-[#2C1B12] active:scale-95 transition-all shadow-sm cursor-pointer"
          >
            <ChevronUp className="w-4 h-4" />
          </button>

          <div
            className="flex flex-col items-center gap-3.5 py-1"
            role="tablist"
            aria-orientation="vertical"
            aria-label="Selector de tortas del Hero"
          >
            {HERO_CAKES.map((cake, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={cake.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Ver ${cake.badge}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`w-14 h-14 rounded-full overflow-hidden bg-[#FAF6F0] p-1.5 transition-all duration-300 cursor-pointer ${
                    isActive
                      ? "border-2 border-[#2C1B12] ring-2 ring-[#A67C52]/60 scale-110 shadow-[0_10px_22px_rgba(44,27,18,0.18)] opacity-100"
                      : "border border-[#2C1B12]/15 opacity-55 hover:opacity-90 hover:scale-105"
                  }`}
                >
                  <SafeImage
                    src={cake.image}
                    fallbackSrc={cake.fallbackImages}
                    alt={cake.badge}
                    className="w-full h-full object-contain"
                  />
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Siguiente torta"
            className="w-10 h-10 rounded-full border border-[#2C1B12]/20 bg-[#FAF6F0] text-[#2C1B12] flex items-center justify-center hover:bg-[#2C1B12] hover:text-[#F4ECE3] hover:border-[#2C1B12] active:scale-95 transition-all shadow-sm cursor-pointer"
          >
            <ChevronDown className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
