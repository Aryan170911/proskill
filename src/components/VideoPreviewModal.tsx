import { useEffect } from 'react'
import { ArrowRight, X } from 'lucide-react'
import { BRAND } from '../data/proskillData'

interface VideoPreviewModalProps {
  open: boolean
  onClose: () => void
}

const PREVIEW_MODULES = [
  {
    num: '01',
    title: 'Site Walkthroughs',
    desc: 'Reading structural drawings on live RCC and PEB steel erection sites.',
  },
  {
    num: '02',
    title: 'PEB Detailing Breakdown',
    desc: 'Step-by-step review of tapered rafters, columns, purlins, and anchor bolts.',
  },
  {
    num: '03',
    title: 'Estimation & Mock Interviews',
    desc: 'Working Excel BOQ sheets paired with technical Q&A led by Brajesh Prasad.',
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
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#070B16]/85 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="video-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-sm border border-white/15 bg-[#0B1020] text-white"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between border-b border-white/10 p-6">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-widest text-[#8099CF]">
              Practical Site Video Library
            </p>
            <h3 id="video-modal-title" className="mt-1 text-xl font-extrabold text-white">
              What the video modules cover
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-8 w-8 items-center justify-center rounded-sm border border-white/15 text-slate-200 hover:bg-white/10"
            aria-label="Close preview"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="divide-y divide-white/10 px-6">
          {PREVIEW_MODULES.map((mod) => (
            <div key={mod.num} className="grid grid-cols-12 gap-3 py-5">
              <span className="col-span-2 font-mono text-xs font-bold text-[#8099CF]">
                {mod.num}
              </span>
              <div className="col-span-10">
                <h4 className="text-sm font-bold text-white">{mod.title}</h4>
                <p className="mt-1 text-sm text-slate-400">{mod.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-3 border-t border-white/10 bg-[#070B16] p-6 sm:flex-row sm:items-center sm:justify-between">
          <a
            href={`https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(
              'Hello Proskill, please share a sample practical site video for the January 2027 batch.'
            )}`}
            target="_blank"
            rel="noreferrer"
            className="text-xs font-semibold text-[#8099CF] underline underline-offset-4 hover:text-white"
          >
            Request sample clip on WhatsApp
          </a>
          <a
            href="#admissions"
            onClick={onClose}
            className="inline-flex items-center justify-center gap-2 rounded-sm bg-[#2563EB] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#1D4ED8]"
          >
            Reserve a seat
            <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </div>
  )
}
