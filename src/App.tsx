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

const FILTER_TABS = ['All', 'Core Tracks', 'Design & Tools', 'Career Prep'] as const
type FilterTab = (typeof FILTER_TABS)[number]

export default function App() {
  const [activeFilter, setActiveFilter] = useState<FilterTab>('All')
  const [activeCourseModal, setActiveCourseModal] = useState<CourseItem | null>(null)
  const [videoModalOpen, setVideoModalOpen] = useState(false)
  const [selectedCourseForForm, setSelectedCourseForForm] = useState<string>(COURSES[0].title)

  const featuredCourses = useMemo(() => COURSES.filter((c) => c.featured), [])
  const specializedCourses = useMemo(() => COURSES.filter((c) => !c.featured), [])

  const visibleCourses = useMemo(() => {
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
    <div className="min-h-screen bg-[#0B1020] text-white">
      <Navbar />

      <main>
        {/* 1. HERO */}
        <section id="home" className="relative flex min-h-[86vh] flex-col justify-between pt-16">
          <img
            src="/images/hero-engineering.jpg"
            alt="Civil engineers inspecting a multi-story steel and concrete frame at twilight"
            className="absolute inset-0 h-full w-full object-cover object-[72%_center]"
          />
          <div className="hero-scrim absolute inset-0" />

          <div className="relative mx-auto flex w-full max-w-7xl flex-1 items-center px-5 py-20 lg:px-8 lg:py-24">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8099CF]">
                <span className="inline-block h-2 w-2 bg-[#A2F226]" aria-hidden="true" />
                <span>Admissions Open · {BRAND.batchLabel}</span>
              </div>

              <h1 className="mt-6 text-4xl font-black leading-[1.06] tracking-[-0.03em] text-white sm:text-5xl lg:text-6xl">
                Crack Placements.
                <br />
                Build Your Future.
              </h1>

              <p className="mt-6 max-w-lg text-base leading-relaxed text-slate-300">
                Practical training in Civil, Mechanical, and PEB engineering—drawings, estimation, AutoCAD & Tekla basics, and field execution taught by{' '}
                <strong className="font-semibold text-white">{FOUNDER.name}</strong>.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-6">
                <a
                  href="#courses"
                  className="inline-flex items-center gap-2.5 rounded-sm bg-[#2563EB] px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#1D4ED8]"
                >
                  Browse Courses
                  <ArrowRight className="h-4 w-4" />
                </a>
                <button
                  type="button"
                  onClick={() => setVideoModalOpen(true)}
                  className="border-b border-white/40 pb-1 text-sm font-semibold text-white transition-colors hover:border-[#A2F226] hover:text-[#A2F226]"
                >
                  Preview site video modules
                </button>
              </div>
            </div>
          </div>

          {/* Grounded datum strip — architectural title-block style */}
          <div className="relative border-t border-white/15 bg-[#0B1020]/90">
            <dl className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-white/10 text-left sm:grid-cols-4">
              <div className="px-5 py-4 lg:px-8">
                <dt className="font-mono text-[10px] uppercase tracking-widest text-[#8099CF]">
                  Next Batch
                </dt>
                <dd className="mt-1 text-sm font-bold text-white">{BRAND.batchDate}</dd>
              </div>
              <div className="px-5 py-4 lg:px-8">
                <dt className="font-mono text-[10px] uppercase tracking-widest text-[#8099CF]">
                  Campus
                </dt>
                <dd className="mt-1 text-sm font-bold text-white">Chhapra, Bihar</dd>
              </div>
              <div className="border-t border-white/10 px-5 py-4 sm:border-t-0 lg:px-8">
                <dt className="font-mono text-[10px] uppercase tracking-widest text-[#8099CF]">
                  Format
                </dt>
                <dd className="mt-1 text-sm font-bold text-white">Offline Lab & Online</dd>
              </div>
              <div className="border-t border-white/10 px-5 py-4 sm:border-t-0 lg:px-8">
                <dt className="font-mono text-[10px] uppercase tracking-widest text-[#8099CF]">
                  Mentor
                </dt>
                <dd className="mt-1 text-sm font-bold text-white">Brajesh Prasad · 21 Yrs</dd>
              </div>
            </dl>
          </div>
        </section>

        {/* 2. COURSES & SYLLABUS INDEX */}
        <section id="courses" className="bg-white py-20 text-[#0B1020] lg:py-24">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="flex flex-col justify-between gap-6 border-b border-slate-300 pb-6 md:flex-row md:items-end">
              <div>
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#2563EB]">
                  Curriculum
                </p>
                <h2 className="mt-2 text-3xl font-black tracking-[-0.025em] text-[#0B1020] sm:text-4xl">
                  Training Tracks
                </h2>
              </div>

              <div className="flex flex-wrap gap-6" role="tablist" aria-label="Filter courses">
                {FILTER_TABS.map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={activeFilter === tab}
                    onClick={() => setActiveFilter(tab)}
                    className={`-mb-[25px] border-b-2 pb-3 text-xs font-bold uppercase tracking-wider transition-colors ${
                      activeFilter === tab
                        ? 'border-[#2563EB] text-[#0B1020]'
                        : 'border-transparent text-slate-500 hover:text-[#0B1020]'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            {visibleCourses ? (
              <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2">
                {visibleCourses.map((course) => (
                  <CourseCard key={course.id} course={course} onOpen={setActiveCourseModal} />
                ))}
              </div>
            ) : (
              <>
                {/* Flagship 2x2 photographic grid */}
                <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2">
                  {featuredCourses.map((course) => (
                    <CourseCard key={course.id} course={course} onOpen={setActiveCourseModal} />
                  ))}
                </div>

                {/* Hairline-ruled index for remaining specialized tracks */}
                <div className="mt-16 border-t-2 border-[#0B1020] pt-8">
                  <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-lg font-extrabold tracking-tight text-[#0B1020]">
                      Additional Tracks & Career Prep
                    </h3>
                    <span className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                      Click any track for syllabus
                    </span>
                  </div>

                  <div className="divide-y divide-slate-200 border-y border-slate-200">
                    {specializedCourses.map((course) => (
                      <button
                        key={course.id}
                        type="button"
                        onClick={() => setActiveCourseModal(course)}
                        className="group grid w-full grid-cols-12 items-baseline gap-4 py-5 text-left transition-colors hover:bg-[#F5F7FA]"
                      >
                        <span className="col-span-2 font-mono text-xs font-bold text-[#2563EB] sm:col-span-1">
                          {course.index}
                        </span>
                        <div className="col-span-10 sm:col-span-4">
                          <span className="block text-base font-extrabold text-[#0B1020] group-hover:text-[#2563EB]">
                            {course.title}
                          </span>
                          <span className="text-xs text-slate-500">{course.shortSubtitle}</span>
                        </div>
                        <p className="col-span-12 text-sm text-slate-600 sm:col-span-5">
                          {course.description}
                        </p>
                        <div className="col-span-12 flex items-center justify-between gap-2 sm:col-span-2 sm:justify-end">
                          <span className="font-mono text-xs font-semibold text-slate-500">
                            {course.duration}
                          </span>
                          <ArrowRight className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-1 group-hover:text-[#2563EB]" />
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
        </section>

        {/* 3. ABOUT & WHY PROSKILL */}
        <section id="about" className="border-t border-slate-200 bg-[#F5F7FA] py-20 text-[#0B1020] lg:py-24">
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-14 px-5 lg:grid-cols-12 lg:px-8">
            <div className="lg:col-span-7">
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#2563EB]">
                About {BRAND.name}
              </p>
              <h2 className="mt-2 text-3xl font-black leading-tight tracking-[-0.025em] text-[#0B1020] sm:text-4xl">
                Built around real drawings, real budgets, and real construction sites.
              </h2>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-700 sm:text-base">
                {BRAND.legalName} ({BRAND.name}) prepares Civil and Mechanical Engineering students for actual project work—closing the gap between classroom formulas and how design offices, fabrication shops, and sites operate.
              </p>

              <div className="mt-10 divide-y divide-slate-300 border-y border-slate-300">
                {WHY_CHOOSE.map((item, idx) => (
                  <div key={item.title} className="grid grid-cols-12 gap-3 py-4">
                    <span className="col-span-2 font-mono text-xs font-bold text-[#2563EB] sm:col-span-1">
                      0{idx + 1}
                    </span>
                    <h3 className="col-span-10 text-sm font-extrabold text-[#0B1020] sm:col-span-4">
                      {item.title}
                    </h3>
                    <p className="col-span-12 text-sm text-slate-600 sm:col-span-7">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col justify-between gap-10 lg:col-span-5 lg:border-l lg:border-slate-300 lg:pl-12">
              <dl className="divide-y divide-slate-300 border-y border-slate-300">
                {IMPACT_STATS.map((stat) => (
                  <div key={stat.label} className="flex items-baseline justify-between gap-4 py-6">
                    <dd className="text-4xl font-black tabular-nums tracking-tight text-[#0E265A] sm:text-5xl">
                      {stat.value}
                    </dd>
                    <dt className="max-w-[170px] text-right text-xs font-semibold uppercase tracking-wider text-slate-600">
                      {stat.label}
                    </dt>
                  </div>
                ))}
              </dl>

              <blockquote className="border-l-2 border-[#2563EB] pl-5">
                <p className="text-lg font-bold leading-snug text-[#0B1020]">
                  “{FOUNDER.commitment}”
                </p>
                <footer className="mt-3 font-mono text-[11px] uppercase tracking-wider text-slate-500">
                  {FOUNDER.name} · {FOUNDER.title}
                </footer>
              </blockquote>
            </div>
          </div>
        </section>

        {/* 4. FOUNDER & 12 CORE EXPERTISE AREAS */}
        <section id="founder" className="bg-[#0B1020] py-20 text-white lg:py-24">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <div className="overflow-hidden border border-white/15 bg-[#0E265A]">
                  <img
                    src={FOUNDER.image}
                    alt={`${FOUNDER.name}, Founder & Director`}
                    className="aspect-[3/4] w-full object-cover object-top"
                  />
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-white/15 pt-3">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#8099CF]">
                    {FOUNDER.title}
                  </span>
                  <span className="font-mono text-[11px] font-bold text-white">
                    21 YRS EXP
                  </span>
                </div>
              </div>

              <div className="lg:col-span-8">
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#8099CF]">
                  Leadership
                </p>
                <h2 className="mt-2 text-3xl font-black tracking-[-0.025em] text-white sm:text-5xl">
                  {FOUNDER.name}
                </h2>
                <p className="mt-2 text-sm font-semibold text-[#8099CF]">
                  {FOUNDER.experience} · Civil Engineering, Structural Steel & PEB
                </p>

                <div className="mt-6 max-w-2xl space-y-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                  {FOUNDER.paragraphs.map((para) => (
                    <p key={para}>{para}</p>
                  ))}
                </div>

                {/* 12 Core Expertise Areas — crisp ruled specification grid */}
                <div className="mt-12 border-t border-white/15 pt-8">
                  <div className="mb-5 flex items-baseline justify-between">
                    <h3 className="text-sm font-extrabold uppercase tracking-wider text-white">
                      Core Areas of Expertise
                    </h3>
                    <span className="font-mono text-[11px] text-[#8099CF]">01 — 12</span>
                  </div>
                  <ol className="grid grid-cols-1 border-t border-white/10 sm:grid-cols-2 lg:grid-cols-3">
                    {EXPERTISE_AREAS.map((area, idx) => (
                      <li
                        key={area}
                        className="flex items-baseline gap-3 border-b border-white/10 py-3 pr-4 text-sm text-slate-200"
                      >
                        <span className="font-mono text-[11px] font-bold text-[#8099CF]">
                          {String(idx + 1).padStart(2, '0')}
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

        {/* 5. ADMISSIONS OPEN */}
        <section id="admissions" className="bg-[#F5F7FA] py-20 text-[#0B1020] lg:py-24">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
              <div className="space-y-8 lg:col-span-5">
                <div>
                  <div className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#2563EB]">
                    <span className="inline-block h-2 w-2 bg-[#A2F226]" aria-hidden="true" />
                    Admissions Open · {BRAND.batchLabel}
                  </div>
                  <h2 className="mt-2 text-3xl font-black leading-tight tracking-[-0.025em] text-[#0B1020] sm:text-4xl">
                    Reserve a seat for the January 2027 batch.
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    Offline computer lab batches run in small groups in Chhapra so every student gets drawing review and direct feedback. Online access is open nationwide.
                  </p>
                </div>

                <div className="overflow-hidden border border-slate-300">
                  <img
                    src="/images/admissions-students.jpg"
                    alt="Engineering students outside the campus"
                    className="aspect-[16/9] w-full object-cover object-top"
                  />
                </div>

                <div className="border-t border-slate-300 pt-5">
                  <h3 className="font-mono text-[11px] font-bold uppercase tracking-widest text-slate-500">
                    Ways to Join
                  </h3>
                  <ul className="mt-3 space-y-2 text-sm text-slate-700">
                    {TRAINING_MODES.map((item) => (
                      <li key={item} className="flex items-baseline gap-2.5">
                        <span className="h-1 w-1 shrink-0 -translate-y-0.5 bg-[#2563EB]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex items-start gap-2.5 border-t border-slate-300 pt-5 text-xs font-semibold text-slate-700">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" />
                  <span>{BRAND.address}</span>
                </div>
              </div>

              <div className="lg:col-span-7 lg:pl-6">
                <AdmissionForm
                  selectedCourse={selectedCourseForForm}
                  onCourseChange={setSelectedCourseForForm}
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 6. FOOTER & CONTACT */}
      <footer id="contact" className="border-t border-white/10 bg-[#070B16] text-white">
        <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <div className="flex items-center gap-3">
                <img
                  src="/images/proskill-mark.png"
                  alt="Proskill mark"
                  className="h-9 w-auto object-contain"
                />
                <div className="border-l border-white/15 pl-3">
                  <p className="text-xl font-extrabold tracking-tight text-white">
                    {BRAND.name}
                  </p>
                  <p className="text-[11px] font-medium text-[#8099CF]">
                    {BRAND.legalName}
                  </p>
                </div>
              </div>
              <p className="mt-5 text-sm font-bold text-white">{BRAND.tagline}</p>
              <p className="mt-2 max-w-sm text-xs leading-relaxed text-slate-400">
                Practical training for Civil, Mechanical, and PEB engineering students. Led by {FOUNDER.name}.
              </p>
            </div>

            <div className="md:col-span-2">
              <h3 className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#8099CF]">
                Index
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
                <li><a href="#courses" className="hover:text-white">Courses</a></li>
                <li><a href="#about" className="hover:text-white">About</a></li>
                <li><a href="#founder" className="hover:text-white">Founder</a></li>
                <li><a href="#admissions" className="hover:text-white">Admissions</a></li>
              </ul>
            </div>

            <div className="md:col-span-5">
              <h3 className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#8099CF]">
                Contact
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
                {BRAND.phones.map((phone) => (
                  <li key={phone} className="flex items-center gap-2.5">
                    <Phone className="h-3.5 w-3.5 shrink-0 text-[#8099CF]" />
                    <a href={`tel:${phone.replace(/\s+/g, '')}`} className="hover:text-white">
                      {phone}
                    </a>
                  </li>
                ))}
                <li className="flex items-center gap-2.5">
                  <MessageCircle className="h-3.5 w-3.5 shrink-0 text-[#8099CF]" />
                  <a
                    href={`https://wa.me/${BRAND.whatsappNumber}`}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-white"
                  >
                    WhatsApp Admissions Desk
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="h-3.5 w-3.5 shrink-0 text-[#8099CF]" />
                  <a href={`mailto:${BRAND.email}`} className="hover:text-white">
                    {BRAND.email}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Globe className="h-3.5 w-3.5 shrink-0 text-[#8099CF]" />
                  <a
                    href={BRAND.websiteUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-white"
                  >
                    {BRAND.website}
                  </a>
                </li>
                <li className="flex items-start gap-2.5 pt-1 text-slate-400">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#8099CF]" />
                  <span>{BRAND.address}</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col justify-between gap-2 border-t border-white/10 pt-6 font-mono text-[11px] text-slate-500 sm:flex-row">
            <span>© {new Date().getFullYear()} {BRAND.name} · {BRAND.legalName}</span>
            <span>{BRAND.website}</span>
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
    <article className="group flex flex-col border-b border-slate-200 pb-8">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-900">
        <img
          src={course.image}
          alt={course.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>

      <div className="mt-4 flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-slate-500">
        <span>
          {course.index} · {course.category}
        </span>
        <span>{course.duration}</span>
      </div>

      <h3 className="mt-2 text-2xl font-extrabold tracking-tight text-[#0B1020]">
        {course.title}
      </h3>
      <p className="mt-1 text-xs font-semibold text-[#2563EB]">{course.shortSubtitle}</p>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">{course.description}</p>

      <div className="mt-5 flex items-center justify-between border-t border-slate-200 pt-4">
        <span className="text-xs font-medium text-slate-500">{course.mode}</span>
        <button
          type="button"
          onClick={() => onOpen(course)}
          className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0B1020] transition-colors hover:text-[#2563EB]"
        >
          View syllabus
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </article>
  )
}
