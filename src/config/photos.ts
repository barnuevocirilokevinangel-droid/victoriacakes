import { app } from './firebase'

export async function thumbnail(file: File) {
  if (!file.type.startsWith('image/') || file.size > 20 * 1024 * 1024) throw Error('Imagen incompatible')
  const bitmap = await createImageBitmap(file)
  try {
    const canvas = document.createElement('canvas')
    const ctx = canvas.getContext('2d')!
    for (const limit of [900, 640, 450]) {
      const scale = Math.min(1, limit / Math.max(bitmap.width, bitmap.height))
      canvas.width = Math.round(bitmap.width * scale)
      canvas.height = Math.round(bitmap.height * scale)
      ctx.fillStyle = 'white'
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height)
      const image = canvas.toDataURL('image/jpeg', 0.78)
      if (image.startsWith('data:image/jpeg;base64,') && image.length < 150000) return image
    }
    throw Error('Imagen demasiado grande')
  } finally {
    bitmap.close()
  }
}

// Si Storage no está habilitado se conserva la miniatura dentro del pedido privado.
export async function saveReference(preview: string) {
  if (!preview || !app.options.storageBucket) return preview
  try {
    const { getStorage, ref, uploadString } = await import('firebase/storage')
    const target = ref(getStorage(app), 'referencias/' + crypto.randomUUID() + '.jpg')
    return await Promise.race([
      uploadString(target, preview, 'data_url').then(() => target.fullPath),
      new Promise<string>((resolve) => setTimeout(() => resolve(preview), 3000)),
    ])
  } catch {
    return preview
  }
}
export async function photoUrl(path: string) {
  if (!path.startsWith('referencias/')) return path
  const { getStorage, getDownloadURL, ref } = await import('firebase/storage')
  return getDownloadURL(ref(getStorage(app), path))
}
