import { motion } from "framer-motion";
import { Building2, Gift, CalendarCheck, HeartHandshake, ArrowRight } from "lucide-react";
import {
  MagneticButton,
  SpotlightCard,
  REVEAL_EASE,
  REVEAL_VIEWPORT,
  fadeUpVariants,
  staggerContainerVariants,
} from "./MotionEffects";

const B2B_BENEFITS = [
  {
    icon: Gift,
    title: "Cumpleaños de personal",
    desc: "Calendario mensual de tortas personalizadas con los colores o mensaje de tu empresa.",
  },
  {
    icon: Building2,
    title: "Lotes al por mayor",
    desc: "Producción programada para colegios, instituciones, congresos y celebraciones grandes.",
  },
  {
    icon: HeartHandshake,
    title: "Convenios con impacto social",
    desc: "Suma valor a tu marca apoyando directamente el empleo digno de mujeres en Chimbote.",
  },
  {
    icon: CalendarCheck,
    title: "Entregas puntuales",
    desc: "Coordinación dedicada y entrega garantizada en Chimbote y Nuevo Chimbote.",
  },
];

export default function CorporateSection({ onCorporateClick }) {
  return (
    <section
      id="empresas"
      className="bg-[#F4ECE3] py-16 sm:py-24 px-5 sm:px-8"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={REVEAL_VIEWPORT}
          transition={{ duration: 0.65, ease: REVEAL_EASE }}
          className="relative rounded-[2.25rem] bg-[#2C1B12] text-[#F4ECE3] p-8 sm:p-12 lg:p-16 overflow-hidden shadow-[0_28px_65px_rgba(44,27,18,0.22)]"
        >
          {/* Decorative glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full bg-[#A67C52]/20 blur-3xl"
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Heading */}
            <div className="lg:col-span-5 space-y-5">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#F4ECE3]/10 border border-[#F4ECE3]/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#EBDCD0]">
                Corporativo &amp; Al por Mayor
              </span>

              <h2 className="font-display text-3xl sm:text-4xl font-bold leading-[1.15] text-[#F4ECE3]">
                Endulza tus Eventos{" "}
                <span className="italic font-semibold text-[#EBDCD0]">
                  Empresariales
                </span>{" "}
                con Propósito
              </h2>

              <p className="text-sm sm:text-base text-[#EBDCD0]/80 leading-relaxed">
                Trabajamos con empresas, colegios y organizaciones de Chimbote y
                Nuevo Chimbote ofreciendo tortas artesanales al por mayor y
                convenios mensuales que multiplican el impacto social.
              </p>

              <div className="pt-2">
                <MagneticButton
                  type="button"
                  onClick={onCorporateClick}
                  className="inline-flex items-center rounded-full bg-[#F4ECE3] px-7 py-3.5 text-sm sm:text-base font-semibold text-[#2C1B12] hover:bg-[#EBDCD0] transition-colors shadow-md cursor-pointer"
                >
                  <span>Cotizar para Empresa</span>
                  <ArrowRight className="w-4 h-4" />
                </MagneticButton>
              </div>
            </div>

            {/* Right Benefits Grid */}
            <motion.div
              variants={staggerContainerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={REVEAL_VIEWPORT}
              className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              {B2B_BENEFITS.map((item) => {
                const Icon = item.icon;
                return (
                  <SpotlightCard
                    key={item.title}
                    variants={fadeUpVariants}
                    className="rounded-2xl bg-[#3D261A]/80 border border-[#F4ECE3]/10 p-5 hover:border-[#A67C52]/50 transition-colors"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#F4ECE3]/10 flex items-center justify-center mb-3.5">
                      <Icon className="w-5 h-5 text-[#EBDCD0]" />
                    </div>
                    <h3 className="font-sans text-base font-bold text-[#F4ECE3]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-sm text-[#EBDCD0]/75 leading-relaxed">
                      {item.desc}
                    </p>
                  </SpotlightCard>
                );
              })}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
