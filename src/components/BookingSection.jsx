import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MapPin,
  Clock,
  Store,
  Truck,
  Calendar,
  Info,
  AlertCircle,
  Send,
  CheckCircle2,
  Camera,
  Instagram,
  Facebook,
  MessageCircle,
} from "lucide-react";
import {
  BASE_CAKES,
  ORDER_SIZES,
  CUSTOM_PRODUCT_OPTION,
} from "../data/cakes";
import {
  BRAND_INFO,
  sendOrderToN8n,
  buildWhatsAppUrl,
} from "../config/brand";
import {
  MagneticButton,
  REVEAL_EASE,
  REVEAL_VIEWPORT,
} from "./MotionEffects";

function getMinEventDate() {
  const date = new Date();
  date.setDate(date.getDate() + 2);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export default function BookingSection({ prefill }) {
  const minDate = useMemo(() => getMinEventDate(), []);

  const [customerName, setCustomerName] = useState("");
  const [deliveryType, setDeliveryType] = useState("Recojo en taller");
  const [address, setAddress] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [product, setProduct] = useState(BASE_CAKES[0].name);
  const [size, setSize] = useState(ORDER_SIZES[1]);
  const [orderMode, setOrderMode] = useState("Personalizar");
  const [notes, setNotes] = useState("");

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedUrl, setSubmittedUrl] = useState("");

  // Sync external prefill from Catalog, Hero, Carousel or Corporate CTA
  useEffect(() => {
    if (!prefill) return;
    if (prefill.product) setProduct(prefill.product);
    if (prefill.mode) setOrderMode(prefill.mode);
    if (prefill.size) setSize(prefill.size);
    if (typeof prefill.notesHint === "string" && prefill.notesHint) {
      setNotes((prev) => (prev.trim() ? prev : prefill.notesHint));
    }
    setSubmittedUrl("");
  }, [prefill]);

  const productOptions = useMemo(
    () => [...BASE_CAKES.map((c) => c.name), CUSTOM_PRODUCT_OPTION],
    []
  );

  const validate = () => {
    const nextErrors = {};

    if (!customerName.trim() || customerName.trim().length < 3) {
      nextErrors.customerName = "Por favor, ingresa tu nombre completo.";
    }

    if (deliveryType === "Envío a domicilio" && address.trim().length < 8) {
      nextErrors.address =
        "Ingresa la dirección exacta y una referencia en Chimbote o Nuevo Chimbote.";
    }

    if (!eventDate) {
      nextErrors.eventDate = "Selecciona la fecha de tu evento.";
    } else if (eventDate < minDate) {
      nextErrors.eventDate =
        "Los pedidos requieren al menos 2 días de anticipación.";
    }

    if (!product) {
      nextErrors.product = "Selecciona una torta base o diseño personalizado.";
    }

    if (!size) {
      nextErrors.size = "Selecciona el tamaño o cantidad estimada.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const clearFieldError = (field) => {
    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    const orderPayload = {
      source: "victoriacakes-web",
      createdAt: new Date().toISOString(),
      customerName: customerName.trim(),
      deliveryType,
      address: deliveryType === "Envío a domicilio" ? address.trim() : "",
      eventDate,
      orderMode,
      product,
      size,
      notes: notes.trim(),
    };

    // Ready for n8n webhook (silently no-ops if N8N_WEBHOOK_URL is empty)
    await sendOrderToN8n(orderPayload);

    const whatsappUrl = buildWhatsAppUrl(orderPayload);
    setSubmittedUrl(whatsappUrl);
    setIsSubmitting(false);

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="reservar"
      className="relative bg-[#2C1B12] text-[#F4ECE3] py-20 sm:py-28 px-5 sm:px-8 overflow-hidden"
    >
      {/* Subtle background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[36rem] h-[36rem] rounded-full bg-[#A67C52]/10 blur-3xl"
      />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={REVEAL_VIEWPORT}
          transition={{ duration: 0.6, ease: REVEAL_EASE }}
          className="text-center max-w-2xl mx-auto mb-12 space-y-3"
        >
          <span className="inline-block rounded-full bg-[#F4ECE3]/10 border border-[#F4ECE3]/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#EBDCD0]">
            Reserva Inteligente
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.85rem] font-bold text-[#F4ECE3] leading-tight">
            Reserva tu Torta por{" "}
            <span className="italic font-semibold text-[#EBDCD0]">
              WhatsApp
            </span>
          </h2>
          <p className="text-sm sm:text-base text-[#EBDCD0]/80 leading-relaxed">
            Completa los detalles de tu pedido y te llevaremos directo a nuestro
            WhatsApp con toda la información lista para validar disponibilidad.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Light Form Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={REVEAL_VIEWPORT}
            transition={{ duration: 0.6, ease: REVEAL_EASE }}
            className="lg:col-span-8 bg-[#FAF6F0] text-[#2C1B12] rounded-[2rem] p-6 sm:p-9 shadow-[0_24px_60px_rgba(0,0,0,0.35)] border border-[#EBDCD0]"
          >
            {/* Active Mode Badge */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-6 border-b border-[#EBDCD0]">
              <div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#2C1B12]">
                  Detalles de tu Pedido
                </h3>
                <p className="text-xs sm:text-sm text-[#2C1B12]/65 mt-0.5">
                  Todos los campos marcados con * son obligatorios
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EBDCD0] px-3.5 py-1.5 text-xs font-semibold text-[#2C1B12]">
                Modalidad: <strong className="text-[#2C1B12]">{orderMode}</strong>
              </span>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              {/* 1. Nombre completo */}
              <div>
                <label
                  htmlFor="booking-name"
                  className="block text-sm font-semibold text-[#2C1B12] mb-1.5"
                >
                  Nombre completo *
                </label>
                <input
                  id="booking-name"
                  type="text"
                  value={customerName}
                  onChange={(e) => {
                    setCustomerName(e.target.value);
                    clearFieldError("customerName");
                  }}
                  placeholder="Ej. María Fernanda Salazar"
                  className={`w-full rounded-2xl bg-[#FFFFFF] border px-4 py-3 text-sm text-[#2C1B12] placeholder:text-[#2C1B12]/40 focus:outline-none focus:ring-2 transition-all ${
                    errors.customerName
                      ? "border-red-500 focus:ring-red-200"
                      : "border-[#2C1B12]/15 focus:border-[#A67C52] focus:ring-[#A67C52]/20"
                  }`}
                />
                {errors.customerName && (
                  <p className="mt-1.5 text-xs font-medium text-red-700 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    {errors.customerName}
                  </p>
                )}
              </div>

              {/* 2. Tipo de entrega */}
              <div>
                <span className="block text-sm font-semibold text-[#2C1B12] mb-2">
                  Tipo de entrega *
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    {
                      value: "Recojo en taller",
                      icon: Store,
                      hint: "Sin costo adicional · Nuevo Chimbote",
                    },
                    {
                      value: "Envío a domicilio",
                      icon: Truck,
                      hint: "Chimbote y Nuevo Chimbote (según zona)",
                    },
                  ].map((option) => {
                    const Icon = option.icon;
                    const selected = deliveryType === option.value;
                    return (
                      <button
                        key={option.value}
                        type="button"
                        onClick={() => {
                          setDeliveryType(option.value);
                          if (option.value === "Recojo en taller") {
                            clearFieldError("address");
                          }
                        }}
                        aria-pressed={selected}
                        className={`flex items-start gap-3 rounded-2xl border p-3.5 text-left transition-all cursor-pointer ${
                          selected
                            ? "border-[#2C1B12] bg-[#2C1B12] text-[#F4ECE3] shadow-sm"
                            : "border-[#2C1B12]/15 bg-[#FFFFFF] text-[#2C1B12] hover:border-[#A67C52]"
                        }`}
                      >
                        <div
                          className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                            selected
                              ? "bg-[#F4ECE3]/15 text-[#EBDCD0]"
                              : "bg-[#F4ECE3] text-[#A67C52]"
                          }`}
                        >
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="leading-tight">
                          <p className="text-sm font-semibold">{option.value}</p>
                          <p
                            className={`text-[11px] mt-1 ${
                              selected ? "text-[#EBDCD0]/80" : "text-[#2C1B12]/60"
                            }`}
                          >
                            {option.hint}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Conditional Address Field */}
                <AnimatePresence initial={false}>
                  {deliveryType === "Envío a domicilio" && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <div className="mt-3.5">
                        <label
                          htmlFor="booking-address"
                          className="block text-sm font-semibold text-[#2C1B12] mb-1.5"
                        >
                          Dirección exacta y referencia *
                        </label>
                        <input
                          id="booking-address"
                          type="text"
                          value={address}
                          onChange={(e) => {
                            setAddress(e.target.value);
                            clearFieldError("address");
                          }}
                          placeholder="Ej. Urb. Buenos Aires Mz. C Lt. 14, frente al parque..."
                          className={`w-full rounded-2xl bg-[#FFFFFF] border px-4 py-3 text-sm text-[#2C1B12] placeholder:text-[#2C1B12]/40 focus:outline-none focus:ring-2 transition-all ${
                            errors.address
                              ? "border-red-500 focus:ring-red-200"
                              : "border-[#2C1B12]/15 focus:border-[#A67C52] focus:ring-[#A67C52]/20"
                          }`}
                        />
                        {errors.address && (
                          <p className="mt-1.5 text-xs font-medium text-red-700 flex items-center gap-1">
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                            {errors.address}
                          </p>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* 3. Fecha del evento & 4. Producto */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="booking-date"
                    className="block text-sm font-semibold text-[#2C1B12] mb-1.5"
                  >
                    Fecha del evento *
                  </label>
                  <div className="relative">
                    <Calendar className="pointer-events-none w-4 h-4 text-[#A67C52] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      id="booking-date"
                      type="date"
                      min={minDate}
                      value={eventDate}
                      onChange={(e) => {
                        setEventDate(e.target.value);
                        clearFieldError("eventDate");
                      }}
                      className={`w-full rounded-2xl bg-[#FFFFFF] border pl-10 pr-4 py-3 text-sm text-[#2C1B12] focus:outline-none focus:ring-2 transition-all ${
                        errors.eventDate
                          ? "border-red-500 focus:ring-red-200"
                          : "border-[#2C1B12]/15 focus:border-[#A67C52] focus:ring-[#A67C52]/20"
                      }`}
                    />
                  </div>
                  <p className="mt-1 text-[11px] text-[#2C1B12]/55">
                    Mínimo 48 horas de anticipación.
                  </p>
                  {errors.eventDate && (
                    <p className="mt-1 text-xs font-medium text-red-700 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      {errors.eventDate}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="booking-product"
                    className="block text-sm font-semibold text-[#2C1B12] mb-1.5"
                  >
                    Producto / Torta Base *
                  </label>
                  <select
                    id="booking-product"
                    value={product}
                    onChange={(e) => {
                      setProduct(e.target.value);
                      clearFieldError("product");
                    }}
                    className={`w-full rounded-2xl bg-[#FFFFFF] border px-4 py-3 text-sm text-[#2C1B12] focus:outline-none focus:ring-2 transition-all ${
                      errors.product
                        ? "border-red-500 focus:ring-red-200"
                        : "border-[#2C1B12]/15 focus:border-[#A67C52] focus:ring-[#A67C52]/20"
                    }`}
                  >
                    {productOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                  {errors.product && (
                    <p className="mt-1.5 text-xs font-medium text-red-700 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      {errors.product}
                    </p>
                  )}
                </div>
              </div>

              {/* 5. Tamaño / Cantidad (selectable chips) */}
              <div>
                <span className="block text-sm font-semibold text-[#2C1B12] mb-2">
                  Tamaño / Cantidad *
                </span>
                <div className="flex flex-wrap gap-2.5">
                  {ORDER_SIZES.map((option) => {
                    const active = size === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        onClick={() => {
                          setSize(option);
                          clearFieldError("size");
                        }}
                        aria-pressed={active}
                        className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold border transition-all cursor-pointer ${
                          active
                            ? "bg-[#2C1B12] text-[#F4ECE3] border-[#2C1B12] shadow-sm"
                            : "bg-[#FFFFFF] text-[#2C1B12] border-[#2C1B12]/15 hover:border-[#A67C52]"
                        }`}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
                {errors.size && (
                  <p className="mt-1.5 text-xs font-medium text-red-700 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    {errors.size}
                  </p>
                )}
              </div>

              {/* 6. Especificaciones del modelo */}
              <div>
                <label
                  htmlFor="booking-notes"
                  className="block text-sm font-semibold text-[#2C1B12] mb-1.5"
                >
                  Especificaciones del modelo o cambios deseados
                </label>
                <textarea
                  id="booking-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Cuéntanos colores, temática, dedicatoria, sabor del relleno o detalles especiales..."
                  className="w-full rounded-2xl bg-[#FFFFFF] border border-[#2C1B12]/15 px-4 py-3 text-sm text-[#2C1B12] placeholder:text-[#2C1B12]/40 focus:outline-none focus:border-[#A67C52] focus:ring-2 focus:ring-[#A67C52]/20 transition-all resize-y"
                />
                <p className="mt-1.5 text-xs text-[#A67C52] font-medium flex items-center gap-1.5">
                  <Camera className="w-3.5 h-3.5 shrink-0" />
                  Al abrirse WhatsApp, adjunta la foto de referencia de tu modelo si tienes una.
                </p>
              </div>

              {/* Mandatory Deposit Notice */}
              <div className="rounded-2xl bg-[#EBDCD0]/65 border border-[#A67C52]/30 p-4 flex items-start gap-3">
                <Info className="w-5 h-5 text-[#2C1B12] shrink-0 mt-0.5" />
                <p className="text-xs sm:text-sm font-medium text-[#2C1B12] leading-relaxed">
                  Tu reserva se confirma únicamente tras validar la disponibilidad
                  del modelo y verificar el 50% de adelanto.
                </p>
              </div>

              {/* Submit Button */}
              <MagneticButton
                type="submit"
                disabled={isSubmitting}
                className="w-full inline-flex items-center justify-center rounded-full bg-[#2C1B12] px-7 py-4 text-sm sm:text-base font-semibold text-[#F4ECE3] hover:bg-[#3D261A] disabled:opacity-60 transition-colors shadow-[0_14px_30px_rgba(44,27,18,0.25)] cursor-pointer"
              >
                <Send className="w-4 h-4 text-[#EBDCD0]" />
                <span>
                  {isSubmitting
                    ? "Preparando tu solicitud..."
                    : "Enviar Solicitud por WhatsApp"}
                </span>
              </MagneticButton>

              {/* Inline Confirmation Banner */}
              {submittedUrl && (
                <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-emerald-950">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                    <div className="text-xs sm:text-sm">
                      <p className="font-semibold">
                        ¡Listo! Abrimos WhatsApp con tu solicitud.
                      </p>
                      <p className="text-emerald-900/80">
                        Si no se abrió automáticamente, usa el enlace directo.
                      </p>
                    </div>
                  </div>
                  <a
                    href={submittedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center rounded-full bg-emerald-700 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-800 shrink-0"
                  >
                    Abrir WhatsApp
                  </a>
                </div>
              )}
            </form>
          </motion.div>

          {/* Workshop Info Side Panel */}
          <motion.aside
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={REVEAL_VIEWPORT}
            transition={{ duration: 0.6, ease: REVEAL_EASE, delay: 0.1 }}
            className="lg:col-span-4 space-y-5"
          >
            <div className="rounded-[2rem] bg-[#3D261A]/85 border border-[#F4ECE3]/12 p-7 space-y-6">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-[#EBDCD0]/75 font-semibold">
                  Nuestro Taller
                </p>
                <h3 className="font-display text-2xl font-bold text-[#F4ECE3] mt-1">
                  {BRAND_INFO.coverage}
                </h3>
                <p className="text-sm text-[#EBDCD0]/75 mt-2 leading-relaxed">
                  {BRAND_INFO.addressNote}
                </p>
              </div>

              <div className="space-y-4 pt-4 border-t border-[#F4ECE3]/10">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#EBDCD0] shrink-0 mt-0.5" />
                  <div className="text-sm">
                    <p className="font-semibold text-[#F4ECE3]">Cobertura</p>
                    <p className="text-[#EBDCD0]/75">
                      Entregas a domicilio y recojo coordinado en Chimbote y Nuevo
                      Chimbote.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#EBDCD0] shrink-0 mt-0.5" />
                  <div className="text-sm">
                    <p className="font-semibold text-[#F4ECE3]">
                      Horarios de atención
                    </p>
                    <ul className="mt-1 space-y-1 text-[#EBDCD0]/75">
                      {BRAND_INFO.schedule.map((row) => (
                        <li key={row.days}>
                          <span className="font-medium text-[#F4ECE3]">
                            {row.days}:
                          </span>{" "}
                          {row.hours}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div className="pt-4 border-t border-[#F4ECE3]/10">
                <p className="text-xs uppercase tracking-[0.18em] text-[#EBDCD0]/75 font-semibold mb-3">
                  Síguenos en redes
                </p>
                <div className="flex items-center gap-3">
                  <a
                    href={BRAND_INFO.socials.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram de VictoriaCakes"
                    className="w-10 h-10 rounded-full bg-[#F4ECE3]/10 border border-[#F4ECE3]/15 flex items-center justify-center text-[#F4ECE3] hover:bg-[#F4ECE3] hover:text-[#2C1B12] transition-colors"
                  >
                    <Instagram className="w-4 h-4" />
                  </a>
                  <a
                    href={BRAND_INFO.socials.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook de VictoriaCakes"
                    className="w-10 h-10 rounded-full bg-[#F4ECE3]/10 border border-[#F4ECE3]/15 flex items-center justify-center text-[#F4ECE3] hover:bg-[#F4ECE3] hover:text-[#2C1B12] transition-colors"
                  >
                    <Facebook className="w-4 h-4" />
                  </a>
                  <a
                    href="#reservar"
                    aria-label="WhatsApp de VictoriaCakes"
                    className="w-10 h-10 rounded-full bg-[#F4ECE3]/10 border border-[#F4ECE3]/15 flex items-center justify-center text-[#F4ECE3] hover:bg-[#F4ECE3] hover:text-[#2C1B12] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>

            {/* Warm Quote Card */}
            <div className="rounded-3xl bg-[#F4ECE3]/8 border border-[#F4ECE3]/10 p-6">
              <p className="font-display italic text-lg text-[#EBDCD0] leading-relaxed">
                “Cada pedido es horneado el mismo día de tu evento por manos
                expertas de mujeres chimbotanas.”
              </p>
              <p className="mt-2 text-xs font-semibold uppercase tracking-widest text-[#A67C52]">
                — Equipo VictoriaCakes
              </p>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
