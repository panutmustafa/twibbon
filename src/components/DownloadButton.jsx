import { useState, useEffect } from 'react'
import { Download, Loader2, Check, Share2, Copy, ExternalLink } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { staggerContainer, staggerItem, toastSlide } from '../utils/animations'

export default function DownloadButton({ onDownload, exporting, hasPhoto, templateName }) {
  const [toast, setToast] = useState(false)
  const [showShare, setShowShare] = useState(false)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (toast) {
      const t = setTimeout(() => setToast(false), 3000)
      return () => clearTimeout(t)
    }
  }, [toast])

  const handleDownload = async (format) => {
    const success = await onDownload(format)
    if (success) {
      setToast(true)
      setShowShare(false)
    }
  }

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // silent
    }
  }

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `Twibbon ${templateName || ''}`.trim(),
          text: 'Lihat twibbon keren yang saya buat!',
          url: window.location.href,
        })
      } catch {
        // silent
      }
    } else {
      setShowShare(!showShare)
    }
  }

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className="space-y-3 relative"
    >
      <motion.button
        variants={staggerItem}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => handleDownload('png')}
        disabled={!hasPhoto || exporting}
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 px-5 py-2.5 text-sm font-medium text-white shadow-lg transition-all duration-200 hover:from-blue-600 hover:to-purple-700 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-50"
      >
        {exporting ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            Mengekspor...
          </>
        ) : (
          <>
            <Download className="w-5 h-5" />
            Download PNG
          </>
        )}
      </motion.button>

      <motion.button
        variants={staggerItem}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => handleDownload('jpg')}
        disabled={!hasPhoto || exporting}
        className="flex w-full items-center justify-center gap-2 rounded-xl border-2 border-slate-200 px-5 py-2.5 text-sm font-medium text-slate-700 transition-all duration-200 hover:border-blue-400 hover:text-blue-500 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-700 dark:text-slate-300 dark:hover:border-blue-500"
      >
        <Download className="w-4 h-4" />
        Download JPG
      </motion.button>

      {hasPhoto && (
        <motion.div variants={staggerItem} className="relative">
          <button
            onClick={handleNativeShare}
            className="w-full flex items-center justify-center gap-2 py-2.5 px-6 rounded-xl text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors"
          >
            <Share2 className="w-4 h-4" />
            Bagikan
          </button>

          <AnimatePresence>
            {showShare && (
              <motion.div
                initial={{ opacity: 0, y: -10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                className="mt-2 p-3 bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-slate-200 dark:border-slate-700 space-y-2 max-h-[300px] overflow-y-auto"
              >
                <a
                  href="https://wa.me/?text=Lihat twibbon keren yang saya buat!"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
                >
                  <div className="w-8 h-8 rounded-lg bg-green-100 dark:bg-green-900/30 flex items-center justify-center shrink-0">
                    <ExternalLink className="w-4 h-4 text-green-600" />
                  </div>
                  <span className="text-sm text-slate-700 dark:text-slate-300">WhatsApp</span>
                </a>
                <a
                  href="https://www.facebook.com/sharer/sharer.php"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
                >
                  <div className="w-8 h-8 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center shrink-0">
                    <ExternalLink className="w-4 h-4 text-blue-600" />
                  </div>
                  <span className="text-sm text-slate-700 dark:text-slate-300">Facebook</span>
                </a>
                <a
                  href="https://twitter.com/intent/tweet?text=Lihat twibbon keren yang saya buat!"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
                >
                  <div className="w-8 h-8 rounded-lg bg-sky-100 dark:bg-sky-900/30 flex items-center justify-center shrink-0">
                    <ExternalLink className="w-4 h-4 text-sky-600" />
                  </div>
                  <span className="text-sm text-slate-700 dark:text-slate-300">Twitter / X</span>
                </a>
                <button
                  onClick={handleCopyLink}
                  className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
                >
                  <div className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-700 flex items-center justify-center shrink-0">
                    {copied ? (
                      <Check className="w-4 h-4 text-green-500" />
                    ) : (
                      <Copy className="w-4 h-4 text-slate-500" />
                    )}
                  </div>
                  <span className="text-sm text-slate-700 dark:text-slate-300">
                    {copied ? 'Tersalin!' : 'Salin Link'}
                  </span>
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}

      <AnimatePresence>
        {toast && (
          <motion.div
            variants={toastSlide}
            initial="initial"
            animate="animate"
            exit="exit"
            className="fixed bottom-6 left-1/2 z-50"
          >
            <div className="flex items-center gap-2 whitespace-nowrap px-5 py-3 bg-green-500 text-white rounded-xl shadow-2xl">
              <Check className="w-5 h-5 shrink-0" />
              <span className="text-sm font-medium">Twibbon berhasil dibuat!</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
