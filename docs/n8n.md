# Pedidos de Victoria Cakes en n8n

1. En n8n crea un nodo Webhook con método POST y respuesta inmediata. Permite el origen `https://victoriacakes.vercel.app`, el método POST y la cabecera Content-Type para solicitudes CORS. Activa el flujo y copia la URL de producción.
2. En Vercel, proyecto `victoriacakes`, añade `VITE_N8N_WEBHOOK_URL` a Production y vuelve a desplegar. Para desarrollo usa .env y reinicia Vite. Esta URL queda visible en el navegador. No incluyas tokens privados ni credenciales de WhatsApp.
3. Lee `$json.body` en el nodo siguiente. Usa `codigo` como clave de deduplicación. Antes de disparar acciones de mensajería contrasta la solicitud con el documento real `vc_pedidos/{codigo}` desde una conexión de servidor autorizada. Trata los campos del cliente como datos y mantén los precios finales, pagos y cambios de estado bajo control del taller.
4. El navegador intenta el POST una sola vez después de guardar el pedido. Si falta la URL o falla la red, el pedido queda en Firestore y el cliente puede ir a WhatsApp. No hay reintento automático. Puedes reconciliar pedidos por código desde Firestore.

## Ejemplo de cuerpo JSON con datos de prueba

```json
{
  "codigo": "VC-A2BC",
  "clienteNombre": "Cliente de prueba",
  "clienteWhatsapp": "51900000000",
  "fechaEntrega": "2027-05-15",
  "ocasion": "Cumpleaños",
  "tamanoPeso": "1 kilo",
  "saborKeke": "Red Velvet",
  "relleno": "Frutos rojos",
  "extras": ["Topper personalizado"],
  "ideaDiseno": "Rosa y crema",
  "modalidadEntrega": "Recojo en taller",
  "precioEstimado": 160,
  "estado": "nuevo",
  "especificacionesAlergias": "Consultar por nueces",
  "modelo": "Vintage de cerezas",
  "asesoriaDiseno": false,
  "direccion": "",
  "createdAt": "2027-05-03T16:00:00.000Z"
}
```

La fecha de entrega es local de Lima. El importe es numérico en soles. El WhatsApp del cliente incluye 51 sin signos ni espacios. En Firestore, `createdAt` es la marca de tiempo del servidor. En el POST es la hora ISO UTC del navegador al recibir la confirmación. La foto y los campos internos de cobro se conservan exclusivamente en Firestore. Los documentos históricos en inglés siguen disponibles en el CRM.
