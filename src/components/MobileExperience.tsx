import { useEffect, useRef, useState } from 'react'
import { ArrowRight, ChevronDown, Globe, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { AdmissionForm } from './AdmissionForm'
import {
  BRAND,
  COURSES,
  EXPERTISE_AREAS,
  FOUNDER,
  IMPACT_STATS,
  type CourseItem,
} from '../data/proskillData'

interface MobileExperienceProps {
  selectedCourseForForm: string
  onCourseChange: (value: string) => void
  onOpenCourse: (course: CourseItem) => void
  onOpenVideo: () => void
}

export function MobileExperience({
  selectedCourseForForm,
  onCourseChange,
  onOpenCourse,
  onOpenVideo,
}: MobileExperienceProps) {
  const featured = COURSES.filter((c) => c.featured)
  const additional = COURSES.filter((c) => !c.featured)

  const railRef = useRef<HTMLDivElement>(null)
  const [activeSlide, setActiveSlide] = useState(0)
  const [disciplinesOpen, setDisciplinesOpen] = useState(false)
  const [showDock, setShowDock] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setShowDock(window.scrollY > 420)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleRailScroll = () => {
    const el = railRef.current
    if (!el) return
    const cardWidth = el.clientWidth * 0.84 + 16
    const idx = Math.min(featured.length - 1, Math.max(0, Math.round(el.scrollLeft / cardWidth)))
    setActiveSlide(idx)
  }

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-[#0B0D14] text-[#EEF0F5]">
      {/* Minimal mobile app header */}
      <header className="fixed inset-x-0 top-0 z-40 flex h-14 items-center justify-between border-b border-[#EEF0F5]/8 bg-[#0B0D14]/88 px-5 backdrop-blur-md">
        <a href="#m-home" className="flex items-center gap-2.5">
          <img
            src="/images/proskill-mark.png"
            alt="Proskill mark"
            className="h-7 w-auto object-contain"
          />
          <span className="text-[16px] font-medium tracking-tight text-[#EEF0F5]">
            {BRAND.name}
          </span>
        </a>
        <a
          href="#m-admissions"
          className="font-mono text-[12px] text-[#A3A9B8] tabular-nums transition-colors hover:text-[#EEF0F5]"
        >
          {BRAND.batchDate}
        </a>
      </header>

      <main className="w-full">
        {/* 1. Full-bleed poster hero — engineers framed cleanly in upper viewport */}
        <section
          id="m-home"
          className="relative flex h-[min(88svh,840px)] min-h-[620px] w-full flex-col justify-end overflow-hidden pt-14"
        >
          <img
            src="/images/hero-engineering.jpg"
            alt="Two civil engineers inspecting a steel and concrete building frame"
            fetchPriority="high"
            className="absolute inset-0 h-full w-full object-cover object-[76%_24%]"
          />
          <div className="hero-scrim-mobile absolute inset-0" />

          <div className="relative px-5 pb-10 pt-40">
            <p className="font-mono text-[12px] text-[#A3A9B8]">
              Chhapra and online
            </p>
            <h1 className="enter-rise mt-3 text-[36px] font-medium leading-[1.06] tracking-[-0.03em] text-[#EEF0F5]">
              Practical Civil, Mechanical and PEB training
            </h1>
            <p className="enter-rise enter-delay-1 mt-3 text-[15px] leading-[1.5] text-[#A3A9B8]">
              Led by {FOUNDER.name}, 21 years on site
            </p>

            <div className="enter-rise enter-delay-2 mt-7 flex flex-col gap-3">
              <a
                href="#m-courses"
                className="btn-top-highlight flex h-12 w-full items-center justify-center gap-2 rounded-[10px] bg-[#2563EB] text-[15px] font-medium text-white transition-colors duration-150 hover:bg-[#1D4ED8] active:scale-[0.98]"
              >
                Browse tracks
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
              </a>
              <button
                type="button"
                onClick={onOpenVideo}
                className="flex h-12 w-full items-center justify-center rounded-[10px] border border-[#EEF0F5]/16 bg-[#11141C]/75 text-[15px] font-medium text-[#EEF0F5] backdrop-blur-sm transition-colors duration-150 active:scale-[0.98]"
              >
                Preview site videos
              </button>
            </div>
          </div>
        </section>

        {/* 2. Horizontal swipe track gallery */}
        <section id="m-courses" className="bg-white py-16 text-[#111827]">
          <div className="flex items-baseline justify-between px-5">
            <h2 className="text-[28px] font-medium leading-tight tracking-[-0.025em] text-[#111827]">
              Training tracks
            </h2>
            <span className="font-mono text-[12px] text-[#6B7487] tabular-nums">
              {activeSlide + 1} / {featured.length}
            </span>
          </div>

          <div
            ref={railRef}
            onScroll={handleRailScroll}
            className="no-scrollbar mt-7 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2"
          >
            {featured.map((course) => (
              <button
                key={course.id}
                type="button"
                onClick={() => onOpenCourse(course)}
                className="w-[82vw] shrink-0 snap-start text-left active:opacity-90"
              >
                <div className="overflow-hidden rounded-[14px] border border-[#111827]/8 bg-[#ECEFF4]">
                  <img
                    src={course.image}
                    alt={course.title}
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>
                <div className="mt-4 flex items-baseline justify-between gap-3">
                  <h3 className="text-[19px] font-medium tracking-[-0.015em] text-[#111827]">
                    {course.title}
                  </h3>
                  <span className="shrink-0 font-mono text-[12px] text-[#6B7487] tabular-nums">
                    {course.duration}
                  </span>
                </div>
                <p className="mt-1 text-[13px] text-[#6B7487]">{course.shortSubtitle}</p>
              </button>
            ))}
          </div>

          {/* Minimal dot indicator */}
          <div className="mt-5 flex items-center gap-2 px-5" aria-hidden="true">
            {featured.map((course, idx) => (
              <span
                key={course.id}
                className={`h-1 rounded-full transition-colors duration-200 ${
                  idx === activeSlide ? 'w-6 bg-[#111827]' : 'w-2 bg-[#111827]/15'
                }`}
              />
            ))}
          </div>

          {/* Tracks 5–7 compact ruled list */}
          <div className="mt-12 px-5">
            <h3 className="mb-3 text-[13px] font-medium text-[#6B7487]">More tracks</h3>
            <div className="divide-y divide-[#111827]/10 border-y border-[#111827]/10">
              {additional.map((course) => (
                <button
                  key={course.id}
                  type="button"
                  onClick={() => onOpenCourse(course)}
                  className="flex w-full items-center justify-between gap-4 py-4 text-left active:bg-[#F5F7FA]"
                >
                  <div className="flex min-w-0 items-baseline gap-3.5">
                    <span className="w-4 shrink-0 font-mono text-[12px] text-[#6B7487] tabular-nums">
                      {course.number}
                    </span>
                    <span className="truncate text-[15px] font-medium text-[#111827]">
                      {course.title}
                    </span>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-[#6B7487]" strokeWidth={1.5} />
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Open-air stats & quote */}
        <section className="border-t border-[#111827]/8 bg-[#F5F7FA] px-5 py-16 text-[#111827]">
          <dl className="grid grid-cols-3 gap-4 border-b border-[#111827]/10 pb-8">
            {IMPACT_STATS.map((stat) => (
              <div key={stat.label} className="min-w-0">
                <dd className="text-[28px] font-medium leading-none tracking-[-0.025em] text-[#111827] tabular-nums">
                  {stat.value}
                </dd>
                <dt className="mt-2 text-[11px] leading-snug text-[#6B7487]">{stat.label}</dt>
              </div>
            ))}
          </dl>

          <blockquote className="mt-8 border-l-2 border-[#2563EB] pl-4">
            <p className="text-[15px] leading-[1.6] text-[#4B5565]">
              “{FOUNDER.commitment}”
            </p>
          </blockquote>
        </section>

        {/* 4. Founder spread with expandable 12 disciplines */}
        <section id="m-founder" className="bg-[#0B0D14] pb-16 text-[#EEF0F5]">
          <div className="aspect-[4/5] w-full overflow-hidden bg-[#11141C]">
            <img
              src={FOUNDER.image}
              alt={`${FOUNDER.name}, ${FOUNDER.title}`}
              className="h-full w-full object-cover object-top"
            />
          </div>

          <div className="px-5 pt-8">
            <p className="text-[12px] text-[#7A8296]">{FOUNDER.title}</p>
            <h2 className="mt-1.5 text-[32px] font-medium leading-tight tracking-[-0.025em] text-[#EEF0F5]">
              {FOUNDER.name}
            </h2>
            <p className="mt-4 text-[15px] leading-[1.6] text-[#A3A9B8]">
              21 years across civil construction, Pre-Engineered Buildings, structural steel fabrication, and site execution.
            </p>

            <button
              type="button"
              onClick={() => setDisciplinesOpen((prev) => !prev)}
              className="mt-8 flex w-full items-center justify-between border-y border-[#EEF0F5]/12 py-4 text-[14px] font-medium text-[#EEF0F5]"
              aria-expanded={disciplinesOpen}
            >
              <span>12 core disciplines</span>
              <ChevronDown
                className={`h-4 w-4 text-[#7A8296] transition-transform duration-200 ${
                  disciplinesOpen ? 'rotate-180' : ''
                }`}
                strokeWidth={1.5}
              />
            </button>

            {disciplinesOpen && (
              <ol className="divide-y divide-[#EEF0F5]/8 border-b border-[#EEF0F5]/12">
                {EXPERTISE_AREAS.map((area, idx) => (
                  <li
                    key={area}
                    className="flex items-baseline gap-3.5 py-3 text-[14px] text-[#A3A9B8]"
                  >
                    <span className="w-5 shrink-0 font-mono text-[12px] text-[#7A8296] tabular-nums">
                      {idx + 1}
                    </span>
                    <span>{area}</span>
                  </li>
                ))}
              </ol>
            )}
          </div>
        </section>

        {/* 5. Admissions */}
        <section id="m-admissions" className="bg-[#F5F7FA] px-5 py-16 text-[#111827]">
          <p className="font-mono text-[12px] text-[#6B7487] tabular-nums">
            Batch starts {BRAND.batchLabel}
          </p>
          <h2 className="mt-1.5 text-[28px] font-medium leading-tight tracking-[-0.025em] text-[#111827]">
            Join the January batch
          </h2>

          <div className="mt-6 overflow-hidden rounded-[14px] border border-[#111827]/8">
            <img
              src="/images/admissions-students.jpg"
              alt="Engineering students outside the campus"
              className="aspect-[16/10] w-full object-cover object-top"
            />
          </div>

          <div className="mt-6">
            <AdmissionForm
              selectedCourse={selectedCourseForForm}
              onCourseChange={onCourseChange}
            />
          </div>

          <p className="mt-6 flex items-start gap-2 text-[12px] leading-relaxed text-[#6B7487]">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#6B7487]" strokeWidth={1.5} />
            <span>{BRAND.address}</span>
          </p>
        </section>
      </main>

      {/* 6. Minimal footer with space above sticky thumb dock */}
      <footer className="border-t border-[#EEF0F5]/8 bg-[#07080D] px-5 pb-28 pt-12 text-[#EEF0F5]">
        <div className="flex items-center gap-2.5">
          <img
            src="/images/proskill-mark.png"
            alt="Proskill mark"
            className="h-7 w-auto object-contain"
          />
          <span className="text-[16px] font-medium tracking-tight">{BRAND.name}</span>
        </div>
        <p className="mt-2 text-[12px] text-[#7A8296]">{BRAND.legalName}</p>

        <ul className="mt-8 space-y-3 text-[14px] text-[#A3A9B8]">
          {BRAND.phones.map((phone) => (
            <li key={phone} className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 shrink-0 text-[#7A8296]" strokeWidth={1.5} />
              <a href={`tel:${phone.replace(/\s+/g, '')}`} className="tabular-nums">
                {phone}
              </a>
            </li>
          ))}
          <li className="flex items-center gap-2.5">
            <Mail className="h-4 w-4 shrink-0 text-[#7A8296]" strokeWidth={1.5} />
            <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
          </li>
          <li className="flex items-center gap-2.5">
            <Globe className="h-4 w-4 shrink-0 text-[#7A8296]" strokeWidth={1.5} />
            <a href={BRAND.websiteUrl} target="_blank" rel="noreferrer">
              {BRAND.website}
            </a>
          </li>
        </ul>

        <p className="mt-10 border-t border-[#EEF0F5]/8 pt-6 text-[12px] text-[#7A8296]">
          © {new Date().getFullYear()} {BRAND.name} · {BRAND.tagline}
        </p>
      </footer>

      {/* Sticky bottom thumb action bar — fades in past hero */}
      <div
        className={`fixed inset-x-0 bottom-0 z-40 border-t border-[#EEF0F5]/10 bg-[#0B0D14]/95 px-4 pb-[max(12px,env(safe-area-inset-bottom))] pt-3 backdrop-blur-md transition-[transform,opacity] duration-200 ${
          showDock ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-full opacity-0'
        }`}
      >
        <div className="flex items-center gap-2.5">
          <a
            href={`https://wa.me/${BRAND.whatsappNumber}`}
            target="_blank"
            rel="noreferrer"
            aria-label="Message on WhatsApp"
            className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-[10px] border border-[#EEF0F5]/15 bg-[#11141C] text-[#EEF0F5] active:scale-[0.97]"
          >
            <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
          </a>
          <a
            href="#m-admissions"
            className="btn-top-highlight flex h-12 flex-1 items-center justify-center gap-2 rounded-[10px] bg-[#2563EB] text-[14px] font-medium text-white active:scale-[0.98]"
          >
            Apply for {BRAND.batchDate}
            <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
          </a>
        </div>
      </div>
    </div>
  )
}
