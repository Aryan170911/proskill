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
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#07080D]/80 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="course-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[16px] border border-[#EEF0F5]/10 bg-[#11141C] text-[#EEF0F5]"
        onClick={(e) => e.stopPropagation()}
      >
        {course.image ? (
          <div className="relative h-52 w-full overflow-hidden border-b border-[#EEF0F5]/10">
            <img
              src={course.image}
              alt={course.title}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#11141C] via-[#11141C]/50 to-transparent" />
            <button
              type="button"
              onClick={onClose}
              className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-[8px] border border-[#EEF0F5]/15 bg-[#0B0D14]/80 text-[#EEF0F5] transition-colors duration-150 hover:bg-[#1A1E28]"
              aria-label="Close syllabus"
            >
              <X className="h-4 w-4" strokeWidth={1.5} />
            </button>
            <div className="absolute bottom-5 left-6 right-6">
              <p className="font-mono text-[12px] text-[#A3A9B8]">
                Track {course.number} · {course.category}
              </p>
              <h3
                id="course-modal-title"
                className="mt-1 text-[28px] font-medium leading-tight tracking-[-0.02em] text-[#EEF0F5]"
              >
                {course.title}
              </h3>
            </div>
          </div>
        ) : (
          <div className="flex items-start justify-between gap-4 border-b border-[#EEF0F5]/10 p-6">
            <div>
              <p className="font-mono text-[12px] text-[#A3A9B8]">
                Track {course.number} · {course.category}
              </p>
              <h3
                id="course-modal-title"
                className="mt-1 text-[28px] font-medium leading-tight tracking-[-0.02em] text-[#EEF0F5]"
              >
                {course.title}
              </h3>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[8px] border border-[#EEF0F5]/15 text-[#A3A9B8] transition-colors duration-150 hover:bg-[#1A1E28] hover:text-[#EEF0F5]"
              aria-label="Close syllabus"
            >
              <X className="h-4 w-4" strokeWidth={1.5} />
            </button>
          </div>
        )}

        <div className="space-y-6 p-6">
          <p className="text-[14px] leading-relaxed text-[#A3A9B8]">{course.description}</p>

          <dl className="grid grid-cols-1 gap-4 border-y border-[#EEF0F5]/10 py-4 sm:grid-cols-3">
            <div>
              <dt className="text-[12px] text-[#7A8296]">Duration</dt>
              <dd className="mt-1 text-[14px] font-medium text-[#EEF0F5] tabular-nums">
                {course.duration}
              </dd>
            </div>
            <div>
              <dt className="text-[12px] text-[#7A8296]">Mode</dt>
              <dd className="mt-1 text-[14px] font-medium text-[#EEF0F5]">{course.mode}</dd>
            </div>
            <div>
              <dt className="text-[12px] text-[#7A8296]">Level</dt>
              <dd className="mt-1 text-[14px] font-medium text-[#EEF0F5]">{course.level}</dd>
            </div>
          </dl>

          <div>
            <h4 className="mb-3 text-[13px] font-medium text-[#EEF0F5]">
              Syllabus highlights
            </h4>
            <ul className="space-y-2.5">
              {course.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-[14px] text-[#A3A9B8]">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#7A8296]"
                    strokeWidth={1.5}
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-2 text-[13px] font-medium text-[#EEF0F5]">
              Tools and standards
            </h4>
            <p className="text-[14px] text-[#A3A9B8]">{course.tools.join(', ')}</p>
          </div>

          <div className="flex flex-col gap-4 border-t border-[#EEF0F5]/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[13px] text-[#7A8296]">
              Next batch starts {BRAND.batchLabel}
            </p>
            <button
              type="button"
              onClick={() => onApply(course.title)}
              className="btn-top-highlight inline-flex h-11 items-center justify-center gap-2 rounded-[8px] bg-[#2563EB] px-5 text-[14px] font-medium text-white transition-colors duration-150 hover:bg-[#1D4ED8] active:scale-[0.98]"
            >
              Apply for this track
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
