import {
  ZoomIn,
  ZoomOut,
  RotateCw,
  RefreshCw,
  SlidersHorizontal,
} from 'lucide-react'
import { motion } from 'framer-motion'
import { staggerContainer, staggerItem } from '../utils/animations'

export default function ControlPanel({
  zoom,
  onZoomIn,
  onZoomOut,
  onZoomChange,
  onRotate,
  onReset,
  hasPhoto,
}) {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className="space-y-4"
    >
      <motion.div variants={staggerItem} className="mb-1 flex items-center gap-2">
        <SlidersHorizontal className="w-4 h-4 text-blue-500" />
        <h3 className="font-semibold text-slate-900 dark:text-white text-sm">Pengaturan</h3>
      </motion.div>

      <motion.div variants={staggerItem}>
        <div className="flex items-center justify-between mb-2">
          <label className="text-sm text-slate-600 dark:text-slate-400">Zoom</label>
          <span className="text-sm font-medium text-blue-500">{Math.round(zoom * 100)}%</span>
        </div>
        <div className="flex items-center gap-2">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={onZoomOut}
            disabled={!hasPhoto}
            className="rounded-lg bg-slate-100 p-2 transition-colors hover:bg-slate-200 disabled:cursor-not-allowed disabled:opacity-40 dark:bg-slate-700 dark:hover:bg-slate-600"
          >
            <ZoomOut className="w-4 h-4 text-slate-600 dark:text-slate-300" />
          </motion.button>
          <input
            type="range"
            min="10"
            max="300"
            value={zoom * 100}
            onChange={(e) => onZoomChange(Number(e.target.value) / 100)}
            disabled={!hasPhoto}
            className="flex-1 h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-500 disabled:opacity-40"
          />
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={onZoomIn}
            disabled={!hasPhoto}
            className="rounded-lg bg-slate-100 p-2 transition-colors hover:bg-slate-200 disabled:cursor-not-allowed disabled:opacity-40 dark:bg-slate-700 dark:hover:bg-slate-600"
          >
            <ZoomIn className="w-4 h-4 text-slate-600 dark:text-slate-300" />
          </motion.button>
        </div>
      </motion.div>

      <motion.div variants={staggerItem} className="flex gap-2">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onRotate}
          disabled={!hasPhoto}
          className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-slate-100 px-3 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-200 disabled:cursor-not-allowed disabled:opacity-40 dark:bg-slate-700 dark:text-slate-300 dark:hover:bg-slate-600"
        >
          <RotateCw className="w-4 h-4" />
          Rotate 90&deg;
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onReset}
          disabled={!hasPhoto}
          className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-slate-100 px-3 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-200 disabled:cursor-not-allowed disabled:opacity-40 dark:bg-slate-700 dark:text-slate-300 dark:hover:bg-slate-600"
        >
          <RefreshCw className="w-4 h-4" />
          Reset
        </motion.button>
      </motion.div>
    </motion.div>
  )
}
