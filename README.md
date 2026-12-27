# Victoria Cakes

Tienda en `/` y taller en `/admin`. React con TypeScript, Tailwind, Vite, Firebase Authentication y Firestore. Vercel publica la rama `main`.

## Primer uso del taller

1. En **Ajustes** cambia el PIN de acceso y comprueba el WhatsApp de Ruth (+51 919 719 683). Puedes editarlo con o sin el prefijo 51. Yape y Plin se guardan aparte para las respuestas privadas. Si falta el WhatsApp, la tienda guarda la solicitud y permite compartir el resumen sin seleccionar un destinatario.
2. En **Catálogo** revisa precios, modelos y sabores. Los datos iniciales son de muestra. La diferencia entre el precio del modelo y la base de su tamaño se conserva como recargo al cambiar de tamaño. El pedido es un estimado hasta que el taller guarda el precio final.
3. En **Agenda** marca los días sin cupo. La anticipación se calcula hasta las 9 a. m. de Lima de la fecha elegida. Los días bloqueados conservan sus pedidos existentes. El contador incluye confirmados y en producción.
4. En **Pedidos** registra el adelanto acumulado, el medio de pago y el precio final antes de confirmar. Al recibir el resto marca **Saldo cobrado en su totalidad**. Los adelantos excluyen cancelados. Los saldos incluyen pedidos confirmados, en producción o entregados. La semana transcurre de lunes a domingo. Los enlaces abren WhatsApp con el texto preparado y requieren que la persona pulse enviar.

## Desarrollo y pruebas

Usa Node.js 24, `npm ci` y una copia de `.env.example` en `.env` con los valores de la aplicación web de Firebase. `npm run dev` utiliza los servicios del proyecto indicado en esas variables. No incluyas contraseñas, claves de servicio ni tokens privados en variables de Vite.

- `npm test` verifica fechas, montos, números de teléfono y mensajes.
- `npm run test:integration` necesita Firebase CLI, Java 21 y Chromium de Playwright (`npx playwright install chromium --only-shell`). Utiliza exclusivamente el proyecto de emulación `demo-victoriacakes` y vacía sus datos de prueba. Los puertos 8189, 9198 y 5187 deben estar libres.
- `npm run build` comprueba TypeScript y genera `dist`. `npm run preview` permite inspeccionarlo localmente.
- El webhook opcional se configura con `VITE_N8N_WEBHOOK_URL`. Consulta el [ejemplo para n8n](docs/n8n.md).

## Firebase

Proyecto `victoriacakes-chimbote`. El PIN es la contraseña de una cuenta de Firebase Authentication, con sesión por pestaña. El UID autorizado figura en las reglas y en `src/config/auth.ts`. Para cambiar a otro proyecto crea una cuenta exclusiva, actualiza el UID en esos archivos y en las pruebas, y configura las variables de Vite antes de compilar. Para restablecer un PIN perdido conserva el UID al cambiar la contraseña con Firebase Admin.

- `vc_config/taller`, `vc_catalogo` y `vc_fechas_bloqueadas` admiten lectura pública. `vc_config/pagos` queda reservado al taller.
- Los visitantes pueden crear `vc_pedidos` en estado nuevo. No pueden leer, sobrescribir ni modificar pedidos. Los códigos de cuatro caracteres se usan como claves de documento. Firestore comprueba el plazo y los bloqueos al guardar.
- Al abrir el taller, el inicio automático carga los modelos y ajustes únicamente si sus colecciones están vacías. Los datos iniciales y los importes de los extras están en `src/data/shop.ts`.
- Para publicar cambios de reglas ejecuta `firebase deploy --only firestore:rules`. El despliegue de Vercel no modifica reglas.
- Las imágenes de los clientes se reducen en el dispositivo. Sin Storage se guarda una miniatura en el pedido privado. Si ya existe un bucket, publica `storage.rules` con `firebase deploy --only storage`, indica `VITE_FIREBASE_STORAGE_BUCKET` y vuelve a compilar. Se conserva la miniatura si falla la carga.
- Revisa la [procedencia de las fotografías](docs/fotografias.md) al actualizar la galería.
