import { motion } from "framer-motion";
import { Heart, Users, Sparkles, ArrowRight } from "lucide-react";
import { MISSION_MEDIA } from "../data/cakes";
import SafeImage from "./SafeImage";
import {
  SpotlightCard,
  REVEAL_EASE,
  REVEAL_VIEWPORT,
  fadeUpVariants,
  staggerContainerVariants,
} from "./MotionEffects";

const PILLARS = [
  {
    icon: Users,
    title: "Empleo digno",
    text: "Oportunidad real para mujeres adultas de Chimbote y Nuevo Chimbote.",
  },
  {
    icon: Heart,
    title: "Hecho con cariño",
    text: "Cada bizcocho y relleno se prepara en lotes pequeños y frescos.",
  },
  {
    icon: Sparkles,
    title: "Impacto directo",
    text: "Tu celebración sostiene economías familiares locales.",
  },
];

export default function MissionSection() {
  return (
    <section
      id="el-taller"
      className="relative bg-[#2C1B12] text-[#F4ECE3] py-20 sm:py-28 overflow-hidden"
    >
      {/* Subtle ambient accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 right-0 w-96 h-96 rounded-full bg-[#A67C52]/12 blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
        {/* Left Warm Image */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={REVEAL_VIEWPORT}
          transition={{ duration: 0.65, ease: REVEAL_EASE }}
          className="lg:col-span-5 relative"
        >
          <div className="relative rounded-[2rem] overflow-hidden border border-[#F4ECE3]/15 shadow-[0_24px_55px_rgba(0,0,0,0.35)] aspect-[4/4.6]">
            <SafeImage
              src={MISSION_MEDIA.image}
              fallbackSrc={MISSION_MEDIA.fallbackImage}
              alt="Mujer repostera decorando una torta artesanal en el taller VictoriaCakes en Chimbote"
              fallbackLabel="El Taller de Mujeres"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#2C1B12]/70 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 rounded-2xl bg-[#2C1B12]/85 backdrop-blur-md border border-[#F4ECE3]/15 p-4">
              <p className="text-xs uppercase tracking-[0.2em] text-[#EBDCD0] font-semibold">
                Misión Social · Chimbote
              </p>
              <p className="font-display italic text-lg text-[#F4ECE3] mt-1">
                “Horneamos futuro en cada celebración.”
              </p>
            </div>
          </div>
        </motion.div>

        {/* Right Story */}
        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={REVEAL_VIEWPORT}
          className="lg:col-span-7 space-y-6"
        >
          <motion.span
            variants={fadeUpVariants}
            className="inline-flex items-center gap-2 rounded-full bg-[#F4ECE3]/10 border border-[#F4ECE3]/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#EBDCD0]"
          >
            Nuestra Misión · El Taller de Mujeres
          </motion.span>

          <motion.h2
            variants={fadeUpVariants}
            className="font-display text-3xl sm:text-4xl lg:text-[2.85rem] font-bold leading-[1.15] text-[#F4ECE3]"
          >
            Nuestra Pasión por Hornear y{" "}
            <span className="italic font-semibold text-[#EBDCD0]">
              Crear Oportunidades
            </span>
          </motion.h2>

          <motion.p
            variants={fadeUpVariants}
            className="text-base sm:text-lg text-[#F4ECE3]/85 leading-relaxed"
          >
            VictoriaCakes es un taller impulsado por mujeres adultas en
            Chimbote. Cada torta que encargas genera empleo digno y apoya a una
            familia local.
          </motion.p>

          <motion.p
            variants={fadeUpVariants}
            className="text-sm sm:text-base text-[#EBDCD0]/75 leading-relaxed"
          >
            Combinamos técnicas de pastelería boutique con el calor de la receta
            casera: bizcochos húmedos, rellenos preparados a fuego lento y
            decoraciones cuidadas al detalle para que tu mesa luzca inolvidable.
          </motion.p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
            {PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <SpotlightCard
                  key={item.title}
                  variants={fadeUpVariants}
                  className="rounded-2xl bg-[#3D261A]/75 border border-[#F4ECE3]/10 p-4 hover:border-[#EBDCD0]/30 transition-colors"
                >
                  <Icon className="w-5 h-5 text-[#EBDCD0] mb-2.5" />
                  <h3 className="font-sans text-sm font-bold text-[#F4ECE3]">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#EBDCD0]/75 mt-1 leading-relaxed">
                    {item.text}
                  </p>
                </SpotlightCard>
              );
            })}
          </div>

          <motion.div variants={fadeUpVariants} className="pt-3">
            <a
              href="#tortas-base"
              className="inline-flex items-center gap-2.5 rounded-full bg-[#F4ECE3] px-7 py-3.5 text-sm sm:text-base font-semibold text-[#2C1B12] hover:bg-[#EBDCD0] active:scale-[0.98] transition-all shadow-md"
            >
              Conocer el Catálogo
              <ArrowRight className="w-4 h-4" />
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
