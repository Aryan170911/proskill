import { useEffect } from 'react'
import { ArrowRight, PlayCircle, Video, X } from 'lucide-react'
import { BRAND } from '../data/proskillData'

interface VideoPreviewModalProps {
  open: boolean
  onClose: () => void
}

const PREVIEW_MODULES = [
  {
    title: 'Real Construction Site Walkthroughs',
    duration: 'Practical Field Module',
    desc: 'Reading structural drawings on live RCC & PEB steel erection sites.',
  },
  {
    title: 'PEB Framing & Shop Drawing Breakdown',
    duration: 'Design Office Preview',
    desc: 'Step-by-step detailing of tapered rafters, columns, purlins, and anchor bolts.',
  },
  {
    title: 'Estimation, BOQ & Interview Coaching',
    duration: 'Career Readiness Series',
    desc: 'Hands-on spreadsheets and mock technical Q&A from Brajesh Prasad.',
  },
]

export function VideoPreviewModal({ open, onClose }: VideoPreviewModalProps) {
  useEffect(() => {
    if (!open) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKey)
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#070B16]/85 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="video-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-2xl border border-white/10 bg-[#0B1020] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-56 overflow-hidden">
          <img
            src="/images/hero-engineering.jpg"
            alt="Proskill practical site video preview"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-[#0B1020]/65" />
          <button
            type="button"
            onClick={onClose}
            className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#0B1020]/80 text-white transition hover:bg-[#2563EB]"
            aria-label="Close academy preview"
          >
            <X className="h-5 w-5" />
          </button>
          <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
            <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-[#2563EB] text-white shadow-xl shadow-[#2563EB]/40">
              <PlayCircle className="h-8 w-8" />
            </span>
            <h3 id="video-modal-title" className="mt-4 text-xl font-bold text-white sm:text-2xl">
              {BRAND.name} Academy Overview & Site Videos
            </h3>
            <p className="mt-1 text-xs font-medium text-[#A2F226]">
              Official academy reel coming soon for the January 2027 batch
            </p>
          </div>
        </div>

        <div className="space-y-4 p-6">
          <p className="text-sm text-slate-300">
            Here is what our practical video library covers alongside classroom & lab sessions:
          </p>
          <div className="space-y-3">
            {PREVIEW_MODULES.map((mod) => (
              <div
                key={mod.title}
                className="flex items-start gap-3.5 rounded-xl border border-white/10 bg-[#0E265A]/40 p-3.5"
              >
                <div className="mt-0.5 rounded-lg bg-[#2563EB]/20 p-2 text-[#8099CF]">
                  <Video className="h-4 w-4" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h4 className="text-sm font-bold text-white">{mod.title}</h4>
                    <span className="rounded bg-white/10 px-2 py-0.5 text-[10px] font-semibold text-[#8099CF]">
                      {mod.duration}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-slate-300">{mod.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
            <a
              href={`https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(
                'Hello Proskill Team, I would like a sample practical site video and details for the January 2027 batch.'
              )}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-xs font-semibold text-white transition hover:bg-white/10"
            >
              Request Sample on WhatsApp
            </a>
            <a
              href="#admissions"
              onClick={onClose}
              className="inline-flex items-center gap-2 rounded-full bg-[#2563EB] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#1D4ED8]"
            >
              Reserve Your Seat
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
