import { useEffect } from 'react'
import { ArrowRight, X } from 'lucide-react'
import { BRAND } from '../data/proskillData'

interface VideoPreviewModalProps {
  open: boolean
  onClose: () => void
}

const PREVIEW_MODULES = [
  {
    num: '1',
    title: 'Site walkthroughs',
    desc: 'Reading structural drawings on live RCC and PEB steel erection sites.',
  },
  {
    num: '2',
    title: 'PEB detailing breakdown',
    desc: 'Step-by-step review of tapered rafters, columns, purlins, and anchor bolts.',
  },
  {
    num: '3',
    title: 'Estimation and mock interviews',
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
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#07080D]/80 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="video-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-[16px] border border-[#EEF0F5]/10 bg-[#11141C] text-[#EEF0F5]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#EEF0F5]/10 p-6">
          <div>
            <p className="text-[12px] text-[#7A8296]">Practical site video library</p>
            <h3
              id="video-modal-title"
              className="mt-1 text-[20px] font-medium tracking-[-0.01em] text-[#EEF0F5]"
            >
              What the video modules cover
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] border border-[#EEF0F5]/15 text-[#A3A9B8] transition-colors duration-150 hover:bg-[#1A1E28] hover:text-[#EEF0F5]"
            aria-label="Close preview"
          >
            <X className="h-4 w-4" strokeWidth={1.5} />
          </button>
        </div>

        <div className="divide-y divide-[#EEF0F5]/8 px-6">
          {PREVIEW_MODULES.map((mod) => (
            <div key={mod.num} className="grid grid-cols-12 gap-4 py-5">
              <span className="col-span-1 font-mono text-[13px] text-[#7A8296] tabular-nums">
                {mod.num}
              </span>
              <div className="col-span-11">
                <h4 className="text-[14px] font-medium text-[#EEF0F5]">{mod.title}</h4>
                <p className="mt-1 text-[14px] leading-relaxed text-[#A3A9B8]">{mod.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-3 border-t border-[#EEF0F5]/10 bg-[#07080D] p-6 sm:flex-row sm:items-center sm:justify-between">
          <a
            href={`https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(
              'Hello Proskill, please share a sample practical site video for the 15 January 2027 batch.'
            )}`}
            target="_blank"
            rel="noreferrer"
            className="text-[13px] text-[#A3A9B8] underline decoration-[#EEF0F5]/25 underline-offset-4 transition-colors duration-150 hover:text-[#EEF0F5]"
          >
            Request sample clip on WhatsApp
          </a>
          <a
            href="#admissions"
            onClick={onClose}
            className="inline-flex h-10 items-center justify-center gap-2 rounded-[8px] bg-[#EEF0F5] px-4 text-[13px] font-medium text-[#0B0D14] transition-colors duration-150 hover:bg-white"
          >
            Reserve a seat
            <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
          </a>
        </div>
      </div>
    </div>
  )
}
