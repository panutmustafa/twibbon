import { GraduationCap, Heart, MapPin, Phone, Mail } from 'lucide-react'
import { motion } from 'framer-motion'
import { schoolInfo } from '../data/templates'

export default function Footer() {
  return (
    <footer className="border-t border-slate-200/70 bg-white/70 backdrop-blur dark:border-slate-800 dark:bg-slate-900/70">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div>
            <div className="mb-4 flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-green-500 to-emerald-600">
                <GraduationCap className="h-4 w-4 text-white" />
              </div>
              <span className="text-lg font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                {schoolInfo.name}
              </span>
            </div>
            <p className="text-sm leading-relaxed text-slate-500 dark:text-slate-400">
              Masa Pengenalan Lingkungan Sekolah (MPLS) Tahun Pelajaran {schoolInfo.academicYear}.
            </p>
          </div>

          <div>
            <h3 className="mb-4 font-semibold text-slate-900 dark:text-white">Kontak</h3>
            <div className="space-y-3 text-sm text-slate-500 dark:text-slate-400">
              <div className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-green-500" />
                <span>{schoolInfo.address}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-green-500" />
                <span>{schoolInfo.phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-green-500" />
                <span>{schoolInfo.email}</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="mb-4 font-semibold text-slate-900 dark:text-white">Tentang MPLS</h3>
            <p className="text-sm leading-relaxed text-slate-500 dark:text-slate-400">
              MPLS adalah kegiatan penyambutan siswa baru untuk mengenal lingkungan sekolah, guru, dan teman-teman baru.
            </p>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-slate-200/70 pt-6 dark:border-slate-800 sm:flex-row"
        >
          <p className="text-sm text-slate-400 dark:text-slate-500">
            &copy; 2026 {schoolInfo.name}. Hak cipta dilindungi.
          </p>
          <p className="flex items-center gap-1 text-sm text-slate-400 dark:text-slate-500">
            Dibuat dengan <Heart className="h-3.5 w-3.5 fill-red-500 text-red-500" /> oleh Panut, S.Pd.
          </p>
        </motion.div>
      </div>
    </footer>
  )
}
