import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Sparkles } from "lucide-react";
import { FEATURED_CREATIONS } from "../data/cakes";
import SafeImage from "./SafeImage";
import { TiltCard, REVEAL_EASE, REVEAL_VIEWPORT } from "./MotionEffects";

export default function CreationsCarousel({ onQuoteSpecial }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStartX = useRef(null);

  const total = FEATURED_CREATIONS.length;

  const prevSlide = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) nextSlide();
      else prevSlide();
    }
    touchStartX.current = null;
  };

  const prevIndex = (activeIndex - 1 + total) % total;
  const nextIndex = (activeIndex + 1) % total;

  const activeItem = FEATURED_CREATIONS[activeIndex];
  const prevItem = FEATURED_CREATIONS[prevIndex];
  const nextItem = FEATURED_CREATIONS[nextIndex];

  return (
    <section
      id="creaciones"
      className="relative bg-[#FAF6F0] py-20 sm:py-28 overflow-hidden"
    >
      {/* Subtle Giant Watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-x-0 top-1/2 -translate-y-1/2 flex flex-col items-center justify-center overflow-hidden leading-none"
      >
        <span className="font-display font-bold text-[18vw] sm:text-[13vw] tracking-[0.14em] text-[#2C1B12]/[0.035] whitespace-nowrap">
          ARTESANAL
        </span>
        <span className="font-display italic font-bold text-[14vw] sm:text-[10vw] tracking-[0.12em] text-[#A67C52]/[0.04] whitespace-nowrap -mt-4 sm:-mt-8">
          VICTORIACAKES
        </span>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        {/* Left Copy */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={REVEAL_VIEWPORT}
          transition={{ duration: 0.6, ease: REVEAL_EASE }}
          className="lg:col-span-4 space-y-5 text-left"
        >
          <span className="inline-block rounded-full bg-[#EBDCD0] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#2C1B12]">
            Galería Boutique
          </span>

          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-bold text-[#2C1B12] leading-[1.15]">
            Prueba Nuestras Nuevas{" "}
            <span className="italic font-semibold text-[#A67C52]">
              Creaciones
            </span>
          </h2>

          <p className="text-sm sm:text-base text-[#2C1B12]/75 leading-relaxed">
            Desde acabados florales en buttercream hasta diseños minimalistas de
            varios pisos. Cuéntanos tu idea y nuestro taller la hace realidad.
          </p>

          <div className="pt-2">
            <button
              type="button"
              onClick={() => onQuoteSpecial?.(activeItem.name)}
              className="inline-flex items-center gap-2.5 rounded-full bg-[#2C1B12] px-7 py-3.5 text-sm sm:text-base font-semibold text-[#F4ECE3] hover:bg-[#3D261A] active:scale-[0.98] shadow-[0_12px_28px_rgba(44,27,18,0.18)] transition-all cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-[#EBDCD0]" />
              Cotizar un Diseño Especial
            </button>
          </div>
        </motion.div>

        {/* Right Interactive Carousel */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={REVEAL_VIEWPORT}
          transition={{ duration: 0.6, ease: REVEAL_EASE, delay: 0.1 }}
          className="lg:col-span-8 flex flex-col items-center"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {/* 3-Card Stage on Desktop / 1 Centered Card on Mobile */}
          <div className="w-full flex items-center justify-center gap-4 sm:gap-5">
            {/* Left Preview Card (Desktop & Tablet) */}
            <button
              type="button"
              onClick={prevSlide}
              aria-label={`Ver creación anterior: ${prevItem.name}`}
              className="hidden md:block w-[24%] shrink-0 opacity-60 hover:opacity-85 scale-90 transition-all duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A67C52] rounded-3xl"
            >
              <div className="aspect-[3/4] rounded-3xl overflow-hidden shadow-md border border-[#EBDCD0] bg-[#FFFFFF]">
                <SafeImage
                  src={prevItem.image}
                  fallbackSrc={prevItem.fallbackImage}
                  alt={prevItem.name}
                  fallbackLabel={prevItem.name}
                  className="w-full h-full object-cover"
                />
              </div>
            </button>

            {/* Center Spotlight Card with 3D Tilt */}
            <TiltCard
              key={activeItem.id}
              initial={{ opacity: 0.45, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35, ease: REVEAL_EASE }}
              className="w-full max-w-[330px] sm:max-w-[360px] md:w-[44%] shrink-0 rounded-[2rem]"
            >
              <div className="relative aspect-[3/3.7] rounded-[2rem] overflow-hidden shadow-[0_24px_55px_rgba(44,27,18,0.18)] border-4 border-[#FFFFFF] bg-[#FFFFFF]">
                <SafeImage
                  src={activeItem.image}
                  fallbackSrc={activeItem.fallbackImage}
                  alt={activeItem.name}
                  fallbackLabel={activeItem.name}
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-4 left-4 rounded-full bg-[#2C1B12]/85 backdrop-blur-sm px-3.5 py-1 text-[11px] font-semibold text-[#F4ECE3]">
                  {activeItem.tag}
                </span>
              </div>
            </TiltCard>

            {/* Right Preview Card (Desktop & Tablet) */}
            <button
              type="button"
              onClick={nextSlide}
              aria-label={`Ver siguiente creación: ${nextItem.name}`}
              className="hidden md:block w-[24%] shrink-0 opacity-60 hover:opacity-85 scale-90 transition-all duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A67C52] rounded-3xl"
            >
              <div className="aspect-[3/4] rounded-3xl overflow-hidden shadow-md border border-[#EBDCD0] bg-[#FFFFFF]">
                <SafeImage
                  src={nextItem.image}
                  fallbackSrc={nextItem.fallbackImage}
                  alt={nextItem.name}
                  fallbackLabel={nextItem.name}
                  className="w-full h-full object-cover"
                />
              </div>
            </button>
          </div>

          {/* Active Cake Title + Controls */}
          <div className="mt-7 w-full max-w-md text-center">
            <h3 className="font-display text-2xl font-bold text-[#2C1B12]">
              {activeItem.name}
            </h3>
            <p className="text-sm text-[#2C1B12]/70 mt-1">
              {activeItem.subtitle}
            </p>

            <div className="mt-5 flex items-center justify-center gap-5">
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Creación anterior"
                className="w-11 h-11 rounded-full border border-[#2C1B12]/25 bg-[#FFFFFF] text-[#2C1B12] flex items-center justify-center hover:bg-[#2C1B12] hover:text-[#F4ECE3] hover:border-[#2C1B12] active:scale-95 transition-all shadow-sm cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>

              {/* Pagination Dots */}
              <div className="flex items-center gap-2" role="tablist" aria-label="Elegir creación">
                {FEATURED_CREATIONS.map((item, idx) => {
                  const active = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      aria-label={`Mostrar ${item.name}`}
                      onClick={() => setActiveIndex(idx)}
                      className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                        active
                          ? "w-7 bg-[#2C1B12]"
                          : "w-2 bg-[#A67C52]/40 hover:bg-[#A67C52]"
                      }`}
                    />
                  );
                })}
              </div>

              <button
                type="button"
                onClick={nextSlide}
                aria-label="Siguiente creación"
                className="w-11 h-11 rounded-full border border-[#2C1B12]/25 bg-[#FFFFFF] text-[#2C1B12] flex items-center justify-center hover:bg-[#2C1B12] hover:text-[#F4ECE3] hover:border-[#2C1B12] active:scale-95 transition-all shadow-sm cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
