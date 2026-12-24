import { useState, useMemo } from 'react'
import { ArrowRight, Globe, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { Navbar } from './components/Navbar'
import { CourseModal } from './components/CourseModal'
import { VideoPreviewModal } from './components/VideoPreviewModal'
import { AdmissionForm } from './components/AdmissionForm'
import {
  BRAND,
  COURSES,
  EXPERTISE_AREAS,
  FOUNDER,
  IMPACT_STATS,
  type CourseItem,
} from './data/proskillData'

const FILTER_TABS = ['All', 'Core tracks', 'Design and tools', 'Career prep'] as const
type FilterTab = (typeof FILTER_TABS)[number]

const KEY_PILLARS = [
  'Industry syllabus',
  '21-year mentor',
  'Computer lab',
  'Project-based work',
  'Site videos',
  'Interview prep',
]

const MODES = ['Offline lab', 'Online', 'Practical sprints', 'Workshops']

export default function App() {
  const [activeFilter, setActiveFilter] = useState<FilterTab>('All')
  const [activeCourseModal, setActiveCourseModal] = useState<CourseItem | null>(null)
  const [videoModalOpen, setVideoModalOpen] = useState(false)
  const [selectedCourseForForm, setSelectedCourseForForm] = useState<string>(COURSES[0].title)

  const featuredCourses = useMemo(() => COURSES.filter((c) => c.featured), [])
  const specializedCourses = useMemo(() => COURSES.filter((c) => !c.featured), [])

  const filteredCourses = useMemo(() => {
    if (activeFilter === 'All') return null
    return COURSES.filter((course) => course.category === activeFilter)
  }, [activeFilter])

  const handleApplyForCourse = (courseTitle: string) => {
    setSelectedCourseForForm(courseTitle)
    setActiveCourseModal(null)
    requestAnimationFrame(() => {
      document.getElementById('admissions')?.scrollIntoView({ behavior: 'smooth' })
    })
  }

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-[#0B0D14] text-[#EEF0F5]">
      <Navbar />

      <main className="w-full">
        {/* 1. HERO — scene-led, minimal copy, generous breathing room */}
        <section
          id="home"
          className="relative flex w-full flex-col justify-between overflow-x-clip pt-16 lg:min-h-[760px]"
        >
          <img
            src="/images/hero-engineering.jpg"
            alt="Two civil engineers inspecting a steel and concrete building frame at twilight"
            fetchPriority="high"
            className="absolute inset-0 h-full w-full object-cover object-[74%_center]"
          />
          <div className="hero-scrim absolute inset-0" />
          <div className="absolute inset-0 bg-[#0B0D14]/45 md:hidden" />

          <div className="relative mx-auto flex w-full max-w-7xl flex-1 items-center px-6 py-24 sm:py-32 lg:px-10 lg:py-36">
            <div className="min-w-0 max-w-3xl">
              <h1 className="enter-rise text-[36px] font-medium leading-[1.06] tracking-[-0.025em] text-[#EEF0F5] sm:text-[56px] lg:text-[64px] lg:tracking-[-0.03em]">
                Practical Civil, Mechanical
                <br className="hidden sm:block" /> and PEB training
              </h1>

              <p className="enter-rise enter-delay-1 mt-6 text-[16px] font-normal text-[#A3A9B8] sm:text-[18px]">
                Chhapra and online · Led by {FOUNDER.name}
              </p>

              <div className="enter-rise enter-delay-2 mt-10 flex flex-wrap items-center gap-4">
                <a
                  href="#courses"
                  className="btn-top-highlight inline-flex h-12 items-center justify-center gap-2 rounded-[8px] bg-[#2563EB] px-6 text-[14px] font-medium text-white transition-colors duration-150 hover:bg-[#1D4ED8] active:scale-[0.98]"
                >
                  Browse courses
                  <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                </a>
                <button
                  type="button"
                  onClick={() => setVideoModalOpen(true)}
                  className="inline-flex h-12 items-center justify-center rounded-[8px] border border-[#EEF0F5]/15 bg-[#11141C]/80 px-6 text-[14px] font-medium text-[#EEF0F5] transition-colors duration-150 hover:bg-[#1A1E28] active:scale-[0.98]"
                >
                  Site videos
                </button>
              </div>
            </div>
          </div>

          {/* Quiet datum bar */}
          <div className="relative w-full border-t border-[#EEF0F5]/10 bg-[#0B0D14]/90">
            <dl className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-[#EEF0F5]/8 sm:grid-cols-4">
              <div className="min-w-0 px-6 py-5 lg:px-10">
                <dt className="text-[12px] text-[#7A8296]">Next batch</dt>
                <dd className="mt-1 truncate text-[14px] font-medium text-[#EEF0F5] tabular-nums">
                  {BRAND.batchDate}
                </dd>
              </div>
              <div className="min-w-0 px-6 py-5 lg:px-10">
                <dt className="text-[12px] text-[#7A8296]">Campus</dt>
                <dd className="mt-1 truncate text-[14px] font-medium text-[#EEF0F5]">
                  Chhapra, Bihar
                </dd>
              </div>
              <div className="min-w-0 border-t border-[#EEF0F5]/8 px-6 py-5 sm:border-t-0 lg:px-10">
                <dt className="text-[12px] text-[#7A8296]">Format</dt>
                <dd className="mt-1 truncate text-[14px] font-medium text-[#EEF0F5]">
                  Lab and online
                </dd>
              </div>
              <div className="min-w-0 border-t border-[#EEF0F5]/8 px-6 py-5 sm:border-t-0 lg:px-10">
                <dt className="text-[12px] text-[#7A8296]">Experience</dt>
                <dd className="mt-1 truncate text-[14px] font-medium text-[#EEF0F5] tabular-nums">
                  21 years
                </dd>
              </div>
            </dl>
          </div>
        </section>

        {/* 2. COURSES — gallery photo grid, minimal captions */}
        <section id="courses" className="bg-white py-24 text-[#111827] lg:py-32">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="flex flex-col justify-between gap-6 border-b border-[#111827]/10 pb-8 md:flex-row md:items-end">
              <h2 className="text-[32px] font-medium leading-[1.12] tracking-[-0.02em] text-[#111827] sm:text-[40px]">
                Training tracks
              </h2>

              <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter courses">
                {FILTER_TABS.map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={activeFilter === tab}
                    onClick={() => setActiveFilter(tab)}
                    className={`rounded-[8px] px-3.5 py-2 text-[13px] font-medium transition-colors duration-150 ${
                      activeFilter === tab
                        ? 'bg-[#111827] text-white'
                        : 'bg-[#ECEFF4] text-[#4B5565] hover:text-[#111827]'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            {filteredCourses ? (
              <div className="mt-12 divide-y divide-[#111827]/10 border-b border-[#111827]/10">
                {filteredCourses.map((course) => (
                  <CourseRow key={course.id} course={course} onOpen={setActiveCourseModal} />
                ))}
              </div>
            ) : (
              <>
                <div className="mt-14 grid grid-cols-1 gap-x-10 gap-y-16 md:grid-cols-2 lg:gap-x-12 lg:gap-y-20">
                  {featuredCourses.map((course) => (
                    <CourseCard key={course.id} course={course} onOpen={setActiveCourseModal} />
                  ))}
                </div>

                {/* Compact single-line index for tracks 5–7 */}
                <div className="mt-24 pt-4">
                  <div className="mb-6 flex items-baseline justify-between">
                    <h3 className="text-[18px] font-medium tracking-[-0.01em] text-[#111827]">
                      More tracks
                    </h3>
                    <span className="text-[12px] text-[#6B7487]">Select for syllabus</span>
                  </div>

                  <div className="divide-y divide-[#111827]/10 border-y border-[#111827]/10">
                    {specializedCourses.map((course) => (
                      <CourseRow key={course.id} course={course} onOpen={setActiveCourseModal} />
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
        </section>

        {/* 3. ABOUT — open air stat band + quiet statement */}
        <section id="about" className="border-t border-[#111827]/8 bg-[#F5F7FA] py-24 text-[#111827] lg:py-32">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-20">
              <div className="min-w-0 lg:col-span-6">
                <h2 className="max-w-lg text-[32px] font-medium leading-[1.14] tracking-[-0.02em] text-[#111827] sm:text-[42px]">
                  Real drawings, budgets, and sites
                </h2>
                <blockquote className="mt-10 max-w-md border-l-2 border-[#2563EB] pl-5">
                  <p className="text-[16px] font-normal leading-[1.6] text-[#4B5565]">
                    “{FOUNDER.commitment}”
                  </p>
                </blockquote>
              </div>

              <div className="min-w-0 lg:col-span-6">
                <dl className="grid grid-cols-3 gap-6 border-b border-[#111827]/12 pb-12 sm:gap-10">
                  {IMPACT_STATS.map((stat) => (
                    <div key={stat.label} className="min-w-0">
                      <dd className="text-[32px] font-medium leading-none tracking-[-0.02em] text-[#111827] tabular-nums sm:text-[44px]">
                        {stat.value}
                      </dd>
                      <dt className="mt-3 text-[12px] leading-snug text-[#6B7487] sm:text-[13px]">
                        {stat.label}
                      </dt>
                    </div>
                  ))}
                </dl>

                <ul className="mt-10 grid grid-cols-2 gap-x-8 gap-y-5 text-[14px] text-[#111827]">
                  {KEY_PILLARS.map((pillar, idx) => (
                    <li key={pillar} className="flex items-baseline gap-3">
                      <span className="w-4 shrink-0 font-mono text-[12px] text-[#6B7487] tabular-nums">
                        {idx + 1}
                      </span>
                      <span>{pillar}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 4. FOUNDER — portrait-led editorial spread */}
        <section id="founder" className="bg-[#0B0D14] py-24 text-[#EEF0F5] lg:py-32">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="grid grid-cols-1 items-start gap-14 lg:grid-cols-12 lg:gap-20">
              <div className="min-w-0 lg:col-span-5">
                <div className="overflow-hidden rounded-[14px] border border-[#EEF0F5]/10 bg-[#11141C]">
                  <img
                    src={FOUNDER.image}
                    alt={`${FOUNDER.name}, ${FOUNDER.title}`}
                    className="aspect-[4/5] w-full object-cover object-top"
                  />
                </div>
              </div>

              <div className="min-w-0 lg:col-span-7 lg:pt-4">
                <p className="text-[13px] text-[#7A8296]">{FOUNDER.title}</p>
                <h2 className="mt-2 text-[36px] font-medium leading-[1.1] tracking-[-0.025em] text-[#EEF0F5] sm:text-[48px]">
                  {FOUNDER.name}
                </h2>

                <p className="mt-6 max-w-xl text-[16px] leading-[1.65] text-[#A3A9B8]">
                  21 years across civil construction, Pre-Engineered Buildings, structural steel fabrication, and industrial project execution—from design and budgeting to handover.
                </p>

                <div className="mt-14 border-t border-[#EEF0F5]/10 pt-8">
                  <h3 className="mb-6 text-[13px] font-medium text-[#7A8296]">
                    Core disciplines
                  </h3>
                  <ol className="grid grid-cols-1 gap-x-8 border-t border-[#EEF0F5]/8 sm:grid-cols-2">
                    {EXPERTISE_AREAS.map((area, idx) => (
                      <li
                        key={area}
                        className="flex items-baseline gap-3 border-b border-[#EEF0F5]/8 py-3.5 text-[14px] text-[#A3A9B8]"
                      >
                        <span className="w-6 shrink-0 font-mono text-[12px] text-[#7A8296] tabular-nums">
                          {idx + 1}
                        </span>
                        <span>{area}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. ADMISSIONS — large campus photo + spacious form */}
        <section id="admissions" className="bg-[#F5F7FA] py-24 text-[#111827] lg:py-32">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="grid grid-cols-1 items-start gap-14 lg:grid-cols-12 lg:gap-16">
              <div className="min-w-0 lg:col-span-5">
                <p className="text-[13px] text-[#6B7487]">
                  Batch starts {BRAND.batchLabel}
                </p>
                <h2 className="mt-2 text-[32px] font-medium leading-[1.12] tracking-[-0.02em] text-[#111827] sm:text-[40px]">
                  Join the January batch
                </h2>

                <div className="mt-10 overflow-hidden rounded-[14px] border border-[#111827]/8">
                  <img
                    src="/images/admissions-students.jpg"
                    alt="Engineering students outside the campus"
                    className="aspect-[4/3] w-full object-cover object-top"
                  />
                </div>

                <div className="mt-8 flex flex-wrap gap-2">
                  {MODES.map((mode) => (
                    <span
                      key={mode}
                      className="rounded-[6px] border border-[#111827]/10 bg-white px-3 py-1.5 text-[12px] text-[#4B5565]"
                    >
                      {mode}
                    </span>
                  ))}
                </div>

                <p className="mt-8 flex items-start gap-2.5 text-[13px] leading-relaxed text-[#6B7487]">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#6B7487]"
                    strokeWidth={1.5}
                  />
                  <span>{BRAND.address}</span>
                </p>
              </div>

              <div className="min-w-0 lg:col-span-7 lg:pt-12">
                <AdmissionForm
                  selectedCourse={selectedCourseForForm}
                  onCourseChange={setSelectedCourseForForm}
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 6. FOOTER — airy and minimal */}
      <footer id="contact" className="border-t border-[#EEF0F5]/8 bg-[#07080D] text-[#EEF0F5]">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-24">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
            <div className="min-w-0 md:col-span-5">
              <div className="flex items-center gap-2.5">
                <img
                  src="/images/proskill-mark.png"
                  alt="Proskill mark"
                  className="h-8 w-auto object-contain"
                />
                <span className="text-[17px] font-medium tracking-tight text-[#EEF0F5]">
                  {BRAND.name}
                </span>
              </div>
              <p className="mt-4 text-[13px] text-[#7A8296]">{BRAND.legalName}</p>
            </div>

            <div className="min-w-0 md:col-span-2">
              <h3 className="text-[12px] font-medium text-[#7A8296]">Pages</h3>
              <ul className="mt-4 space-y-3 text-[14px] text-[#A3A9B8]">
                <li>
                  <a href="#courses" className="transition-colors duration-150 hover:text-[#EEF0F5]">
                    Courses
                  </a>
                </li>
                <li>
                  <a href="#about" className="transition-colors duration-150 hover:text-[#EEF0F5]">
                    About
                  </a>
                </li>
                <li>
                  <a href="#founder" className="transition-colors duration-150 hover:text-[#EEF0F5]">
                    Founder
                  </a>
                </li>
                <li>
                  <a href="#admissions" className="transition-colors duration-150 hover:text-[#EEF0F5]">
                    Admissions
                  </a>
                </li>
              </ul>
            </div>

            <div className="min-w-0 md:col-span-5">
              <h3 className="text-[12px] font-medium text-[#7A8296]">Contact</h3>
              <ul className="mt-4 space-y-3 text-[14px] text-[#A3A9B8]">
                {BRAND.phones.map((phone) => (
                  <li key={phone} className="flex items-center gap-2.5">
                    <Phone className="h-4 w-4 shrink-0 text-[#7A8296]" strokeWidth={1.5} />
                    <a
                      href={`tel:${phone.replace(/\s+/g, '')}`}
                      className="tabular-nums transition-colors duration-150 hover:text-[#EEF0F5]"
                    >
                      {phone}
                    </a>
                  </li>
                ))}
                <li className="flex items-center gap-2.5">
                  <MessageCircle className="h-4 w-4 shrink-0 text-[#7A8296]" strokeWidth={1.5} />
                  <a
                    href={`https://wa.me/${BRAND.whatsappNumber}`}
                    target="_blank"
                    rel="noreferrer"
                    className="transition-colors duration-150 hover:text-[#EEF0F5]"
                  >
                    WhatsApp admissions
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 shrink-0 text-[#7A8296]" strokeWidth={1.5} />
                  <a
                    href={`mailto:${BRAND.email}`}
                    className="transition-colors duration-150 hover:text-[#EEF0F5]"
                  >
                    {BRAND.email}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Globe className="h-4 w-4 shrink-0 text-[#7A8296]" strokeWidth={1.5} />
                  <a
                    href={BRAND.websiteUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="transition-colors duration-150 hover:text-[#EEF0F5]"
                  >
                    {BRAND.website}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-16 flex flex-col justify-between gap-2 border-t border-[#EEF0F5]/8 pt-8 text-[12px] text-[#7A8296] sm:flex-row">
            <span>© {new Date().getFullYear()} {BRAND.name}</span>
            <span>{BRAND.tagline}</span>
          </div>
        </div>
      </footer>

      <CourseModal
        course={activeCourseModal}
        onClose={() => setActiveCourseModal(null)}
        onApply={handleApplyForCourse}
      />
      <VideoPreviewModal open={videoModalOpen} onClose={() => setVideoModalOpen(false)} />
    </div>
  )
}

function CourseCard({
  course,
  onOpen,
}: {
  course: CourseItem
  onOpen: (c: CourseItem) => void
}) {
  return (
    <button
      type="button"
      onClick={() => onOpen(course)}
      className="group flex flex-col text-left"
    >
      <div className="w-full overflow-hidden rounded-[12px] border border-[#111827]/8 bg-[#ECEFF4]">
        <img
          src={course.image}
          alt={course.title}
          className="aspect-[16/10] w-full object-cover"
        />
      </div>

      <div className="mt-5 flex w-full items-baseline justify-between gap-4 border-b border-[#111827]/10 pb-4">
        <div className="min-w-0">
          <h3 className="text-[20px] font-medium leading-tight tracking-[-0.015em] text-[#111827] transition-colors duration-150 group-hover:text-[#1D4ED8]">
            {course.title}
          </h3>
          <p className="mt-1 text-[13px] text-[#6B7487]">{course.shortSubtitle}</p>
        </div>

        <div className="flex shrink-0 items-center gap-3">
          <span className="font-mono text-[12px] text-[#6B7487] tabular-nums">
            {course.duration}
          </span>
          <ArrowRight
            className="h-4 w-4 text-[#6B7487] transition-colors duration-150 group-hover:text-[#1D4ED8]"
            strokeWidth={1.5}
          />
        </div>
      </div>
    </button>
  )
}

function CourseRow({
  course,
  onOpen,
}: {
  course: CourseItem
  onOpen: (c: CourseItem) => void
}) {
  return (
    <button
      type="button"
      onClick={() => onOpen(course)}
      className="group flex w-full items-center justify-between gap-6 py-5 text-left transition-colors duration-150 hover:bg-[#F5F7FA]"
    >
      <div className="flex min-w-0 items-baseline gap-5">
        <span className="w-5 shrink-0 font-mono text-[13px] text-[#6B7487] tabular-nums">
          {course.number}
        </span>
        <span className="truncate text-[16px] font-medium text-[#111827] transition-colors duration-150 group-hover:text-[#1D4ED8]">
          {course.title}
        </span>
      </div>

      <div className="flex shrink-0 items-center gap-4">
        <span className="hidden font-mono text-[12px] text-[#6B7487] tabular-nums sm:inline">
          {course.duration}
        </span>
        <ArrowRight
          className="h-4 w-4 text-[#6B7487] transition-colors duration-150 group-hover:text-[#1D4ED8]"
          strokeWidth={1.5}
        />
      </div>
    </button>
  )
}
