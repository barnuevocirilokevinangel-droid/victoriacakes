import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Check, ShoppingBag } from "lucide-react";
import { BASE_CAKES, CATALOG_CATEGORIES } from "../data/cakes";
import SafeImage from "./SafeImage";
import { TiltCard, REVEAL_EASE, REVEAL_VIEWPORT } from "./MotionEffects";

export default function CatalogSection({ onSelectCake }) {
  const [activeCategory, setActiveCategory] = useState("Todas");

  const filteredCakes =
    activeCategory === "Todas"
      ? BASE_CAKES
      : BASE_CAKES.filter((cake) => cake.category === activeCategory);

  return (
    <section
      id="tortas-base"
      className="bg-[#F4ECE3] py-20 sm:py-28 px-5 sm:px-8"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={REVEAL_VIEWPORT}
          transition={{ duration: 0.6, ease: REVEAL_EASE }}
          className="text-center max-w-2xl mx-auto space-y-4"
        >
          <span className="inline-block rounded-full bg-[#EBDCD0] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#2C1B12]">
            Catálogo Artesanal
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.85rem] font-bold text-[#2C1B12] leading-tight">
            Nuestras Tortas Base{" "}
            <span className="italic font-semibold text-[#A67C52]">
              Personalizables
            </span>
          </h2>
          <p className="text-sm sm:text-base text-[#2C1B12]/75 leading-relaxed">
            Elige tu sabor favorito tal cual sale de nuestro taller o úsalo como
            base para crear un diseño único para tu celebración.
          </p>
        </motion.div>

        {/* Interactive Pill Tabs */}
        <div
          role="tablist"
          aria-label="Filtrar tortas por categoría"
          className="mt-10 flex flex-wrap items-center justify-center gap-2.5"
        >
          {CATALOG_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`relative rounded-full px-5 py-2.5 text-sm font-semibold transition-colors cursor-pointer ${
                  isActive
                    ? "text-[#F4ECE3]"
                    : "text-[#2C1B12]/80 bg-[#FAF6F0] hover:bg-[#EBDCD0]/70"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeCategoryTab"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-[#2C1B12] shadow-sm"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>

        {/* Cards Grid */}
        <motion.div
          layout
          className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7"
        >
          <AnimatePresence mode="popLayout">
            {filteredCakes.map((cake, index) => (
              <TiltCard
                key={cake.id}
                as="article"
                layout
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={REVEAL_VIEWPORT}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{
                  duration: 0.45,
                  ease: REVEAL_EASE,
                  delay: Math.min(index * 0.06, 0.24),
                }}
                className="group bg-[#FFFFFF] rounded-3xl overflow-hidden shadow-[0_12px_35px_rgba(44,27,18,0.06)] hover:shadow-[0_18px_42px_rgba(44,27,18,0.12)] border border-[#EBDCD0]/70 flex flex-col transition-shadow"
              >
                {/* Photo */}
                <div className="relative aspect-[4/3] overflow-hidden bg-[#FAF6F0]">
                  <SafeImage
                    src={cake.image}
                    fallbackSrc={cake.fallbackImage}
                    alt={cake.name}
                    fallbackLabel={cake.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-3.5 left-3.5 rounded-full bg-[#FAF6F0]/92 backdrop-blur-sm px-3 py-1 text-xs font-semibold text-[#2C1B12] shadow-sm">
                    {cake.badge}
                  </span>
                  <span className="absolute bottom-3.5 right-3.5 rounded-full bg-[#2C1B12]/90 backdrop-blur-sm px-3.5 py-1 text-xs font-semibold text-[#F4ECE3]">
                    Desde {cake.priceFrom}
                  </span>
                </div>

                {/* Body */}
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-display text-xl font-bold text-[#2C1B12] leading-snug">
                      {cake.name}
                    </h3>
                  </div>

                  <p className="mt-2.5 text-sm text-[#2C1B12]/72 leading-relaxed flex-1">
                    {cake.description}
                  </p>

                  {/* Available Sizes */}
                  <div className="mt-4 pt-4 border-t border-[#F4ECE3]">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#A67C52] mb-2">
                      Tamaños disponibles
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {cake.sizes.map((size) => (
                        <span
                          key={size}
                          className="inline-flex items-center gap-1 rounded-full bg-[#FAF6F0] border border-[#EBDCD0] px-2.5 py-1 text-[11px] font-medium text-[#2C1B12]"
                        >
                          <Check className="w-3 h-3 text-[#A67C52]" />
                          {size}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Two Action Buttons */}
                  <div className="mt-5 grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() =>
                        onSelectCake({
                          product: cake.name,
                          mode: "Pedir tal cual",
                        })
                      }
                      className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#2C1B12] px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-[#F4ECE3] hover:bg-[#3D261A] active:scale-[0.98] transition-all cursor-pointer"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      Pedir tal cual
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        onSelectCake({
                          product: cake.name,
                          mode: "Personalizar",
                        })
                      }
                      className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#2C1B12] bg-transparent px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-[#2C1B12] hover:bg-[#EBDCD0]/60 active:scale-[0.98] transition-all cursor-pointer"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-[#A67C52]" />
                      Personalizar
                    </button>
                  </div>
                </div>
              </TiltCard>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
