// ============================================================================
// CONFIGURACIÓN DE MARCA, WHATSAPP Y WEBHOOK N8N — VICTORIACAKES
// Edita WHATSAPP_NUMBER (código de país + número sin "+" ni espacios)
// y N8N_WEBHOOK_URL cuando conectes tu automatización en n8n.
// ============================================================================

export const WHATSAPP_NUMBER = "51999999999";

// Deja vacío "" si aún no conectas n8n. Si agregas una URL válida,
// se enviará un POST JSON automáticamente antes de abrir WhatsApp.
export const N8N_WEBHOOK_URL = "";

export const BRAND_INFO = {
  name: "VictoriaCakes",
  tagline: "Pastelería artesanal con propósito social",
  coverage: "Chimbote & Nuevo Chimbote",
  addressNote: "Taller artesanal en Nuevo Chimbote (dirección exacta al confirmar reserva)",
  schedule: [
    { days: "Lunes a Sábado", hours: "9:00 a.m. – 7:00 p.m." },
    { days: "Domingos", hours: "Solo entregas programadas" },
  ],
  socials: {
    instagram: "https://instagram.com",
    facebook: "https://facebook.com",
    tiktok: "https://tiktok.com",
  },
};

/**
 * Envía el pedido estructurado a un webhook de n8n si N8N_WEBHOOK_URL está configurado.
 * No lanza errores si la URL está vacía o si falla la red, para no interrumpir WhatsApp.
 */
export async function sendOrderToN8n(orderPayload) {
  if (!N8N_WEBHOOK_URL || typeof N8N_WEBHOOK_URL !== "string" || !N8N_WEBHOOK_URL.trim()) {
    return { sent: false, reason: "webhook_not_configured" };
  }

  try {
    const response = await fetch(N8N_WEBHOOK_URL.trim(), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(orderPayload),
    });

    return { sent: response.ok, status: response.status };
  } catch (error) {
    console.warn("[VictoriaCakes] No se pudo enviar al webhook n8n:", error);
    return { sent: false, reason: "network_error" };
  }
}

/**
 * Formatea un mensaje claro y ordenado para enviar por WhatsApp al taller.
 */
export function buildWhatsAppMessage(orderPayload) {
  const deliveryLine =
    orderPayload.deliveryType === "Envío a domicilio"
      ? `• *Entrega:* Envío a domicilio\n• *Dirección / Referencia:* ${orderPayload.address}`
      : `• *Entrega:* Recojo en taller (Chimbote / Nuevo Chimbote)`;

  const modeLine = orderPayload.orderMode ? `• *Modalidad:* ${orderPayload.orderMode}\n` : "";

  const notesLine = orderPayload.notes?.trim()
    ? orderPayload.notes.trim()
    : "Sin cambios adicionales especificados.";

  return [
    "¡Hola *VictoriaCakes*! Quisiera solicitar una reserva de torta artesanal:",
    "",
    `• *Nombre:* ${orderPayload.customerName}`,
    deliveryLine,
    `• *Fecha del evento:* ${orderPayload.eventDate}`,
    modeLine ? modeLine.trimEnd() : null,
    `• *Producto / Torta Base:* ${orderPayload.product}`,
    `• *Tamaño / Cantidad:* ${orderPayload.size}`,
    `• *Especificaciones del modelo:* ${notesLine}`,
    "",
    "_Entiendo que la reserva se confirma tras validar la disponibilidad del modelo y el 50% de adelanto._",
    "_(Si tengo foto de referencia, la adjunto aquí mismo)_",
  ]
    .filter((line) => line !== null)
    .join("\n");
}

export function buildWhatsAppUrl(orderPayload) {
  const message = buildWhatsAppMessage(orderPayload);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
