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
  TRAINING_MODES,
  WHY_CHOOSE,
  type CourseItem,
} from './data/proskillData'

const FILTER_TABS = ['All', 'Core tracks', 'Design and tools', 'Career prep'] as const
type FilterTab = (typeof FILTER_TABS)[number]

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
        {/* 1. HERO */}
        <section
          id="home"
          className="relative flex w-full flex-col justify-between overflow-x-clip pt-16 lg:min-h-[680px]"
        >
          <img
            src="/images/hero-engineering.jpg"
            alt="Two civil engineers inspecting a steel and concrete building frame at twilight"
            fetchPriority="high"
            className="absolute inset-0 h-full w-full object-cover object-[72%_center]"
          />
          <div className="hero-scrim absolute inset-0" />
          <div className="absolute inset-0 bg-[#0B0D14]/45 md:hidden" />

          <div className="relative mx-auto flex w-full max-w-7xl flex-1 items-center px-5 py-20 sm:py-24 lg:px-8 lg:py-32">
            <div className="min-w-0 max-w-3xl">
              <h1 className="enter-rise text-[36px] font-medium leading-[1.06] tracking-[-0.025em] text-[#EEF0F5] sm:text-[52px] lg:text-[60px] lg:tracking-[-0.03em]">
                Practical Civil, Mechanical
                <br className="hidden sm:block" /> and PEB training
              </h1>

              <p className="enter-rise enter-delay-1 mt-6 max-w-xl text-[16px] font-normal leading-[1.6] text-[#A3A9B8] sm:text-[18px]">
                Drawings, estimation, AutoCAD and Tekla basics, and field execution taught by{' '}
                {FOUNDER.name} in Chhapra and online
              </p>

              <div className="enter-rise enter-delay-2 mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#courses"
                  className="btn-top-highlight inline-flex h-12 items-center justify-center gap-2 rounded-[8px] bg-[#2563EB] px-5 text-[14px] font-medium text-white transition-colors duration-150 hover:bg-[#1D4ED8] active:scale-[0.98]"
                >
                  Browse courses
                  <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                </a>
                <button
                  type="button"
                  onClick={() => setVideoModalOpen(true)}
                  className="inline-flex h-12 items-center justify-center rounded-[8px] border border-[#EEF0F5]/15 bg-[#11141C]/80 px-5 text-[14px] font-medium text-[#EEF0F5] transition-colors duration-150 hover:bg-[#1A1E28] active:scale-[0.98]"
                >
                  Preview site videos
                </button>
              </div>
            </div>
          </div>

          {/* Grounded schedule datum strip */}
          <div className="relative w-full border-t border-[#EEF0F5]/10 bg-[#0B0D14]/92">
            <dl className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-[#EEF0F5]/8 sm:grid-cols-4">
              <div className="min-w-0 px-5 py-4 lg:px-8">
                <dt className="text-[12px] text-[#7A8296]">Next batch</dt>
                <dd className="mt-1 truncate text-[14px] font-medium text-[#EEF0F5] tabular-nums">
                  {BRAND.batchDate}
                </dd>
              </div>
              <div className="min-w-0 px-5 py-4 lg:px-8">
                <dt className="text-[12px] text-[#7A8296]">Campus</dt>
                <dd className="mt-1 truncate text-[14px] font-medium text-[#EEF0F5]">
                  Chhapra, Bihar
                </dd>
              </div>
              <div className="min-w-0 border-t border-[#EEF0F5]/8 px-5 py-4 sm:border-t-0 lg:px-8">
                <dt className="text-[12px] text-[#7A8296]">Format</dt>
                <dd className="mt-1 truncate text-[14px] font-medium text-[#EEF0F5]">
                  Offline lab and online
                </dd>
              </div>
              <div className="min-w-0 border-t border-[#EEF0F5]/8 px-5 py-4 sm:border-t-0 lg:px-8">
                <dt className="text-[12px] text-[#7A8296]">Mentor</dt>
                <dd className="mt-1 truncate text-[14px] font-medium text-[#EEF0F5]">
                  Brajesh Prasad, 21 years
                </dd>
              </div>
            </dl>
          </div>
        </section>

        {/* 2. COURSES */}
        <section id="courses" className="bg-white py-20 text-[#111827] lg:py-24">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="flex flex-col justify-between gap-6 border-b border-[#111827]/10 pb-6 md:flex-row md:items-end">
              <div>
                <p className="text-[12px] text-[#6B7487]">Curriculum</p>
                <h2 className="mt-1 text-[28px] font-medium leading-[1.15] tracking-[-0.02em] text-[#111827] sm:text-[36px]">
                  Training tracks
                </h2>
              </div>

              <div
                className="flex flex-wrap gap-2"
                role="tablist"
                aria-label="Filter courses"
              >
                {FILTER_TABS.map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={activeFilter === tab}
                    onClick={() => setActiveFilter(tab)}
                    className={`rounded-[8px] px-3 py-2 text-[13px] font-medium transition-colors duration-150 ${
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
              <div className="mt-10 divide-y divide-[#111827]/10 border-b border-[#111827]/10">
                {filteredCourses.map((course) => (
                  <CourseRow key={course.id} course={course} onOpen={setActiveCourseModal} />
                ))}
              </div>
            ) : (
              <>
                <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
                  {featuredCourses.map((course) => (
                    <CourseCard key={course.id} course={course} onOpen={setActiveCourseModal} />
                  ))}
                </div>

                <div className="mt-16 border-t border-[#111827]/12 pt-8">
                  <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-[20px] font-medium tracking-[-0.01em] text-[#111827]">
                      Additional tracks and career prep
                    </h3>
                    <span className="text-[12px] text-[#6B7487]">
                      Select any track for syllabus
                    </span>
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

        {/* 3. ABOUT */}
        <section id="about" className="border-t border-[#111827]/8 bg-[#F5F7FA] py-20 text-[#111827] lg:py-24">
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-5 lg:grid-cols-12 lg:px-8">
            <div className="min-w-0 lg:col-span-7">
              <p className="text-[12px] text-[#6B7487]">About {BRAND.name}</p>
              <h2 className="mt-1 text-[28px] font-medium leading-[1.15] tracking-[-0.02em] text-[#111827] sm:text-[36px]">
                Built around real drawings, budgets, and sites
              </h2>
              <p className="mt-4 max-w-2xl text-[15px] leading-[1.6] text-[#4B5565]">
                {BRAND.legalName} ({BRAND.name}) prepares Civil and Mechanical Engineering students for actual project work, closing the gap between classroom formulas and how design offices, fabrication shops, and sites operate.
              </p>

              <div className="mt-10 divide-y divide-[#111827]/10 border-y border-[#111827]/10">
                {WHY_CHOOSE.map((item, idx) => (
                  <div key={item.title} className="grid grid-cols-12 gap-4 py-4">
                    <span className="col-span-1 font-mono text-[13px] text-[#6B7487] tabular-nums">
                      {idx + 1}
                    </span>
                    <h3 className="col-span-11 text-[14px] font-medium text-[#111827] sm:col-span-4">
                      {item.title}
                    </h3>
                    <p className="col-span-11 col-start-2 text-[14px] leading-relaxed text-[#4B5565] sm:col-span-7 sm:col-start-auto">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex min-w-0 flex-col justify-start gap-10 lg:col-span-5 lg:border-l lg:border-[#111827]/10 lg:pl-12">
              <dl className="divide-y divide-[#111827]/10 border-y border-[#111827]/10">
                {IMPACT_STATS.map((stat) => (
                  <div key={stat.label} className="flex items-baseline justify-between gap-4 py-6">
                    <dd className="text-[32px] font-medium leading-none tracking-[-0.02em] text-[#111827] tabular-nums sm:text-[40px]">
                      {stat.value}
                    </dd>
                    <dt className="max-w-[180px] text-right text-[13px] text-[#4B5565]">
                      {stat.label}
                    </dt>
                  </div>
                ))}
              </dl>

              <blockquote className="border-l-2 border-[#2563EB] pl-5">
                <p className="text-[16px] font-medium leading-[1.5] text-[#111827]">
                  “{FOUNDER.commitment}”
                </p>
                <footer className="mt-3 text-[12px] text-[#6B7487]">
                  {FOUNDER.name}, {FOUNDER.title}
                </footer>
              </blockquote>
            </div>
          </div>
        </section>

        {/* 4. FOUNDER */}
        <section id="founder" className="bg-[#0B0D14] py-20 text-[#EEF0F5] lg:py-24">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
              <div className="min-w-0 lg:col-span-4">
                <div className="overflow-hidden rounded-[14px] border border-[#EEF0F5]/10 bg-[#11141C]">
                  <img
                    src={FOUNDER.image}
                    alt={`${FOUNDER.name}, ${FOUNDER.title}`}
                    className="aspect-[3/4] w-full object-cover object-top"
                  />
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-[#EEF0F5]/10 pt-3 text-[12px] text-[#7A8296]">
                  <span>{FOUNDER.title}</span>
                  <span className="font-mono tabular-nums">21 years experience</span>
                </div>
              </div>

              <div className="min-w-0 lg:col-span-8">
                <p className="text-[12px] text-[#7A8296]">Leadership</p>
                <h2 className="mt-1 text-[32px] font-medium leading-[1.12] tracking-[-0.02em] text-[#EEF0F5] sm:text-[44px]">
                  {FOUNDER.name}
                </h2>
                <p className="mt-2 text-[14px] text-[#A3A9B8]">
                  Civil engineering, structural steel and PEB
                </p>

                <div className="mt-6 max-w-2xl space-y-4 text-[15px] leading-[1.6] text-[#A3A9B8]">
                  {FOUNDER.paragraphs.map((para) => (
                    <p key={para}>{para}</p>
                  ))}
                </div>

                <div className="mt-12 border-t border-[#EEF0F5]/10 pt-8">
                  <div className="mb-4 flex items-baseline justify-between">
                    <h3 className="text-[14px] font-medium text-[#EEF0F5]">
                      Core areas of expertise
                    </h3>
                    <span className="font-mono text-[12px] text-[#7A8296] tabular-nums">
                      12 disciplines
                    </span>
                  </div>
                  <ol className="grid grid-cols-1 border-t border-[#EEF0F5]/8 sm:grid-cols-2 lg:grid-cols-3">
                    {EXPERTISE_AREAS.map((area, idx) => (
                      <li
                        key={area}
                        className="flex items-baseline gap-3 border-b border-[#EEF0F5]/8 py-3 pr-4 text-[14px] text-[#A3A9B8]"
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
        <section id="admissions" className="bg-[#F5F7FA] py-20 text-[#111827] lg:py-24">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
              <div className="min-w-0 space-y-6 lg:col-span-5">
                <div>
                  <p className="text-[12px] text-[#6B7487]">
                    Admissions open · {BRAND.batchLabel}
                  </p>
                  <h2 className="mt-1 text-[28px] font-medium leading-[1.15] tracking-[-0.02em] text-[#111827] sm:text-[36px]">
                    Reserve a seat for the January 2027 batch
                  </h2>
                  <p className="mt-3 text-[15px] leading-[1.6] text-[#4B5565]">
                    Offline computer lab batches run in small groups in Chhapra so every student gets drawing review and direct feedback. Online courses are open nationwide.
                  </p>
                </div>

                <div className="overflow-hidden rounded-[12px] border border-[#111827]/8">
                  <img
                    src="/images/admissions-students.jpg"
                    alt="Engineering students outside the campus"
                    className="aspect-[16/9] w-full object-cover object-top"
                  />
                </div>

                <div className="border-t border-[#111827]/10 pt-5">
                  <h3 className="text-[13px] font-medium text-[#111827]">Ways to join</h3>
                  <ul className="mt-3 space-y-2 text-[14px] text-[#4B5565]">
                    {TRAINING_MODES.map((item) => (
                      <li key={item} className="flex items-baseline gap-2.5">
                        <span className="h-1 w-1 shrink-0 -translate-y-0.5 rounded-full bg-[#6B7487]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex items-start gap-2.5 border-t border-[#111827]/10 pt-5 text-[13px] text-[#4B5565]">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#6B7487]"
                    strokeWidth={1.5}
                  />
                  <span>{BRAND.address}</span>
                </div>
              </div>

              <div className="min-w-0 lg:col-span-7 lg:pl-6">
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
        <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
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
              <p className="mt-3 text-[13px] text-[#A3A9B8]">{BRAND.legalName}</p>
              <p className="mt-4 max-w-sm text-[13px] leading-relaxed text-[#7A8296]">
                Practical training for Civil, Mechanical, and PEB engineering students. Led by {FOUNDER.name}.
              </p>
            </div>

            <div className="min-w-0 md:col-span-2">
              <h3 className="text-[12px] font-medium text-[#7A8296]">Pages</h3>
              <ul className="mt-4 space-y-2.5 text-[14px] text-[#A3A9B8]">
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
              <ul className="mt-4 space-y-2.5 text-[14px] text-[#A3A9B8]">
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
                    WhatsApp admissions desk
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
                <li className="flex items-start gap-2.5 pt-1 text-[13px] text-[#7A8296]">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#7A8296]" strokeWidth={1.5} />
                  <span>{BRAND.address}</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col justify-between gap-2 border-t border-[#EEF0F5]/8 pt-6 text-[12px] text-[#7A8296] sm:flex-row">
            <span>
              © {new Date().getFullYear()} {BRAND.name} · {BRAND.legalName}
            </span>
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
    <article className="flex flex-col border-b border-[#111827]/10 pb-8">
      <div className="overflow-hidden rounded-[12px] border border-[#111827]/8 bg-[#ECEFF4]">
        <img
          src={course.image}
          alt={course.title}
          className="aspect-[16/10] w-full object-cover"
        />
      </div>

      <div className="mt-4 flex items-center justify-between text-[12px] text-[#6B7487]">
        <span className="tabular-nums">
          <span className="font-mono">{course.number}</span> · {course.category}
        </span>
        <span className="tabular-nums">{course.duration}</span>
      </div>

      <h3 className="mt-2 text-[22px] font-medium leading-tight tracking-[-0.015em] text-[#111827]">
        {course.title}
      </h3>
      <p className="mt-1 text-[13px] text-[#4B5565]">{course.shortSubtitle}</p>
      <p className="mt-3 flex-1 text-[14px] leading-relaxed text-[#4B5565]">
        {course.description}
      </p>

      <div className="mt-5 flex items-center justify-between border-t border-[#111827]/8 pt-4">
        <span className="text-[13px] text-[#6B7487]">{course.mode}</span>
        <button
          type="button"
          onClick={() => onOpen(course)}
          className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#111827] transition-colors duration-150 hover:text-[#1D4ED8]"
        >
          View syllabus
          <ArrowRight className="h-4 w-4 text-[#6B7487]" strokeWidth={1.5} />
        </button>
      </div>
    </article>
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
      className="group grid w-full grid-cols-12 items-baseline gap-4 py-5 text-left transition-colors duration-150 hover:bg-[#F5F7FA]"
    >
      <span className="col-span-1 font-mono text-[13px] text-[#6B7487] tabular-nums">
        {course.number}
      </span>
      <div className="col-span-11 sm:col-span-4">
        <span className="block text-[15px] font-medium text-[#111827] transition-colors duration-150 group-hover:text-[#1D4ED8]">
          {course.title}
        </span>
        <span className="text-[13px] text-[#6B7487]">{course.shortSubtitle}</span>
      </div>
      <p className="col-span-11 col-start-2 text-[14px] leading-relaxed text-[#4B5565] sm:col-span-5 sm:col-start-auto">
        {course.description}
      </p>
      <div className="col-span-11 col-start-2 flex items-center justify-between gap-3 sm:col-span-2 sm:col-start-auto sm:justify-end">
        <span className="text-[13px] text-[#6B7487] tabular-nums">{course.duration}</span>
        <ArrowRight className="h-4 w-4 shrink-0 text-[#6B7487] transition-colors duration-150 group-hover:text-[#1D4ED8]" strokeWidth={1.5} />
      </div>
    </button>
  )
}
