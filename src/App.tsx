import { useState, useMemo } from 'react'
import { ArrowRight, Globe, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { Navbar } from './components/Navbar'
import { CourseModal } from './components/CourseModal'
import { VideoPreviewModal } from './components/VideoPreviewModal'
import { AdmissionForm } from './components/AdmissionForm'
import { MobileExperience } from './components/MobileExperience'
import { useIsMobile } from './hooks/useIsMobile'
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
  const isMobile = useIsMobile()
  const [activeFilter, setActiveFilter] = useState<FilterTab>('All')
  const [activeCourseModal, setActiveCourseModal] = useState<CourseItem | null>(null)
  const [videoModalOpen, setVideoModalOpen] = useState(false)
  const [selectedCourseForForm, setSelectedCourseForForm] = useState<string>(COURSES[0].title)

  const featuredLead = useMemo(() => COURSES.find((c) => c.id === 'civil-engineering')!, [])
  const featuredRest = useMemo(
    () => COURSES.filter((c) => c.featured && c.id !== 'civil-engineering'),
    [],
  )
  const specializedCourses = useMemo(() => COURSES.filter((c) => !c.featured), [])

  const filteredCourses = useMemo(() => {
    if (activeFilter === 'All') return null
    return COURSES.filter((course) => course.category === activeFilter)
  }, [activeFilter])

  const handleApplyForCourse = (courseTitle: string) => {
    setSelectedCourseForForm(courseTitle)
    setActiveCourseModal(null)
    requestAnimationFrame(() => {
      const targetId = isMobile ? 'm-admissions' : 'admissions'
      document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' })
    })
  }

  return (
    <>
      {isMobile ? (
        <MobileExperience
          selectedCourseForForm={selectedCourseForForm}
          onCourseChange={setSelectedCourseForForm}
          onOpenCourse={setActiveCourseModal}
          onOpenVideo={() => setVideoModalOpen(true)}
        />
      ) : (
        <div className="min-h-screen w-full overflow-x-clip bg-[#0B0D14] text-[#EEF0F5]">
          <Navbar />

          <main className="w-full">
            {/* 1. FLAGSHIP SCENE HERO */}
            <section
              id="home"
              className="relative flex h-[min(94svh,860px)] min-h-[680px] w-full flex-col justify-between overflow-hidden pt-16"
            >
              <img
                src="/images/hero-engineering.jpg"
                alt="Two civil engineers inspecting a steel and concrete building frame at twilight"
                fetchPriority="high"
                className="absolute inset-0 h-full w-full object-cover object-[74%_center]"
              />
              <div className="hero-scrim-desktop absolute inset-0" />

              <div className="relative mx-auto flex w-full max-w-[1360px] flex-1 items-center px-10 py-24 lg:px-14">
                <div className="min-w-0 max-w-3xl">
                  <h1 className="enter-rise text-[clamp(48px,5.2vw,76px)] font-medium leading-[1.02] tracking-[-0.035em] text-[#EEF0F5]">
                    Practical Civil,
                    <br />
                    Mechanical and
                    <br />
                    PEB training
                  </h1>

                  <p className="enter-rise enter-delay-1 mt-7 text-[18px] font-normal text-[#A3A9B8]">
                    Chhapra and online · Led by {FOUNDER.name}
                  </p>

                  <div className="enter-rise enter-delay-2 mt-11 flex items-center gap-4">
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
                      className="inline-flex h-12 items-center justify-center rounded-[8px] border border-[#EEF0F5]/16 bg-[#11141C]/75 px-6 text-[14px] font-medium text-[#EEF0F5] backdrop-blur-sm transition-colors duration-150 hover:bg-[#1A1E28] active:scale-[0.98]"
                    >
                      Site videos
                    </button>
                  </div>
                </div>
              </div>

              {/* Architectural datum footer strip */}
              <div className="relative w-full border-t border-[#EEF0F5]/10 bg-[#0B0D14]/88 backdrop-blur-sm">
                <dl className="mx-auto grid max-w-[1360px] grid-cols-4 divide-x divide-[#EEF0F5]/8">
                  <div className="px-10 py-5 lg:px-14">
                    <dt className="text-[12px] text-[#7A8296]">Next batch</dt>
                    <dd className="mt-1 font-mono text-[14px] font-medium text-[#EEF0F5] tabular-nums">
                      {BRAND.batchDate}
                    </dd>
                  </div>
                  <div className="px-10 py-5 lg:px-14">
                    <dt className="text-[12px] text-[#7A8296]">Campus</dt>
                    <dd className="mt-1 text-[14px] font-medium text-[#EEF0F5]">
                      Chhapra, Bihar
                    </dd>
                  </div>
                  <div className="px-10 py-5 lg:px-14">
                    <dt className="text-[12px] text-[#7A8296]">Format</dt>
                    <dd className="mt-1 text-[14px] font-medium text-[#EEF0F5]">
                      Lab and online
                    </dd>
                  </div>
                  <div className="px-10 py-5 lg:px-14">
                    <dt className="text-[12px] text-[#7A8296]">Experience</dt>
                    <dd className="mt-1 font-mono text-[14px] font-medium text-[#EEF0F5] tabular-nums">
                      21 years
                    </dd>
                  </div>
                </dl>
              </div>
            </section>

            {/* 2. VARIED-RHYTHM EDITORIAL CURRICULUM */}
            <section id="courses" className="bg-white py-32 text-[#111827] lg:py-36">
              <div className="mx-auto max-w-[1360px] px-10 lg:px-14">
                <div className="flex items-end justify-between gap-8 border-b border-[#111827]/10 pb-8">
                  <h2 className="text-[40px] font-medium leading-[1.08] tracking-[-0.03em] text-[#111827] lg:text-[48px]">
                    Training tracks
                  </h2>

                  <div className="flex gap-2" role="tablist" aria-label="Filter courses">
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
                    {/* Flagship asymmetric spread for Track 1 */}
                    <button
                      type="button"
                      onClick={() => setActiveCourseModal(featuredLead)}
                      className="group mt-16 grid w-full grid-cols-12 items-center gap-8 text-left lg:gap-12"
                    >
                      <div className="col-span-12 overflow-hidden rounded-[14px] border border-[#111827]/8 bg-[#ECEFF4] lg:col-span-7">
                        <img
                          src={featuredLead.image}
                          alt={featuredLead.title}
                          className="aspect-[16/10] w-full object-cover"
                        />
                      </div>
                      <div className="col-span-12 flex flex-col justify-between py-2 lg:col-span-5">
                        <div>
                          <p className="font-mono text-[12px] text-[#6B7487] tabular-nums">
                            {featuredLead.number} · Flagship track · {featuredLead.duration}
                          </p>
                          <h3 className="mt-4 text-[34px] font-medium leading-[1.1] tracking-[-0.025em] text-[#111827] transition-colors duration-150 group-hover:text-[#1D4ED8] lg:text-[40px]">
                            {featuredLead.title}
                          </h3>
                          <p className="mt-3 text-[15px] text-[#4B5565]">
                            {featuredLead.shortSubtitle}
                          </p>
                          <p className="mt-6 text-[13px] text-[#6B7487]">
                            {featuredLead.tools.join(' · ')}
                          </p>
                        </div>

                        <div className="mt-10 inline-flex items-center gap-2 text-[14px] font-medium text-[#111827] transition-colors duration-150 group-hover:text-[#1D4ED8]">
                          View syllabus
                          <ArrowRight className="h-4 w-4 text-[#6B7487]" strokeWidth={1.5} />
                        </div>
                      </div>
                    </button>

                    {/* 3-column photographic gallery for Tracks 2–4 */}
                    <div className="mt-20 grid grid-cols-1 gap-10 border-t border-[#111827]/10 pt-16 md:grid-cols-2 lg:grid-cols-3">
                      {featuredRest.map((course) => (
                        <button
                          key={course.id}
                          type="button"
                          onClick={() => setActiveCourseModal(course)}
                          className="group flex flex-col text-left"
                        >
                          <div className="w-full overflow-hidden rounded-[12px] border border-[#111827]/8 bg-[#ECEFF4]">
                            <img
                              src={course.image}
                              alt={course.title}
                              className="aspect-[4/3] w-full object-cover"
                            />
                          </div>
                          <div className="mt-5 flex items-baseline justify-between gap-3">
                            <h3 className="text-[20px] font-medium leading-tight tracking-[-0.015em] text-[#111827] transition-colors duration-150 group-hover:text-[#1D4ED8]">
                              {course.title}
                            </h3>
                            <span className="shrink-0 font-mono text-[12px] text-[#6B7487] tabular-nums">
                              {course.duration}
                            </span>
                          </div>
                          <p className="mt-1.5 text-[13px] text-[#6B7487]">
                            {course.shortSubtitle}
                          </p>
                        </button>
                      ))}
                    </div>

                    {/* Minimal single-line index for Tracks 5–7 */}
                    <div className="mt-24 pt-4">
                      <div className="mb-5 flex items-baseline justify-between">
                        <h3 className="text-[16px] font-medium text-[#111827]">More tracks</h3>
                        <span className="text-[12px] text-[#6B7487]">Select for syllabus</span>
                      </div>
                      <div className="divide-y divide-[#111827]/10 border-y border-[#111827]/10">
                        {specializedCourses.map((course) => (
                          <CourseRow
                            key={course.id}
                            course={course}
                            onOpen={setActiveCourseModal}
                          />
                        ))}
                      </div>
                    </div>
                  </>
                )}
              </div>
            </section>

            {/* 3. SWISS OPEN-AIR STATS & STATEMENT */}
            <section
              id="about"
              className="border-t border-[#111827]/8 bg-[#F5F7FA] py-32 text-[#111827] lg:py-40"
            >
              <div className="mx-auto max-w-[1360px] px-10 lg:px-14">
                <div className="grid grid-cols-12 items-start gap-10 lg:gap-20">
                  <div className="col-span-12 lg:col-span-5">
                    <h2 className="text-[40px] font-medium leading-[1.08] tracking-[-0.03em] text-[#111827] lg:text-[48px]">
                      Real drawings, budgets, and sites
                    </h2>
                    <blockquote className="mt-12 border-l-2 border-[#2563EB] pl-5">
                      <p className="text-[16px] font-normal leading-[1.65] text-[#4B5565]">
                        “{FOUNDER.commitment}”
                      </p>
                    </blockquote>
                  </div>

                  <div className="col-span-12 lg:col-span-7">
                    <dl className="grid grid-cols-3 gap-12 border-b border-[#111827]/12 pb-14">
                      {IMPACT_STATS.map((stat) => (
                        <div key={stat.label}>
                          <dd className="text-[52px] font-medium leading-none tracking-[-0.03em] text-[#111827] tabular-nums lg:text-[60px]">
                            {stat.value}
                          </dd>
                          <dt className="mt-4 text-[13px] leading-snug text-[#6B7487]">
                            {stat.label}
                          </dt>
                        </div>
                      ))}
                    </dl>

                    <ul className="mt-12 grid grid-cols-3 gap-x-8 gap-y-6 text-[14px] text-[#111827]">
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

            {/* 4. FOUNDER MONOGRAPH SPREAD */}
            <section id="founder" className="bg-[#0B0D14] py-32 text-[#EEF0F5] lg:py-36">
              <div className="mx-auto max-w-[1360px] px-10 lg:px-14">
                <div className="grid grid-cols-12 items-start gap-10 lg:gap-20">
                  <div className="col-span-12 lg:col-span-5">
                    <div className="overflow-hidden rounded-[14px] border border-[#EEF0F5]/10 bg-[#11141C]">
                      <img
                        src={FOUNDER.image}
                        alt={`${FOUNDER.name}, ${FOUNDER.title}`}
                        className="aspect-[4/5] w-full object-cover object-top"
                      />
                    </div>
                  </div>

                  <div className="col-span-12 lg:col-span-7 pt-4">
                    <p className="text-[13px] text-[#7A8296]">{FOUNDER.title}</p>
                    <h2 className="mt-2 text-[48px] font-medium leading-[1.06] tracking-[-0.03em] text-[#EEF0F5] lg:text-[56px]">
                      {FOUNDER.name}
                    </h2>

                    <p className="mt-7 max-w-xl text-[17px] leading-[1.65] text-[#A3A9B8]">
                      21 years across civil construction, Pre-Engineered Buildings, structural steel fabrication, and industrial project execution—from design and budgeting to handover.
                    </p>

                    <div className="mt-16 border-t border-[#EEF0F5]/10 pt-8">
                      <h3 className="mb-6 text-[13px] font-medium text-[#7A8296]">
                        Core disciplines
                      </h3>
                      <ol className="grid grid-cols-2 gap-x-10 border-t border-[#EEF0F5]/8">
                        {EXPERTISE_AREAS.map((area, idx) => (
                          <li
                            key={area}
                            className="flex items-baseline gap-3 border-b border-[#EEF0F5]/8 py-4 text-[14px] text-[#A3A9B8]"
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

            {/* 5. ADMISSIONS */}
            <section id="admissions" className="bg-[#F5F7FA] py-32 text-[#111827] lg:py-36">
              <div className="mx-auto max-w-[1360px] px-10 lg:px-14">
                <div className="grid grid-cols-12 items-start gap-10 lg:gap-16">
                  <div className="col-span-12 lg:col-span-5">
                    <p className="font-mono text-[12px] text-[#6B7487] tabular-nums">
                      Batch starts {BRAND.batchLabel}
                    </p>
                    <h2 className="mt-2 text-[40px] font-medium leading-[1.1] tracking-[-0.03em] text-[#111827] lg:text-[44px]">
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

                  <div className="col-span-12 lg:col-span-7 lg:pt-12">
                    <AdmissionForm
                      selectedCourse={selectedCourseForForm}
                      onCourseChange={setSelectedCourseForForm}
                    />
                  </div>
                </div>
              </div>
            </section>
          </main>

          {/* 6. FOOTER */}
          <footer id="contact" className="border-t border-[#EEF0F5]/8 bg-[#07080D] text-[#EEF0F5]">
            <div className="mx-auto max-w-[1360px] px-10 py-24 lg:px-14">
              <div className="grid grid-cols-12 gap-12">
                <div className="col-span-5">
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

                <div className="col-span-2">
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

                <div className="col-span-5">
                  <h3 className="text-[12px] font-medium text-[#7A8296]">Contact</h3>
                  <ul className="mt-4 space-y-3 text-[14px] text-[#A3A9B8]">
                    {BRAND.phones.map((phone) => (
                      <li key={phone} className="flex items-center gap-2.5">
                        <Phone className="h-4 w-4 shrink-0 text-[#7A8296]" strokeWidth={1.5} />
                        <a
                          href={`tel:${phone.replace(/\s+/g, '')}`}
                          className="font-mono tabular-nums transition-colors duration-150 hover:text-[#EEF0F5]"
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

              <div className="mt-20 flex items-center justify-between border-t border-[#EEF0F5]/8 pt-8 text-[12px] text-[#7A8296]">
                <span>© {new Date().getFullYear()} {BRAND.name}</span>
                <span>{BRAND.tagline}</span>
              </div>
            </div>
          </footer>
        </div>
      )}

      <CourseModal
        course={activeCourseModal}
        onClose={() => setActiveCourseModal(null)}
        onApply={handleApplyForCourse}
      />
      <VideoPreviewModal open={videoModalOpen} onClose={() => setVideoModalOpen(false)} />
    </>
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
      className="group flex w-full items-center justify-between gap-6 py-6 text-left transition-colors duration-150 hover:bg-[#F5F7FA]"
    >
      <div className="flex min-w-0 items-baseline gap-6">
        <span className="w-5 shrink-0 font-mono text-[13px] text-[#6B7487] tabular-nums">
          {course.number}
        </span>
        <span className="truncate text-[17px] font-medium text-[#111827] transition-colors duration-150 group-hover:text-[#1D4ED8]">
          {course.title}
        </span>
      </div>

      <div className="flex shrink-0 items-center gap-5">
        <span className="font-mono text-[12px] text-[#6B7487] tabular-nums">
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
