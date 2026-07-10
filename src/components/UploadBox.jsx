import { useCallback } from 'react'
import { useDropzone } from 'react-dropzone'
import { Upload, Image, X, AlertCircle } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { validateImage, compressImage } from '../utils/imageProcessor'
import { fadeInUp, scaleIn } from '../utils/animations'

export default function UploadBox({ onUpload, currentPhoto, onRemove, loading }) {
  const onDrop = useCallback(async (acceptedFiles) => {
    const file = acceptedFiles[0]
    if (!file) return

    const validation = validateImage(file)
    if (!validation.valid) {
      alert(validation.error)
      return
    }

    const compressed = await compressImage(file)
    onUpload(compressed)
  }, [onUpload])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'image/*': ['.jpg', '.jpeg', '.png', '.webp'] },
    maxFiles: 1,
    maxSize: 5 * 1024 * 1024,
  })

  if (currentPhoto) {
    return (
      <motion.div
        variants={scaleIn}
        initial="hidden"
        animate="visible"
        className="relative"
      >
        <div className="flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 300, delay: 0.1 }}
            className="w-12 h-12 rounded-lg bg-green-100 dark:bg-green-900/40 flex items-center justify-center shrink-0"
          >
            <Image className="w-6 h-6 text-green-600 dark:text-green-400" />
          </motion.div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-green-700 dark:text-green-300 truncate">
              Foto berhasil dimuat
            </p>
            <p className="text-xs text-green-500 dark:text-green-400">
              Geser foto pada canvas untuk mengatur posisi
            </p>
          </div>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={onRemove}
            className="p-1.5 rounded-lg hover:bg-green-100 dark:hover:bg-green-900/40 transition-colors shrink-0"
          >
            <X className="w-4 h-4 text-green-600 dark:text-green-400" />
          </motion.button>
        </div>
      </motion.div>
    )
  }

  return (
    <motion.div
      variants={fadeInUp}
      initial="hidden"
      animate="visible"
      {...getRootProps()}
      className={`relative cursor-pointer rounded-xl border-2 border-dashed p-6 text-center transition-all duration-300 sm:p-7 ${
        isDragActive
          ? 'border-blue-400 bg-blue-50 dark:bg-blue-900/20'
          : 'border-slate-300 dark:border-slate-600 hover:border-blue-400 dark:hover:border-blue-500 hover:bg-slate-50 dark:hover:bg-slate-800'
      }`}
    >
      <input {...getInputProps()} />
      <AnimatePresence mode="wait">
        {loading ? (
          <motion.div
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center gap-3"
          >
            <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-500 rounded-full animate-spin" />
            <p className="text-sm text-slate-500">Memproses gambar...</p>
          </motion.div>
        ) : (
          <motion.div
            key="upload"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center gap-3"
          >
            <motion.div
              animate={isDragActive ? { scale: 1.1, y: -4 } : { scale: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 300 }}
              className={`flex h-12 w-12 items-center justify-center rounded-2xl transition-colors sm:h-14 sm:w-14 ${
                isDragActive
                  ? 'bg-blue-100 dark:bg-blue-800'
                  : 'bg-slate-100 dark:bg-slate-700'
              }`}
            >
              <Upload className={`w-7 h-7 ${isDragActive ? 'text-blue-500' : 'text-slate-400'}`} />
            </motion.div>
            <div>
              <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
                {isDragActive ? 'Lepaskan foto di sini' : 'Drag & drop foto atau klik untuk upload'}
              </p>
              <p className="text-xs text-slate-400 mt-1">JPG, PNG, WEBP (maks. 5MB)</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="absolute bottom-2 right-2 flex items-center gap-1 text-xs text-slate-300 dark:text-slate-600 pointer-events-none">
        <AlertCircle className="w-3 h-3" />
        <span>5MB max</span>
      </div>
    </motion.div>
  )
}
