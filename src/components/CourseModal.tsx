import { useEffect } from 'react'
import { ArrowRight, CheckCircle2, Clock, Layers, MonitorPlay, Wrench, X } from 'lucide-react'
import type { CourseItem } from '../data/proskillData'

interface CourseModalProps {
  course: CourseItem | null
  onClose: () => void
  onApply: (courseTitle: string) => void
}

export function CourseModal({ course, onClose, onApply }: CourseModalProps) {
  useEffect(() => {
    if (!course) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKey)
    }
  }, [course, onClose])

  if (!course) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#070B16]/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="course-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/10 bg-[#0B1020] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-52 w-full overflow-hidden sm:h-60">
          <img
            src={course.image}
            alt={course.title}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B1020] via-[#0B1020]/50 to-transparent" />
          <button
            type="button"
            onClick={onClose}
            className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#0B1020]/75 text-white backdrop-blur-sm transition hover:bg-[#2563EB]"
            aria-label="Close course details"
          >
            <X className="h-5 w-5" />
          </button>
          <div className="absolute bottom-4 left-6 right-6">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#2563EB]/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">
              {course.category}
            </span>
            <h3
              id="course-modal-title"
              className="mt-2 text-2xl font-extrabold text-white sm:text-3xl"
            >
              {course.title}
            </h3>
            <p className="text-sm font-medium text-[#8099CF]">{course.shortSubtitle}</p>
          </div>
        </div>

        <div className="space-y-6 p-6 sm:p-8">
          <p className="text-sm leading-relaxed text-slate-300">{course.description}</p>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-[#0E265A]/45 p-3">
              <Clock className="h-4 w-4 shrink-0 text-[#A2F226]" />
              <div>
                <p className="text-[10px] uppercase tracking-wider text-[#8099CF]">Duration</p>
                <p className="text-xs font-semibold text-white">{course.duration}</p>
              </div>
            </div>
            <div className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-[#0E265A]/45 p-3">
              <MonitorPlay className="h-4 w-4 shrink-0 text-[#A2F226]" />
              <div>
                <p className="text-[10px] uppercase tracking-wider text-[#8099CF]">Mode</p>
                <p className="text-xs font-semibold text-white">{course.mode}</p>
              </div>
            </div>
            <div className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-[#0E265A]/45 p-3">
              <Layers className="h-4 w-4 shrink-0 text-[#A2F226]" />
              <div>
                <p className="text-[10px] uppercase tracking-wider text-[#8099CF]">Level</p>
                <p className="text-xs font-semibold text-white">{course.level}</p>
              </div>
            </div>
          </div>

          <div>
            <h4 className="mb-3 text-sm font-bold uppercase tracking-wider text-white">
              What You Will Learn
            </h4>
            <ul className="space-y-2.5">
              {course.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-slate-200">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-2.5 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#8099CF]">
              <Wrench className="h-3.5 w-3.5" />
              Tools & Industry Formats
            </h4>
            <div className="flex flex-wrap gap-2">
              {course.tools.map((tool) => (
                <span
                  key={tool}
                  className="rounded-lg border border-[#8099CF]/25 bg-white/5 px-3 py-1 text-xs font-medium text-slate-200"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-3 border-t border-white/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-[#8099CF]">
              Next offline & online batch begins <strong className="text-white">15 January 2027</strong>.
            </p>
            <button
              type="button"
              onClick={() => onApply(course.title)}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#2563EB]/30 transition hover:bg-[#1D4ED8]"
            >
              Apply for this Course
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
