import { Instagram, Facebook, MessageCircle } from "lucide-react";
import BrandLogo from "./BrandLogo";
import { BRAND_INFO } from "../config/brand";
import { EditorialLink } from "./MotionEffects";

export default function Footer() {
  return (
    <footer className="relative bg-[#F4ECE3] text-[#2C1B12] pt-16 overflow-hidden">
      <div className="max-w-4xl mx-auto px-5 sm:px-8 pb-8 flex flex-col items-center text-center">
        <a href="#inicio" aria-label="Volver al inicio — VictoriaCakes">
          <BrandLogo variant="dark" size="footer" className="items-center" />
        </a>

        <p className="mt-4 max-w-md text-sm sm:text-base text-[#2C1B12]/75 leading-relaxed">
          Pastelería artesanal en Chimbote y Nuevo Chimbote que celebra tus
          momentos especiales mientras genera empleo digno para mujeres adultas.
        </p>

        {/* Social Icons */}
        <div className="mt-6 flex items-center justify-center gap-3.5">
          <a
            href={BRAND_INFO.socials.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram de VictoriaCakes"
            className="w-10 h-10 rounded-full bg-[#EBDCD0] text-[#2C1B12] flex items-center justify-center hover:bg-[#2C1B12] hover:text-[#F4ECE3] transition-colors"
          >
            <Instagram className="w-4 h-4" />
          </a>
          <a
            href={BRAND_INFO.socials.facebook}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook de VictoriaCakes"
            className="w-10 h-10 rounded-full bg-[#EBDCD0] text-[#2C1B12] flex items-center justify-center hover:bg-[#2C1B12] hover:text-[#F4ECE3] transition-colors"
          >
            <Facebook className="w-4 h-4" />
          </a>
          <a
            href="#reservar"
            aria-label="Reservar por WhatsApp"
            className="w-10 h-10 rounded-full bg-[#EBDCD0] text-[#2C1B12] flex items-center justify-center hover:bg-[#2C1B12] hover:text-[#F4ECE3] transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
          </a>
        </div>

        {/* Quick Nav */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium text-[#2C1B12]/70">
          <EditorialLink href="#inicio" className="hover:text-[#2C1B12] transition-colors">
            Inicio
          </EditorialLink>
          <EditorialLink href="#el-taller" className="hover:text-[#2C1B12] transition-colors">
            El Taller
          </EditorialLink>
          <EditorialLink href="#tortas-base" className="hover:text-[#2C1B12] transition-colors">
            Tortas Base
          </EditorialLink>
          <EditorialLink href="#creaciones" className="hover:text-[#2C1B12] transition-colors">
            Creaciones
          </EditorialLink>
          <EditorialLink href="#empresas" className="hover:text-[#2C1B12] transition-colors">
            Empresas
          </EditorialLink>
          <EditorialLink href="#reservar" className="hover:text-[#2C1B12] transition-colors">
            Reservar
          </EditorialLink>
        </div>

        <p className="mt-6 text-xs text-[#2C1B12]/55">
          © 2026 VictoriaCakes · Chimbote &amp; Nuevo Chimbote. Todos los
          derechos reservados.
        </p>
      </div>

      {/* Organic Melted Chocolate Drip Wave SVG at Bottom Edge */}
      <div className="w-full leading-none select-none" aria-hidden="true">
        <svg
          viewBox="0 0 1440 170"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="block w-full h-24 sm:h-32 md:h-36"
        >
          {/* Subtle caramel ganache highlight wave */}
          <path
            d="M0,78 C46,78 62,14 102,14 C142,14 150,118 198,118 C246,118 258,44 306,44 C354,44 366,136 416,136 C466,136 482,26 534,26 C586,26 596,112 648,112 C700,112 716,52 768,52 C820,52 832,142 886,142 C940,142 954,20 1006,20 C1058,20 1072,118 1126,118 C1180,118 1194,48 1246,48 C1298,48 1314,130 1364,130 C1402,130 1418,74 1440,66 L1440,170 L0,170 Z"
            fill="#A67C52"
            fillOpacity="0.18"
          />
          {/* Deep espresso melted chocolate organic wave */}
          <path
            d="M0,92 C42,92 58,28 96,28 C134,28 144,128 192,128 C240,128 252,58 300,58 C348,58 360,146 410,146 C460,146 476,38 528,38 C580,38 592,122 644,122 C696,122 712,64 764,64 C816,64 828,150 882,150 C936,150 950,32 1002,32 C1054,32 1068,128 1122,128 C1176,128 1190,60 1242,60 C1294,60 1310,138 1360,138 C1398,138 1416,84 1440,78 L1440,170 L0,170 Z"
            fill="#2C1B12"
          />
        </svg>
      </div>
    </footer>
  );
}
