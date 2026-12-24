import { useEffect } from 'react'
import { ArrowRight, Check, X } from 'lucide-react'
import { BRAND, type CourseItem } from '../data/proskillData'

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
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#070B16]/80 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="course-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-sm border border-white/15 bg-[#0B1020] text-white"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-52 w-full overflow-hidden border-b border-white/10">
          <img
            src={course.image}
            alt={course.title}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B1020] via-[#0B1020]/55 to-transparent" />
          <button
            type="button"
            onClick={onClose}
            className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-sm border border-white/25 bg-[#0B1020]/85 text-white hover:bg-[#2563EB]"
            aria-label="Close syllabus"
          >
            <X className="h-4 w-4" />
          </button>
          <div className="absolute bottom-5 left-6 right-6">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#8099CF]">
              Track {course.index} / {course.category}
            </p>
            <h3
              id="course-modal-title"
              className="mt-1 text-2xl font-extrabold tracking-tight text-white sm:text-3xl"
            >
              {course.title}
            </h3>
          </div>
        </div>

        <div className="space-y-6 p-6 sm:p-8">
          <p className="text-sm leading-relaxed text-slate-300">{course.description}</p>

          <dl className="grid grid-cols-3 divide-x divide-white/10 border-y border-white/10 py-3.5 text-left">
            <div className="pr-3">
              <dt className="font-mono text-[10px] uppercase tracking-wider text-[#8099CF]">
                Duration
              </dt>
              <dd className="mt-1 text-xs font-bold text-white sm:text-sm">{course.duration}</dd>
            </div>
            <div className="px-3">
              <dt className="font-mono text-[10px] uppercase tracking-wider text-[#8099CF]">
                Mode
              </dt>
              <dd className="mt-1 text-xs font-bold text-white sm:text-sm">{course.mode}</dd>
            </div>
            <div className="pl-3">
              <dt className="font-mono text-[10px] uppercase tracking-wider text-[#8099CF]">
                Level
              </dt>
              <dd className="mt-1 text-xs font-bold text-white sm:text-sm">{course.level}</dd>
            </div>
          </dl>

          <div>
            <h4 className="mb-3 font-mono text-[11px] font-bold uppercase tracking-widest text-[#8099CF]">
              Syllabus Highlights
            </h4>
            <ul className="space-y-2.5">
              {course.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-slate-200">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-2 font-mono text-[11px] font-bold uppercase tracking-widest text-[#8099CF]">
              Tools & Standards
            </h4>
            <p className="text-sm font-semibold text-white">{course.tools.join('  ·  ')}</p>
          </div>

          <div className="flex flex-col gap-3 border-t border-white/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-slate-400">
              Next batch starts <strong className="text-white">{BRAND.batchLabel}</strong>.
            </p>
            <button
              type="button"
              onClick={() => onApply(course.title)}
              className="inline-flex items-center justify-center gap-2 rounded-sm bg-[#2563EB] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#1D4ED8]"
            >
              Apply for this track
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
