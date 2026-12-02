import { useState, useCallback } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import MissionSection from "./components/MissionSection";
import CatalogSection from "./components/CatalogSection";
import CreationsCarousel from "./components/CreationsCarousel";
import CorporateSection from "./components/CorporateSection";
import BookingSection from "./components/BookingSection";
import Footer from "./components/Footer";
import { CUSTOM_PRODUCT_OPTION, ORDER_SIZES } from "./data/cakes";

export default function App() {
  const [bookingPrefill, setBookingPrefill] = useState(null);

  const scrollToBooking = useCallback((nextPrefill) => {
    setBookingPrefill({
      ...nextPrefill,
      _ts: Date.now(),
    });
    const section = document.getElementById("reservar");
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  const handleCustomizeFromHero = (selectedHeroCake) => {
    scrollToBooking({
      product: selectedHeroCake?.productName || CUSTOM_PRODUCT_OPTION,
      mode: selectedHeroCake?.orderMode || "Personalizar",
      notesHint: selectedHeroCake?.badge
        ? `Interés desde vitrina principal: ${selectedHeroCake.badge} (${selectedHeroCake.title}).`
        : "",
    });
  };

  const handleSelectCake = ({ product, mode }) => {
    scrollToBooking({
      product,
      mode,
    });
  };

  const handleQuoteSpecial = (creationName) => {
    scrollToBooking({
      product: CUSTOM_PRODUCT_OPTION,
      mode: "Diseño Especial",
      notesHint: creationName
        ? `Me gustaría cotizar un diseño inspirado en "${creationName}".`
        : "",
    });
  };

  const handleCorporateQuote = () => {
    scrollToBooking({
      product: CUSTOM_PRODUCT_OPTION,
      mode: "Evento / Al por mayor",
      size: ORDER_SIZES[2],
      notesHint:
        "Cotización corporativa / al por mayor (indicar cantidad aproximada de tortas o porciones).",
    });
  };

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#F4ECE3] text-[#2C1B12]">
      <Navbar onQuoteClick={handleCustomizeFromHero} />

      <main>
        <Hero onCustomizeClick={handleCustomizeFromHero} />
        <MissionSection />
        <CatalogSection onSelectCake={handleSelectCake} />
        <CreationsCarousel onQuoteSpecial={handleQuoteSpecial} />
        <CorporateSection onCorporateClick={handleCorporateQuote} />
        <BookingSection prefill={bookingPrefill} />
      </main>

      <Footer />
    </div>
  );
}
