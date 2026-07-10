import { useState, useRef, useCallback, useEffect } from 'react'
import { loadImage, renderCanvas, createFrameCanvas, makeBlackTransparent } from '../utils/imageProcessor'

const CANVAS_SIZE = 1080

export function useCanvasEditor(templateId, framePath) {
  const canvasRef = useRef(null)
  const [photo, setPhoto] = useState(null)
  const [photoImg, setPhotoImg] = useState(null)
  const [frameImg, setFrameImg] = useState(null)
  const [zoom, setZoom] = useState(1)
  const [rotation, setRotation] = useState(0)
  const [offsetX, setOffsetX] = useState(0)
  const [offsetY, setOffsetY] = useState(0)
  const [isDragging, setIsDragging] = useState(false)
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 })
  const [loading, setLoading] = useState(false)
  const [exporting, setExporting] = useState(false)

  const initCanvas = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    canvas.width = CANVAS_SIZE
    canvas.height = CANVAS_SIZE
    const ctx = canvas.getContext('2d')
    ctx.fillStyle = '#e2e8f0'
    ctx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE)

    ctx.fillStyle = '#94a3b8'
    ctx.font = '24px Inter, sans-serif'
    ctx.textAlign = 'center'
    ctx.fillText('Upload foto untuk memulai', CANVAS_SIZE / 2, CANVAS_SIZE / 2)
  }, [])

  useEffect(() => {
    initCanvas()
  }, [initCanvas])

  const generateFrame = useCallback(async () => {
    if (framePath) {
      try {
        const img = await loadImage(framePath)
        const transparentFrame = makeBlackTransparent(img, CANVAS_SIZE)
        setFrameImg(transparentFrame)
        return
      } catch {
        // fall through to programmatic frame
      }
    }
    const frame = createFrameCanvas(CANVAS_SIZE)
    setFrameImg(frame)
  }, [framePath])

  useEffect(() => {
    generateFrame()
  }, [generateFrame])

  const updateCanvas = useCallback(async () => {
    const canvas = canvasRef.current
    if (!canvas) return

    await renderCanvas(canvas, photoImg, frameImg, {
      zoom,
      rotation,
      offsetX,
      offsetY,
    })
  }, [photoImg, frameImg, zoom, rotation, offsetX, offsetY])

  useEffect(() => {
    updateCanvas()
  }, [updateCanvas])

  const handlePhotoUpload = useCallback(async (file) => {
    setLoading(true)
    try {
      const img = await loadImage(file)
      setPhotoImg(img)
      setZoom(1)
      setRotation(0)
      setOffsetX(0)
      setOffsetY(0)
    } catch {
      alert('Gagal memuat gambar. Silakan coba lagi.')
    } finally {
      setLoading(false)
    }
  }, [])

  const handleRemovePhoto = useCallback(() => {
    setPhotoImg(null)
    setPhoto(null)
    setZoom(1)
    setRotation(0)
    setOffsetX(0)
    setOffsetY(0)
    initCanvas()
  }, [initCanvas])

  const handleZoomIn = useCallback(() => {
    setZoom(prev => Math.min(prev + 0.1, 3))
  }, [])

  const handleZoomOut = useCallback(() => {
    setZoom(prev => Math.max(prev - 0.1, 0.1))
  }, [])

  const handleRotate = useCallback(() => {
    setRotation(prev => (prev + 90) % 360)
  }, [])

  const handleReset = useCallback(() => {
    setZoom(1)
    setRotation(0)
    setOffsetX(0)
    setOffsetY(0)
  }, [])

  const handleDragStart = useCallback((clientX, clientY) => {
    setIsDragging(true)
    setDragStart({ x: clientX - offsetX, y: clientY - offsetY })
  }, [offsetX, offsetY])

  const handleDragMove = useCallback((clientX, clientY) => {
    if (!isDragging) return
    setOffsetX(clientX - dragStart.x)
    setOffsetY(clientY - dragStart.y)
  }, [isDragging, dragStart])

  const handleDragEnd = useCallback(() => {
    setIsDragging(false)
  }, [])

  const downloadCanvas = useCallback(async (format = 'png') => {
    const canvas = canvasRef.current
    if (!canvas) return
    setExporting(true)

    await new Promise((resolve) => setTimeout(resolve, 100))

    try {
      const mimeType = format === 'jpg' ? 'image/jpeg' : 'image/png'
      const dataUrl = canvas.toDataURL(mimeType, 1.0)
      const link = document.createElement('a')
      link.download = `twibbon-${templateId || 'result'}.${format}`
      link.href = dataUrl
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      return true
    } catch {
      return false
    } finally {
      setExporting(false)
    }
  }, [templateId])

  return {
    canvasRef,
    photoImg,
    zoom,
    rotation,
    offsetX,
    offsetY,
    loading,
    exporting,
    isDragging,
    handlePhotoUpload,
    handleRemovePhoto,
    handleZoomIn,
    handleZoomOut,
    setZoom,
    handleRotate,
    handleReset,
    handleDragStart,
    handleDragMove,
    handleDragEnd,
    downloadCanvas,
  }
}
