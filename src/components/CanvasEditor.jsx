import { useCallback, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { scaleIn } from '../utils/animations'

export default function CanvasEditor({
  canvasRef,
  onDragStart,
  onDragMove,
  onDragEnd,
  isDragging,
  photoImg,
  loading,
}) {
  const containerRef = useRef(null)

  const getEventPos = useCallback((e) => {
    const rect = containerRef.current?.getBoundingClientRect()
    if (!rect) return { x: 0, y: 0 }
    const clientX = e.touches ? e.touches[0].clientX : e.clientX
    const clientY = e.touches ? e.touches[0].clientY : e.clientY
    const scaleX = 1080 / rect.width
    const scaleY = 1080 / rect.height
    return {
      x: (clientX - rect.left) * scaleX - 540,
      y: (clientY - rect.top) * scaleY - 540,
    }
  }, [])

  const handlePointerDown = useCallback((e) => {
    if (!photoImg) return
    e.preventDefault()
    const pos = getEventPos(e)
    onDragStart(pos.x, pos.y)
  }, [photoImg, onDragStart, getEventPos])

  const handlePointerMove = useCallback((e) => {
    if (!isDragging) return
    e.preventDefault()
    const pos = getEventPos(e)
    onDragMove(pos.x, pos.y)
  }, [isDragging, onDragMove, getEventPos])

  const handlePointerUp = useCallback(() => {
    onDragEnd()
  }, [onDragEnd])

  return (
    <motion.div
      variants={scaleIn}
      initial="hidden"
      animate="visible"
      className="flex flex-col items-center"
    >
      <div className="relative w-full max-w-md sm:max-w-lg">
        <AnimatePresence>
          {photoImg && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="absolute -inset-3 rounded-3xl bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 opacity-30 blur-xl animate-pulse-glow pointer-events-none"
            />
          )}
        </AnimatePresence>

        <div
          ref={containerRef}
          className={`relative w-full aspect-square rounded-2xl overflow-hidden shadow-2xl border-2 transition-all duration-300 ${
            photoImg
              ? `border-blue-300 dark:border-blue-600 cursor-grab active:cursor-grabbing ${
                  isDragging ? 'ring-4 ring-blue-400/30' : ''
                }`
              : 'border-slate-200 dark:border-slate-700'
          }`}
          style={{ touchAction: 'none' }}
          onMouseDown={handlePointerDown}
          onMouseMove={handlePointerMove}
          onMouseUp={handlePointerUp}
          onMouseLeave={handlePointerUp}
          onTouchStart={handlePointerDown}
          onTouchMove={handlePointerMove}
          onTouchEnd={handlePointerUp}
        >
          <canvas
            ref={canvasRef}
            width={1080}
            height={1080}
            className="block w-full h-full"
          />

          <AnimatePresence>
            {loading && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-black/40 flex items-center justify-center backdrop-blur-sm"
              >
                <div className="flex flex-col items-center gap-3">
                  <div className="w-10 h-10 border-4 border-white/30 border-t-white rounded-full animate-spin" />
                  <p className="text-sm font-medium text-white">Memproses gambar...</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <AnimatePresence>
        {photoImg && (
          <motion.p
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mt-3 text-xs text-slate-400 dark:text-slate-500 text-center"
          >
            Klik dan geser foto untuk mengatur posisi
          </motion.p>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
