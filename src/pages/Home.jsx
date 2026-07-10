import { useRef, useCallback } from 'react'
import {
  GraduationCap,
  Calendar,
  MapPin,
  Upload,
  Move,
  Download,
  ChevronDown,
  BookOpen,
  Users,
  Heart,
  Clock,
  Mic,
  Building2,
  PartyPopper,
  HandHeart,
  Camera,
  Sparkles,
  MessageCircle,
  Star,
} from 'lucide-react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { template, schoolInfo } from '../data/templates'
import { useCanvasEditor } from '../hooks/useCanvasEditor'
import CanvasEditor from '../components/CanvasEditor'
import ControlPanel from '../components/ControlPanel'
import UploadBox from '../components/UploadBox'
import DownloadButton from '../components/DownloadButton'
import {
  fadeInUp,
  staggerContainer,
  staggerItem,
  floatAnimation,
} from '../utils/animations'

const mplsSteps = [
  {
    icon: Upload,
    title: 'Upload Foto',
    desc: 'Pilih foto terbaikmu untuk dipasangkan dengan frame MPLS.',
  },
  {
    icon: Move,
    title: 'Atur Posisi',
    desc: 'Geser, zoom, dan rotate foto sampai posisinya pas.',
  },
  {
    icon: Download,
    title: 'Download & Bagikan',
    desc: 'Unduh hasilnya dan bagikan ke media sosialmu.',
  },
]

const timeline = [
  {
    day: 'Hari ke-1',
    date: 'Senin, 13 Juli 2026',
    color: 'from-green-500 to-emerald-600',
    events: [
      { time: '07:00', icon: Camera, title: 'Welcome to School', desc: 'Penyambutan siswa baru.' },
      { time: '08:00', icon: Mic, title: 'Upacara Pembukaan', desc: 'Sambutan Kepala Sekolah dan perkenalan dewan guru.' },
      { time: '09:30', icon: Users, title: 'Perkenalan Guru & Staf', desc: 'Berkenalan dengan wali kelas dan staf pengajar.' },
      { time: '11:00', icon: Building2, title: 'Tour Sekolah', desc: 'Mengelilingi area sekolah: kelas, perpustakaan, kantin, dan UKS.' },
    ],
  },
  {
    day: 'Hari ke-2',
    date: 'Selasa, 14 Juli 2026',
    color: 'from-emerald-500 to-teal-600',
    events: [
      { time: '07:30', icon: Sparkles, title: 'Ice Breaking & Games', desc: 'Kegiatan seru untuk mencairkan suasana antar siswa baru.' },
      { time: '09:00', icon: BookOpen, title: 'Pengenalan Pembelajaran', desc: 'Simulasi kegiatan belajar mengajar di kelas.' },
      { time: '10:30', icon: HandHeart, title: 'Budaya & Norma Sekolah', desc: 'Pembinaan karakter dan tata tertib sekolah.' },
      { time: '13:00', icon: MessageCircle, title: 'Kelas Perkenalan', desc: 'Masuk ke kelas masing-masing dan berkenalan dengan teman sekelas.' },
    ],
  },
  {
    day: 'Hari ke-3',
    date: 'Rabu, 15 Juli 2026',
    color: 'from-teal-500 to-green-600',
    events: [
      { time: '07:30', icon: Star, title: 'Kegiatan Kelompok', desc: 'Kerja sama dalam tim untuk menyelesaikan tantangan seru.' },
      { time: '09:30', icon: PartyPopper, title: 'Pentas Seni & Bakat', desc: 'Pentas kreativitas dari siswa baru dan perkenalan kelas.' },
      { time: '11:00', icon: HandHeart, title: 'Doa Bersama', desc: 'Doa bersama untuk kelancaran proses belajar tahun ajaran baru.' },
      { time: '13:00', icon: Camera, title: 'Penutupan & Foto Bersama', desc: 'Upacara penutupan dan sesi foto bersama seluruh peserta MPLS.' },
    ],
  },
]

export default function Home() {
  const heroRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })
  const bgY = useTransform(scrollYProgress, [0, 1], [0, 100])

  const {
    canvasRef,
    photoImg,
    zoom,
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
  } = useCanvasEditor(template.id, template.frame)

  const scrollToTwibbon = () => {
    document.getElementById('twibbon')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section
        ref={heroRef}
        id="hero"
        aria-labelledby="hero-heading"
        className="relative overflow-hidden px-4 sm:px-6 lg:px-8 pb-20 pt-28 sm:pt-32"
      >
        <motion.div
          style={{ y: bgY }}
          className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(34,197,94,0.16),_transparent_35%),radial-gradient(circle_at_bottom_right,_rgba(16,181,129,0.18),_transparent_40%)]"
        />

        <motion.div
          animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-20 left-10 h-72 w-72 rounded-full bg-green-400/20 blur-3xl"
        />
        <motion.div
          animate={{ x: [0, -20, 0], y: [0, 30, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-10 right-10 h-96 w-96 rounded-full bg-emerald-400/20 blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="premium-pill mx-auto mb-6 inline-flex items-center gap-2 px-3 py-1.5 text-xs font-medium text-green-600 dark:text-green-400">
              <GraduationCap className="h-4 w-4" />
              Tahun Pelajaran {schoolInfo.academicYear}
            </div>
          </motion.div>

          <motion.h1
            id="hero-heading"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="text-[clamp(1.75rem,3.4vw,2.6rem)] font-extrabold leading-[1.08] text-slate-900 dark:text-white"
          >
            Selamat Datang
            <span className="gradient-text block">Siswa Baru {schoolInfo.name}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mx-auto mb-7 mt-3 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base dark:text-slate-400"
          >
            Buat twibbon MPLS untuk merayakan hari pertamamu di sekolah baru.
            Upload foto, atur posisi, dan bagikan ke media sosial!
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col items-center justify-center gap-3 sm:flex-row"
          >
            <button
              onClick={scrollToTwibbon}
              className="group flex items-center gap-2 rounded-2xl bg-gradient-to-r from-green-600 to-emerald-700 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_16px_45px_rgba(34,197,94,0.3)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_20px_60px_rgba(34,197,94,0.35)] sm:text-[15px]"
            >
              Buat Twibbon Sekarang
              <ChevronDown className="h-5 w-5 transition-transform group-hover:translate-y-0.5" />
            </button>
            <a
              href="#tentang"
              className="rounded-2xl border border-slate-200 bg-white/70 px-5 py-2.5 text-sm font-semibold text-slate-700 backdrop-blur transition-colors hover:bg-white dark:border-slate-700 dark:bg-slate-900/60 dark:text-slate-300 sm:text-[15px]"
            >
              Tentang MPLS
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-16 max-w-xl"
          >
            <div className="premium-shell p-3">
              <div className="rounded-[28px] bg-gradient-to-br from-green-500 via-emerald-500 to-teal-500 p-1 shadow-2xl animate-gradient">
                <div className="rounded-[24px] bg-white/90 p-4 dark:bg-slate-900/90 sm:p-5">
                  <motion.div
                    animate={floatAnimation}
                    className="flex aspect-square items-center justify-center rounded-[24px] bg-gradient-to-br from-green-400 to-emerald-500"
                  >
                    <div className="text-center">
                      <GraduationCap className="mx-auto mb-3 h-16 w-16 text-white/85" />
                      <p className="text-xs font-bold text-white/90 sm:text-sm">{schoolInfo.name}</p>
                      <p className="text-[10px] text-white/70 sm:text-xs">MPLS {schoolInfo.academicYear}</p>
                    </div>
                  </motion.div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-6 left-1/2 -translate-x-1/2"
        >
          <ChevronDown className="h-6 w-6 text-slate-400 dark:text-slate-500" />
        </motion.div>
      </section>

      {/* About MPLS Section */}
      <section id="tentang" className="px-4 sm:px-6 lg:px-8 py-20">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={fadeInUp}
            className="mb-12 text-center"
          >
            <h2 className="mb-3 text-[clamp(1.35rem,2.2vw,1.9rem)] font-semibold text-slate-900 dark:text-white">
              Tentang MPLS
            </h2>
            <p className="mx-auto max-w-xl text-sm leading-7 text-slate-500 dark:text-slate-400 sm:text-base">
              Masa Pengenalan Lingkungan Sekolah untuk siswa baru
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            variants={staggerContainer}
            className="mb-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            <motion.div
              variants={staggerItem}
              whileHover={{ y: -6, transition: { duration: 0.3 } }}
              className="premium-card p-6 text-center"
            >
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-green-500 to-emerald-600 shadow-lg">
                <Calendar className="h-7 w-7 text-white" />
              </div>
              <h3 className="mb-2 text-base font-semibold text-slate-900 dark:text-white">Kapan?</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">{schoolInfo.mplsDate}</p>
            </motion.div>

            <motion.div
              variants={staggerItem}
              whileHover={{ y: -6, transition: { duration: 0.3 } }}
              className="premium-card p-6 text-center"
            >
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 shadow-lg">
                <MapPin className="h-7 w-7 text-white" />
              </div>
              <h3 className="mb-2 text-base font-semibold text-slate-900 dark:text-white">Di Mana?</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">{schoolInfo.name}</p>
            </motion.div>

            <motion.div
              variants={staggerItem}
              whileHover={{ y: -6, transition: { duration: 0.3 } }}
              className="premium-card p-6 text-center sm:col-span-2 lg:col-span-1"
            >
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-500 to-green-600 shadow-lg">
                <BookOpen className="h-7 w-7 text-white" />
              </div>
              <h3 className="mb-2 text-base font-semibold text-slate-900 dark:text-white">Tema</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">{schoolInfo.mplsTheme}</p>
            </motion.div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            variants={staggerContainer}
            className="grid grid-cols-1 gap-8 sm:grid-cols-3"
          >
            {[
              { icon: Users, label: 'Mengenal Guru & Staf', desc: 'Berkenalan dengan para guru dan staf sekolah yang akan membimbingmu.' },
              { icon: MapPin, label: 'Jelajahi Sekolah', desc: 'Mengenal ruang kelas, perpustakaan, laboratorium, dan fasilitas sekolah.' },
              { icon: Heart, label: 'Buat Teman Baru', desc: 'Bertemu dan berkenalan dengan siswa baru lainnya dari berbagai kelas.' },
            ].map((item, i) => (
              <motion.div
                key={i}
                variants={staggerItem}
                className="flex items-start gap-4"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-green-100 dark:bg-green-900/30">
                  <item.icon className="h-5 w-5 text-green-600 dark:text-green-400" />
                </div>
                <div>
                  <h4 className="mb-1 text-sm font-semibold text-slate-900 dark:text-white">{item.label}</h4>
                  <p className="text-sm leading-6 text-slate-500 dark:text-slate-400">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Timeline Section */}
      <section id="jadwal" className="px-4 sm:px-6 lg:px-8 py-20 bg-green-50/50 dark:bg-green-950/20">
        <div className="mx-auto max-w-4xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={fadeInUp}
            className="mb-14 text-center"
          >
            <h2 className="mb-3 text-[clamp(1.35rem,2.2vw,1.9rem)] font-semibold text-slate-900 dark:text-white">
              Jadwal Kegiatan MPLS
            </h2>
            <p className="mx-auto max-w-xl text-sm leading-7 text-slate-500 dark:text-slate-400 sm:text-base">
              Rangkaian kegiatan selama 3 hari Masa Pengenalan Lingkungan Sekolah (Timeline bersifat tentatif).
            </p>
          </motion.div>

          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gradient-to-b from-green-400 via-emerald-400 to-teal-400 sm:left-1/2 sm:-translate-x-px" />

            {timeline.map((day, dayIndex) => (
              <motion.div
                key={dayIndex}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-50px' }}
                variants={staggerContainer}
                className="relative mb-12 last:mb-0"
              >
                {/* Day header */}
                <motion.div
                  variants={staggerItem}
                  className="relative mb-8 flex items-center gap-4 sm:justify-center"
                >
                  <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${day.color} text-sm font-bold text-white shadow-lg z-10`}>
                    <Clock className="h-5 w-5" />
                  </div>
                  <div className="sm:text-center">
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">{day.day}</h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{day.date}</p>
                  </div>
                </motion.div>

                {/* Events */}
                <div className="space-y-4 pl-14 sm:pl-0">
                  {day.events.map((event, eventIndex) => {
                    const isLeft = eventIndex % 2 === 0
                    return (
                      <motion.div
                        key={eventIndex}
                        variants={staggerItem}
                        className={`relative sm:w-[calc(50%-2rem)] ${isLeft ? 'sm:mr-auto sm:pr-8 sm:text-right' : 'sm:ml-auto sm:pl-8'}`}
                      >
                        {/* Dot on timeline */}
                        <div className="absolute top-4 -left-[2.35rem] h-3 w-3 rounded-full border-2 border-white bg-green-400 shadow sm:hidden" />
                        <div className={`absolute top-4 h-3 w-3 rounded-full border-2 border-white bg-green-400 shadow hidden sm:block ${isLeft ? '-right-[1.65rem]' : '-left-[1.65rem]'}`} />

                        <div className="premium-card p-4 sm:p-5">
                          <div className={`mb-2 flex items-center gap-2 ${isLeft ? 'sm:justify-end' : ''}`}>
                            <span className="rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-semibold text-green-700 dark:bg-green-900/40 dark:text-green-300">
                              {event.time} WIB
                            </span>
                            <event.icon className="h-4 w-4 text-green-500" />
                          </div>
                          <h4 className="mb-1 text-sm font-semibold text-slate-900 dark:text-white">{event.title}</h4>
                          <p className="text-xs leading-5 text-slate-500 dark:text-slate-400 sm:text-sm sm:leading-6">{event.desc}</p>
                        </div>
                      </motion.div>
                    )
                  })}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="px-4 sm:px-6 lg:px-8 py-20">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={fadeInUp}
            className="mb-12 text-center"
          >
            <h2 className="mb-3 text-[clamp(1.35rem,2.2vw,1.9rem)] font-semibold text-slate-900 dark:text-white">
              Cara Membuat Twibbon
            </h2>
            <p className="mx-auto max-w-xl text-sm leading-7 text-slate-500 dark:text-slate-400 sm:text-base">
              Hanya 3 langkah sederhana untuk membuat twibbon MPLS.
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            variants={staggerContainer}
            className="grid grid-cols-1 gap-8 sm:grid-cols-3"
          >
            {mplsSteps.map((step, i) => (
              <motion.div
                key={i}
                variants={staggerItem}
                whileHover={{ y: -6, transition: { duration: 0.3 } }}
                className="premium-card relative p-5 text-center sm:p-6"
              >
                <div className="absolute -top-4 left-1/2 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full bg-gradient-to-r from-green-500 to-emerald-600 text-sm font-bold text-white shadow-lg">
                  {i + 1}
                </div>
                <div className="mx-auto mb-4 mt-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-green-500 to-emerald-600 shadow-lg sm:h-14 sm:w-14">
                  <step.icon className="h-6 w-6 text-white sm:h-7 sm:w-7" />
                </div>
                <h3 className="mb-2 text-base font-semibold text-slate-900 dark:text-white">{step.title}</h3>
                <p className="text-sm leading-6 text-slate-500 dark:text-slate-400">{step.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Twibbon Maker Section */}
      <section id="twibbon" className="px-4 sm:px-6 lg:px-8 py-20">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={fadeInUp}
            className="mb-12 text-center"
          >
            <h2 className="mb-3 text-[clamp(1.35rem,2.2vw,1.9rem)] font-semibold text-slate-900 dark:text-white">
              Buat Twibbon MPLS
            </h2>
            <p className="mx-auto max-w-xl text-sm leading-7 text-slate-500 dark:text-slate-400 sm:text-base">
              Upload fotomu dan buat twibbon untuk MPLS {schoolInfo.name}.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_380px]">
            <div className="flex justify-center min-w-0">
              <CanvasEditor
                canvasRef={canvasRef}
                onDragStart={handleDragStart}
                onDragMove={handleDragMove}
                onDragEnd={handleDragEnd}
                isDragging={isDragging}
                photoImg={photoImg}
                loading={loading}
              />
            </div>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="space-y-6 min-w-0"
            >
              <motion.div variants={staggerItem} className="premium-card p-6">
                <h2 className="mb-4 font-bold text-slate-900 dark:text-white">1. Upload Foto</h2>
                <UploadBox
                  onUpload={handlePhotoUpload}
                  currentPhoto={photoImg}
                  onRemove={handleRemovePhoto}
                  loading={loading}
                />
              </motion.div>

              <motion.div variants={staggerItem} className="premium-card p-6">
                <h2 className="mb-4 font-bold text-slate-900 dark:text-white">2. Atur Foto</h2>
                <ControlPanel
                  zoom={zoom}
                  onZoomIn={handleZoomIn}
                  onZoomOut={handleZoomOut}
                  onZoomChange={setZoom}
                  onRotate={handleRotate}
                  onReset={handleReset}
                  hasPhoto={!!photoImg}
                />
              </motion.div>

              <motion.div variants={staggerItem} className="premium-card p-6">
                <h2 className="mb-4 font-bold text-slate-900 dark:text-white">3. Download</h2>
                <DownloadButton
                  onDownload={downloadCanvas}
                  exporting={exporting}
                  hasPhoto={!!photoImg}
                  templateName={template.name}
                />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}
