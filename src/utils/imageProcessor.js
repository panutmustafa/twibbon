const MAX_FILE_SIZE = 5 * 1024 * 1024
const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp']

export function validateImage(file) {
  if (!file) return { valid: false, error: 'Tidak ada file yang dipilih.' }
  if (!ALLOWED_TYPES.includes(file.type)) {
    return { valid: false, error: 'Format tidak didukung. Gunakan JPG, PNG, atau WEBP.' }
  }
  if (file.size > MAX_FILE_SIZE) {
    return { valid: false, error: 'Ukuran file terlalu besar. Maksimal 5MB.' }
  }
  return { valid: true, error: null }
}

export function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.onload = () => resolve(img)
    img.onerror = () => reject(new Error('Gagal memuat gambar.'))
    if (src instanceof File) {
      const reader = new FileReader()
      reader.onload = (e) => {
        img.src = e.target.result
      }
      reader.onerror = () => reject(new Error('Gagal membaca file.'))
      reader.readAsDataURL(src)
    } else {
      img.src = src
    }
  })
}

export async function renderCanvas(canvas, photo, frame, options = {}) {
  const { zoom = 1, rotation = 0, offsetX = 0, offsetY = 0 } = options
  const ctx = canvas.getContext('2d')
  const size = canvas.width

  ctx.clearRect(0, 0, size, size)

  ctx.save()

  if (photo) {
    ctx.translate(size / 2, size / 2)
    ctx.rotate((rotation * Math.PI) / 180)
    ctx.scale(zoom, zoom)

    const imgAspect = photo.width / photo.height
    let drawW, drawH
    if (imgAspect > 1) {
      drawH = size
      drawW = size * imgAspect
    } else {
      drawW = size
      drawH = size / imgAspect
    }

    ctx.drawImage(photo, -drawW / 2 + offsetX, -drawH / 2 + offsetY, drawW, drawH)
    ctx.restore()
  }

  if (frame) {
    ctx.drawImage(frame, 0, 0, size, size)
  }
}

export function exportCanvas(canvas, format = 'png', quality = 1.0) {
  const mimeType = format === 'jpg' ? 'image/jpeg' : 'image/png'
  return canvas.toDataURL(mimeType, quality)
}

export function makeBlackTransparent(source, size = 1080) {
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')
  ctx.drawImage(source, 0, 0, size, size)

  const imageData = ctx.getImageData(0, 0, size, size)
  const data = imageData.data

  for (let i = 0; i < data.length; i += 4) {
    const r = data[i]
    const g = data[i + 1]
    const b = data[i + 2]
    if (r < 30 && g < 30 && b < 30) {
      data[i + 3] = 0
    }
  }

  ctx.putImageData(imageData, 0, 0)
  return canvas
}

export function createFrameCanvas(size = 1080) {
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')

  const centerX = size / 2
  const centerY = size / 2
  const radius = size * 0.42

  ctx.clearRect(0, 0, size, size)

  ctx.beginPath()
  ctx.arc(centerX, centerY, radius + 30, 0, Math.PI * 2)
  ctx.arc(centerX, centerY, radius, 0, Math.PI * 2, true)
  ctx.closePath()

  const gradient = ctx.createLinearGradient(0, 0, size, size)
  gradient.addColorStop(0, '#3b82f6')
  gradient.addColorStop(0.5, '#8b5cf6')
  gradient.addColorStop(1, '#ec4899')
  ctx.fillStyle = gradient
  ctx.fill()

  const outerRadius = radius + 30
  ctx.beginPath()
  ctx.arc(centerX, centerY, outerRadius, 0, Math.PI * 2)
  ctx.lineWidth = 4
  ctx.strokeStyle = 'rgba(255,255,255,0.3)'
  ctx.stroke()

  const innerRadius = radius
  ctx.beginPath()
  ctx.arc(centerX, centerY, innerRadius, 0, Math.PI * 2)
  ctx.lineWidth = 3
  ctx.strokeStyle = 'rgba(255,255,255,0.5)'
  ctx.stroke()

  return canvas
}

export function compressImage(file, maxWidth = 2048, quality = 0.85) {
  return new Promise((resolve) => {
    const reader = new FileReader()
    reader.onload = (e) => {
      const img = new Image()
      img.onload = () => {
        const canvas = document.createElement('canvas')
        let w = img.width
        let h = img.height

        if (w > maxWidth) {
          h = (maxWidth / w) * h
          w = maxWidth
        }

        canvas.width = w
        canvas.height = h
        const ctx = canvas.getContext('2d')
        ctx.drawImage(img, 0, 0, w, h)

        canvas.toBlob(
          (blob) => {
            resolve(new File([blob], file.name, { type: file.type }))
          },
          file.type,
          quality
        )
      }
      img.src = e.target.result
    }
    reader.readAsDataURL(file)
  })
}
