import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Sparkles } from "lucide-react";
import BrandLogo from "./BrandLogo";
import { MagneticButton, EditorialLink } from "./MotionEffects";

const NAV_LINKS = [
  { label: "Inicio", href: "#inicio" },
  { label: "El Taller", href: "#el-taller" },
  { label: "Tortas Base", href: "#tortas-base" },
  { label: "Creaciones", href: "#creaciones" },
  { label: "Empresas", href: "#empresas" },
  { label: "Reservar", href: "#reservar" },
];

export default function Navbar({ onQuoteClick }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  const handleQuote = () => {
    setMobileOpen(false);
    onQuoteClick?.();
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-[#F4ECE3]/92 backdrop-blur-md shadow-[0_6px_30px_rgba(44,27,18,0.07)] border-b border-[#2C1B12]/10"
          : "bg-[#F4ECE3]/80 backdrop-blur-sm border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-[72px] flex items-center justify-between gap-4">
        <a
          href="#inicio"
          aria-label="VictoriaCakes — Inicio"
          className="inline-flex items-center overflow-visible focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A67C52] rounded-lg"
        >
          <BrandLogo variant="dark" size="header" />
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Navegación principal" className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <EditorialLink
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#2C1B12]/80 hover:text-[#2C1B12] transition-colors"
            >
              {link.label}
            </EditorialLink>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden lg:flex items-center">
          <MagneticButton
            type="button"
            onClick={handleQuote}
            className="inline-flex items-center rounded-full bg-[#2C1B12] px-6 py-2.5 text-sm font-semibold text-[#F4ECE3] shadow-sm hover:bg-[#3D261A] transition-colors cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-[#EBDCD0]" />
            <span>Cotizar Torta</span>
          </MagneticButton>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={mobileOpen}
          className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#EBDCD0]/70 text-[#2C1B12] hover:bg-[#EBDCD0] transition-colors cursor-pointer"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="lg:hidden overflow-hidden bg-[#FAF6F0] border-b border-[#2C1B12]/10 shadow-lg"
          >
            <nav
              aria-label="Navegación móvil"
              className="max-w-7xl mx-auto px-6 py-5 flex flex-col gap-1"
            >
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleLinkClick}
                  className="py-3 px-3 rounded-xl text-base font-medium text-[#2C1B12] hover:bg-[#EBDCD0]/50 transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <button
                type="button"
                onClick={handleQuote}
                className="mt-3 w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#2C1B12] px-6 py-3.5 text-sm font-semibold text-[#F4ECE3] hover:bg-[#3D261A] transition-colors cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-[#EBDCD0]" />
                Cotizar Torta
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
