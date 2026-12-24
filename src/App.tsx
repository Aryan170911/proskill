import { useState, useMemo } from 'react'
import {
  ArrowRight,
  Award,
  Briefcase,
  Building2,
  Calculator,
  Calendar,
  CheckCircle2,
  Compass,
  Globe,
  GraduationCap,
  HardHat,
  Laptop,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  PlayCircle,
  ReceiptText,
  ShieldCheck,
  Sparkles,
  Users,
  Video,
  Warehouse,
} from 'lucide-react'
import { Navbar } from './components/Navbar'
import { CourseModal } from './components/CourseModal'
import { VideoPreviewModal } from './components/VideoPreviewModal'
import { AdmissionForm } from './components/AdmissionForm'
import {
  BRAND,
  COLOR_PALETTE,
  COURSES,
  EXPERTISE_AREAS,
  FOUNDER,
  IMPACT_STATS,
  LEARNING_PATHWAYS,
  TOPIC_TILES,
  WHY_CHOOSE,
  type CourseItem,
  type TopicTile,
} from './data/proskillData'

const FILTER_TABS = ['All Programs', 'Core Tracks', 'Design & Tools', 'Career Prep'] as const
type FilterTab = (typeof FILTER_TABS)[number]

function TopicIcon({ icon }: { icon: TopicTile['icon'] }) {
  const cls = 'h-6 w-6 text-[#2563EB]'
  switch (icon) {
    case 'building':
      return <Building2 className={cls} />
    case 'warehouse':
      return <Warehouse className={cls} />
    case 'cad':
      return <Compass className={cls} />
    case 'hardhat':
      return <HardHat className={cls} />
    case 'calculator':
      return <Calculator className={cls} />
    case 'receipt':
      return <ReceiptText className={cls} />
    case 'interview':
      return <Users className={cls} />
    case 'video':
      return <Video className={cls} />
  }
}

export default function App() {
  const [activeFilter, setActiveFilter] = useState<FilterTab>('All Programs')
  const [activeCourseModal, setActiveCourseModal] = useState<CourseItem | null>(null)
  const [videoModalOpen, setVideoModalOpen] = useState(false)
  const [selectedCourseForForm, setSelectedCourseForForm] = useState<string>(COURSES[0].title)

  const filteredCourses = useMemo(() => {
    if (activeFilter === 'All Programs') return COURSES
    return COURSES.filter((course) => course.category === activeFilter)
  }, [activeFilter])

  const openCourseById = (courseId: string) => {
    const match = COURSES.find((c) => c.id === courseId)
    if (match) setActiveCourseModal(match)
  }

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
        {/* 1. HERO SECTION */}
        <section id="home" className="relative overflow-hidden pt-20">
          <img
            src="/images/hero-engineering.jpg"
            alt="Civil engineers inspecting a steel and concrete construction project at dusk"
            className="absolute inset-0 h-full w-full object-cover object-[70%_center]"
          />
          <div className="hero-diagonal-glow absolute inset-0" />

          <div className="relative mx-auto max-w-7xl px-5 pb-20 pt-16 sm:pb-24 sm:pt-24 lg:px-8 lg:pb-28 lg:pt-28">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#8099CF]/30 bg-[#0E265A]/80 px-4 py-1.5 text-xs font-semibold text-white backdrop-blur-sm">
                <span className="h-2 w-2 rounded-full bg-[#A2F226] shadow-[0_0_8px_#A2F226]" />
                Admissions Open · {BRAND.batchLabel}
              </div>

              <h1 className="mt-6 text-4xl font-black leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
                {BRAND.heroHeadlineTop}
                <span className="mt-1 block bg-gradient-to-r from-[#2563EB] via-[#60A5FA] to-[#8099CF] bg-clip-text text-transparent">
                  {BRAND.heroHeadlineBottom}
                </span>
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg">
                Practical training, industry-relevant skills, and real-world project guidance for{' '}
                <strong className="font-semibold text-white">Civil & Mechanical Engineering</strong>{' '}
                students—mentored by{' '}
                <strong className="font-semibold text-white">{FOUNDER.name}</strong> (21+ years experience).
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#courses"
                  className="inline-flex items-center gap-2 rounded-full bg-[#2563EB] px-7 py-3.5 text-sm font-bold text-white shadow-xl shadow-[#2563EB]/35 transition hover:bg-[#1D4ED8] hover:shadow-[#2563EB]/50"
                >
                  Explore Courses
                  <ArrowRight className="h-4 w-4" />
                </a>
                <button
                  type="button"
                  onClick={() => setVideoModalOpen(true)}
                  className="inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-[#0B1020]/50 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:border-white/50 hover:bg-white/10"
                >
                  <PlayCircle className="h-5 w-5 text-[#A2F226]" />
                  Watch Academy Video
                </button>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-semibold tracking-wider text-[#8099CF] uppercase">
                <span>Learn • Practice • Grow</span>
                <span className="hidden h-1 w-1 rounded-full bg-[#2563EB] sm:inline-block" />
                <span className="inline-flex items-center gap-1.5 text-slate-300 normal-case tracking-normal">
                  <MapPin className="h-3.5 w-3.5 text-[#A2F226]" />
                  Chhapra, Bihar · Online & Offline Lab
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* 2. OVERVIEW GRID + FOUNDER SPOTLIGHT (matching mockup split band) */}
        <section className="relative z-10 border-b border-slate-200 bg-white text-[#0B1020]">
          <div className="mx-auto grid max-w-7xl grid-cols-1 lg:grid-cols-12">
            {/* Left: 8-Topic Icon Grid */}
            <div className="px-5 py-12 sm:px-8 lg:col-span-7 lg:py-16 lg:pr-10">
              <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
                <div>
                  <h2 className="text-2xl font-extrabold tracking-tight text-[#0B1020] sm:text-3xl">
                    Our Courses & Topics
                  </h2>
                  <p className="mt-1 text-sm font-medium text-[#2563EB]">
                    Industry-focused training for a successful engineering career
                  </p>
                </div>
                <a
                  href="#courses"
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#0E265A] transition hover:text-[#2563EB]"
                >
                  View all tracks
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
                {TOPIC_TILES.map((tile) => (
                  <button
                    key={tile.id}
                    type="button"
                    onClick={() => openCourseById(tile.linkedCourseId)}
                    className="group flex flex-col items-center rounded-2xl border border-slate-200/80 bg-[#F3F6FC] p-4 text-center transition hover:border-[#2563EB]/40 hover:bg-white hover:shadow-lg hover:shadow-[#0E265A]/10"
                  >
                    <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-white shadow-sm ring-1 ring-slate-200/70 transition group-hover:scale-105 group-hover:ring-[#2563EB]/30">
                      <TopicIcon icon={tile.icon} />
                    </div>
                    <span className="text-xs font-bold leading-snug text-[#0B1020]">
                      {tile.title}
                    </span>
                    <span className="mt-1 text-[10px] leading-tight text-slate-500">
                      {tile.subtitle}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Right: Founder Experience Card */}
            <div className="relative overflow-hidden bg-gradient-to-br from-[#0E265A] via-[#0B1020] to-[#070B16] px-6 pt-12 text-white sm:px-10 lg:col-span-5 lg:pt-14">
              <div className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full bg-[#2563EB]/25 blur-3xl" />
              <div className="relative flex h-full flex-col justify-between sm:flex-row sm:items-end lg:flex-row lg:items-end">
                <div className="z-10 pb-10 sm:max-w-[54%]">
                  <span className="inline-block rounded-full bg-[#A2F226]/15 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#A2F226]">
                    Mentorship Spotlight
                  </span>
                  <h3 className="mt-3 text-3xl font-black leading-tight text-white sm:text-4xl">
                    21+ Years
                    <span className="block text-xl font-bold text-[#8099CF]">
                      of Experience
                    </span>
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    Expert guidance from <strong className="text-white">{FOUNDER.name}</strong> in PEB, structural engineering & project execution.
                  </p>
                  <a
                    href="#founder"
                    className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-5 py-2.5 text-xs font-semibold text-white transition hover:border-[#2563EB] hover:bg-[#2563EB]"
                  >
                    Know More
                    <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                </div>

                <div className="relative mx-auto w-56 shrink-0 sm:mx-0 sm:-mr-6 sm:w-52 lg:w-56">
                  <div className="aspect-[3/4] overflow-hidden rounded-t-2xl border-x border-t border-white/15 bg-slate-800/40 shadow-2xl">
                    <img
                      src={FOUNDER.image}
                      alt={FOUNDER.name}
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. DETAILED COURSES SHOWCASE + WHY CHOOSE PROSKILL */}
        <section id="courses" className="relative overflow-hidden bg-[#F3F6FC] text-[#0B1020]">
          {/* Dark top header matching mockup */}
          <div className="brand-grid-bg bg-[#0B1020] pb-28 pt-16 text-white lg:pt-20">
            <div className="mx-auto max-w-7xl px-5 lg:px-8">
              <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-[#A2F226]">
                    Practical Curriculum
                  </span>
                  <h2 className="mt-2 text-3xl font-black tracking-tight text-white sm:text-4xl">
                    Our Courses
                  </h2>
                  <p className="mt-2 max-w-xl text-sm text-[#8099CF] sm:text-base">
                    Structured programs blending engineering fundamentals, design software labs, and live construction workflows.
                  </p>
                </div>

                {/* Filter Tabs */}
                <div className="flex flex-wrap gap-2">
                  {FILTER_TABS.map((tab) => (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setActiveFilter(tab)}
                      className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                        activeFilter === tab
                          ? 'bg-[#2563EB] text-white shadow-lg shadow-[#2563EB]/30'
                          : 'border border-white/15 bg-white/5 text-slate-200 hover:bg-white/10'
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Cards overlapping dark header */}
          <div className="mx-auto -mt-20 max-w-7xl px-5 pb-20 lg:px-8">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              {/* Course Cards */}
              <div className="space-y-4 lg:col-span-8">
                {filteredCourses.map((course) => (
                  <article
                    key={course.id}
                    className="card-lift grid grid-cols-1 overflow-hidden rounded-2xl border border-slate-200 bg-white sm:grid-cols-12"
                  >
                    <div className="relative h-48 overflow-hidden sm:col-span-5 sm:h-auto">
                      <img
                        src={course.image}
                        alt={course.title}
                        className="h-full w-full object-cover"
                      />
                      <span className="absolute left-3 top-3 rounded-full bg-[#0B1020]/85 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-sm">
                        {course.duration}
                      </span>
                    </div>

                    <div className="flex flex-col justify-between p-5 sm:col-span-7 sm:p-6">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-[11px] font-bold uppercase tracking-wider text-[#2563EB]">
                            {course.category}
                          </span>
                          <span className="text-slate-300">•</span>
                          <span className="text-[11px] font-medium text-slate-500">
                            {course.mode}
                          </span>
                        </div>
                        <h3 className="mt-1.5 text-xl font-extrabold text-[#0B1020]">
                          {course.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-slate-600">
                          {course.description}
                        </p>
                      </div>

                      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                        <div className="flex flex-wrap gap-1.5">
                          {course.tools.slice(0, 3).map((tool) => (
                            <span
                              key={tool}
                              className="rounded-md bg-[#F3F6FC] px-2.5 py-1 text-[11px] font-semibold text-[#0E265A]"
                            >
                              {tool}
                            </span>
                          ))}
                        </div>
                        <button
                          type="button"
                          onClick={() => setActiveCourseModal(course)}
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2563EB] transition hover:text-[#0E265A]"
                        >
                          Know More
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>

              {/* Sticky Right Sidebar: Why Choose Proskill */}
              <aside className="lg:col-span-4">
                <div className="sticky top-24 overflow-hidden rounded-2xl bg-[#0E265A] text-white shadow-2xl">
                  <div className="relative h-44 overflow-hidden">
                    <img
                      src="/images/course-civil.jpg"
                      alt="Structural construction project"
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0E265A] via-[#0E265A]/45 to-transparent" />
                    <div className="absolute bottom-4 left-6 right-6">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-[#A2F226]">
                        Why Choose Us?
                      </span>
                      <h3 className="text-2xl font-black text-white">Why Proskill?</h3>
                    </div>
                  </div>

                  <div className="space-y-4 p-6">
                    <ul className="space-y-3">
                      {WHY_CHOOSE.map((reason) => (
                        <li
                          key={reason}
                          className="flex items-start gap-3 text-sm font-medium text-slate-100"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#A2F226]" />
                          <span>{reason}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="rounded-xl border border-white/10 bg-[#0B1020]/60 p-4">
                      <p className="text-xs italic leading-relaxed text-[#8099CF]">
                        “{FOUNDER.commitment}”
                      </p>
                      <p className="mt-2 text-[11px] font-bold text-white">
                        — {FOUNDER.name}
                      </p>
                    </div>

                    <a
                      href="#admissions"
                      className="flex w-full items-center justify-center gap-2 rounded-full bg-[#2563EB] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#1D4ED8]"
                    >
                      Enroll Now
                      <ArrowRight className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* 4. ABOUT PROSKILL — MISSION, VISION & STATS */}
        <section id="about" className="bg-white text-[#0B1020]">
          <div className="brand-grid-bg relative overflow-hidden bg-[#0B1020] py-16 text-white lg:py-20">
            <div className="mx-auto max-w-7xl px-5 lg:px-8">
              <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <span className="text-xs font-bold uppercase tracking-widest text-[#A2F226]">
                    About {BRAND.name}
                  </span>
                  <h2 className="mt-2 text-3xl font-black tracking-tight text-white sm:text-4xl">
                    Bridging the gap between academic education and industry needs.
                  </h2>
                  <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
                    {BRAND.legalName} ({BRAND.name}) exists to transform Civil & Mechanical Engineering students into confident, site-ready professionals through practical drawings, fabrication exposure, and real execution insights.
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-4 lg:col-span-5">
                  {IMPACT_STATS.map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-2xl border border-white/10 bg-[#0E265A]/70 p-5 backdrop-blur-sm"
                    >
                      <p className="text-3xl font-black tabular-nums text-white sm:text-4xl">
                        {stat.value}
                      </p>
                      <p className="mt-1 text-xs font-medium text-[#8099CF]">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-20">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 bg-[#F3F6FC] p-7 sm:p-9">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#2563EB] text-white">
                  <GraduationCap className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-2xl font-extrabold text-[#0B1020]">Our Mission</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-700 sm:text-base">
                  {FOUNDER.mission}
                </p>
                <a
                  href="#admissions"
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#0E265A] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#2563EB]"
                >
                  Start Learning
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-lg shadow-[#0E265A]/5 sm:p-9">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#0E265A] text-[#A2F226]">
                  <Sparkles className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-2xl font-extrabold text-[#0B1020]">Our Vision</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-700 sm:text-base">
                  {FOUNDER.vision}
                </p>
                <div className="mt-6 border-l-4 border-[#2563EB] pl-4 text-sm font-semibold italic text-[#0E265A]">
                  “{FOUNDER.commitment}”
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. FOUNDER & DIRECTOR PROFILE */}
        <section id="founder" className="brand-grid-bg relative overflow-hidden bg-[#0B1020] py-20 text-white lg:py-24">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#8099CF]/30 bg-[#0E265A]/70 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#A2F226]">
                  <Award className="h-3.5 w-3.5" />
                  {FOUNDER.title}
                </span>
                <h2 className="mt-4 text-3xl font-black tracking-tight text-white sm:text-5xl">
                  {FOUNDER.name}
                </h2>
                <p className="mt-2 text-lg font-bold text-[#8099CF]">
                  {FOUNDER.experience}
                </p>
                <div className="mt-6 space-y-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                  {FOUNDER.paragraphs.map((para) => (
                    <p key={para}>{para}</p>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="relative mx-auto max-w-sm overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-b from-[#0E265A] to-[#070B16] shadow-2xl">
                  <img
                    src={FOUNDER.image}
                    alt={`${FOUNDER.name} — Founder & Director`}
                    className="aspect-[3/4] w-full object-cover object-top"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B1020] via-[#0B1020]/80 to-transparent p-6">
                    <p className="text-lg font-extrabold text-white">{FOUNDER.name}</p>
                    <p className="text-xs font-semibold text-[#A2F226]">{FOUNDER.academy}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* 12 Core Areas of Expertise */}
            <div className="mt-16 rounded-3xl border border-white/10 bg-[#0E265A]/45 p-6 backdrop-blur-sm sm:p-10">
              <div className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
                <div>
                  <h3 className="text-2xl font-extrabold text-white">Core Areas of Expertise</h3>
                  <p className="mt-1 text-sm text-[#8099CF]">
                    End-to-end civil, structural, PEB, and industrial project lifecycle command.
                  </p>
                </div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#A2F226]">
                  12 Specialized Domains
                </span>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {EXPERTISE_AREAS.map((area) => (
                  <div
                    key={area.title}
                    className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#0B1020]/70 px-4 py-3.5 transition hover:border-[#2563EB]/60"
                  >
                    <ShieldCheck className="h-5 w-5 shrink-0 text-[#2563EB]" />
                    <div>
                      <p className="text-sm font-semibold text-white">{area.title}</p>
                      <p className="text-[10px] font-medium uppercase tracking-wider text-[#8099CF]">
                        {area.category}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 6. TRAINING & LEARNING PATHWAYS (from plan.md offerings) */}
        <section className="bg-white py-16 text-[#0B1020] lg:py-20">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <span className="text-xs font-bold uppercase tracking-widest text-[#2563EB]">
                Programs & Offerings
              </span>
              <h2 className="mt-2 text-3xl font-black tracking-tight text-[#0B1020] sm:text-4xl">
                How You Can Learn With Proskill
              </h2>
              <p className="mt-2 text-sm text-slate-600 sm:text-base">
                Flexible pathways designed for students, fresh graduates, working engineers, and academic partners.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {LEARNING_PATHWAYS.map((pathway, idx) => {
                const Icon = [Laptop, Briefcase, GraduationCap, Globe][idx]
                return (
                  <div
                    key={pathway.title}
                    className="card-lift rounded-2xl border border-slate-200 bg-[#F3F6FC] p-6"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0E265A] text-[#A2F226]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 text-lg font-extrabold text-[#0B1020]">
                      {pathway.title}
                    </h3>
                    <p className="text-xs font-semibold text-[#2563EB]">{pathway.subtitle}</p>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                      {pathway.description}
                    </p>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* 7. ADMISSIONS OPEN + FORM */}
        <section id="admissions" className="bg-[#F3F6FC] text-[#0B1020]">
          {/* Banner with generated campus students photo */}
          <div className="relative overflow-hidden bg-[#0B1020] text-white">
            <img
              src="/images/admissions-students.jpg"
              alt="Smiling engineering students ready to begin training at Proskill"
              className="absolute inset-0 h-full w-full object-cover object-[75%_30%]"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0B1020] via-[#0B1020]/88 to-[#0B1020]/30" />

            <div className="relative mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-20">
              <div className="max-w-xl">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#A2F226] px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#0B1020]">
                  <Calendar className="h-3.5 w-3.5" />
                  Admission Open from 15th January 2027
                </span>
                <h2 className="mt-4 text-3xl font-black leading-tight text-white sm:text-5xl">
                  Admissions Open
                  <span className="block text-2xl font-bold text-[#8099CF] sm:text-3xl">
                    for January 2027 Batch
                  </span>
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-slate-200 sm:text-base">
                  Kickstart your career in Civil, Mechanical & PEB Engineering with industry-focused training, computer lab sessions, and mentorship from Brajesh Prasad.
                </p>
                <div className="mt-5 flex items-start gap-2 text-xs font-semibold text-slate-200">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#A2F226]" />
                  <span>{BRAND.address}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Highlight strip + Form */}
          <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8 lg:py-20">
            <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
              <div className="space-y-6 lg:col-span-5">
                <div>
                  <h3 className="text-2xl font-black text-[#0B1020]">
                    Courses for a Better Career
                  </h3>
                  <p className="mt-2 text-sm text-slate-600">
                    Limited offline lab seats per batch to ensure individual drafting, estimation, and site-reading mentorship.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
                  {[
                    { title: 'Expert Faculty', desc: 'Led by Brajesh Prasad (21+ yrs industry leadership).' },
                    { title: 'Hands-on Lab Training', desc: 'Modern computer lab with AutoCAD & Tekla basics.' },
                    { title: '100% Career Support', desc: 'Resume crafting, mock interviews & placement guidance.' },
                  ].map((item) => (
                    <div
                      key={item.title}
                      className="flex items-start gap-3.5 rounded-xl border border-slate-200 bg-white p-4"
                    >
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#2563EB]/10 text-[#2563EB]">
                        <CheckCircle2 className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-[#0B1020]">{item.title}</p>
                        <p className="text-xs text-slate-600">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Golden-angle brand palette swatch strip (from plan.md) */}
                <div className="rounded-2xl border border-slate-200 bg-white p-5">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    Proskill Identity Palette · Golden-Angle Formula
                  </p>
                  <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-2">
                    {COLOR_PALETTE.map((token) => (
                      <div
                        key={token.role}
                        className="flex items-center gap-2.5 rounded-lg border border-slate-100 bg-[#F3F6FC] p-2"
                      >
                        <span
                          className="h-7 w-7 shrink-0 rounded-md ring-1 ring-black/10"
                          style={{ backgroundColor: token.hex }}
                        />
                        <div className="min-w-0 leading-tight">
                          <p className="truncate text-[11px] font-bold text-[#0B1020]">
                            {token.role}
                          </p>
                          <p className="font-mono text-[10px] text-slate-500">{token.hex}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                <AdmissionForm
                  selectedCourse={selectedCourseForForm}
                  onCourseChange={setSelectedCourseForForm}
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 8. FOOTER & CONTACT */}
      <footer id="contact" className="border-t border-white/10 bg-[#070B16] text-white">
        <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
            {/* Brand */}
            <div className="lg:col-span-4">
              <div className="flex items-center gap-3">
                <img
                  src="/images/proskill-mark.png"
                  alt="Proskill mark"
                  className="h-11 w-auto object-contain"
                />
                <div>
                  <p className="text-2xl font-extrabold tracking-tight text-white">
                    {BRAND.name}
                  </p>
                  <p className="text-[11px] font-medium text-[#8099CF]">
                    {BRAND.subtitle}
                  </p>
                </div>
              </div>
              <p className="mt-5 text-lg font-extrabold italic text-white">
                {BRAND.tagline}
              </p>
              <p className="mt-1 text-sm text-[#8099CF]">
                {BRAND.heroHeadlineTop} {BRAND.heroHeadlineBottom}
              </p>
              <p className="mt-4 text-xs leading-relaxed text-slate-400">
                Also known as {BRAND.legalName}. Practical Civil, Mechanical & PEB engineering training in Chhapra, Bihar & online across India.
              </p>
            </div>

            {/* Quick Links */}
            <div className="lg:col-span-2">
              <h3 className="text-xs font-bold uppercase tracking-widest text-[#8099CF]">
                Quick Links
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
                {[
                  ['Home', '#home'],
                  ['Courses', '#courses'],
                  ['About', '#about'],
                  ['Founder', '#founder'],
                  ['Admissions', '#admissions'],
                ].map(([label, href]) => (
                  <li key={href}>
                    <a href={href} className="transition hover:text-white">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Us */}
            <div className="lg:col-span-4">
              <h3 className="text-xs font-bold uppercase tracking-widest text-[#8099CF]">
                Contact Us
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-slate-300">
                {BRAND.phones.map((phone) => (
                  <li key={phone} className="flex items-center gap-2.5">
                    <Phone className="h-4 w-4 shrink-0 text-[#2563EB]" />
                    <a
                      href={`tel:${phone.replace(/\s+/g, '')}`}
                      className="transition hover:text-white"
                    >
                      {phone}
                    </a>
                  </li>
                ))}
                <li className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 shrink-0 text-[#2563EB]" />
                  <a
                    href={`mailto:${BRAND.email}`}
                    className="transition hover:text-white"
                  >
                    {BRAND.email}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Globe className="h-4 w-4 shrink-0 text-[#2563EB]" />
                  <a
                    href={BRAND.websiteUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="transition hover:text-white"
                  >
                    {BRAND.website}
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#A2F226]" />
                  <span>{BRAND.address}</span>
                </li>
              </ul>
            </div>

            {/* Connect */}
            <div className="lg:col-span-2">
              <h3 className="text-xs font-bold uppercase tracking-widest text-[#8099CF]">
                Connect
              </h3>
              <div className="mt-4 flex flex-wrap gap-2.5">
                <a
                  href={`https://wa.me/${BRAND.whatsappNumber}`}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="WhatsApp"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-slate-200 transition hover:border-[#2563EB] hover:bg-[#2563EB] hover:text-white"
                >
                  <MessageCircle className="h-4 w-4" />
                </a>
                <a
                  href="#admissions"
                  aria-label="YouTube"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-slate-200 transition hover:border-[#2563EB] hover:bg-[#2563EB] hover:text-white"
                >
                  <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.2 31.2 0 0 0 0 12a31.2 31.2 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.2 31.2 0 0 0 24 12a31.2 31.2 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" />
                  </svg>
                </a>
                <a
                  href="#admissions"
                  aria-label="Instagram"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-slate-200 transition hover:border-[#2563EB] hover:bg-[#2563EB] hover:text-white"
                >
                  <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 2.2c3.2 0 3.6 0 4.9.1 1.2.1 1.8.2 2.2.4.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.2.4.3 1 .4 2.2.1 1.3.1 1.7.1 4.9s0 3.6-.1 4.9c-.1 1.2-.2 1.8-.4 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.2-1 .3-2.2.4-1.3.1-1.7.1-4.9.1s-3.6 0-4.9-.1c-1.2-.1-1.8-.2-2.2-.4-.6-.2-1-.5-1.4-.9-.4-.4-.7-.8-.9-1.4-.2-.4-.3-1-.4-2.2C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.9c.1-1.2.2-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.2 1-.3 2.2-.4C8.4 2.2 8.8 2.2 12 2.2Zm0 1.8c-3.1 0-3.5 0-4.7.1-.9 0-1.4.2-1.7.3-.4.2-.7.4-1 .7-.3.3-.5.6-.7 1-.1.3-.3.8-.3 1.7-.1 1.2-.1 1.6-.1 4.7s0 3.5.1 4.7c0 .9.2 1.4.3 1.7.2.4.4.7.7 1 .3.3.6.5 1 .7.3.1.8.3 1.7.3 1.2.1 1.6.1 4.7.1s3.5 0 4.7-.1c.9 0 1.4-.2 1.7-.3.4-.2.7-.4 1-.7.3-.3.5-.6.7-1 .1-.3.3-.8.3-1.7.1-1.2.1-1.6.1-4.7s0-3.5-.1-4.7c0-.9-.2-1.4-.3-1.7-.2-.4-.4-.7-.7-1-.3-.3-.6-.5-1-.7-.3-.1-.8-.3-1.7-.3-1.2-.1-1.6-.1-4.7-.1Zm0 3.1a4.9 4.9 0 1 1 0 9.8 4.9 4.9 0 0 1 0-9.8Zm0 1.8a3.1 3.1 0 1 0 0 6.2 3.1 3.1 0 0 0 0-6.2Zm6.2-3.2a1.1 1.1 0 1 1-2.2 0 1.1 1.1 0 0 1 2.2 0Z" />
                  </svg>
                </a>
                <a
                  href="#admissions"
                  aria-label="LinkedIn"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-slate-200 transition hover:border-[#2563EB] hover:bg-[#2563EB] hover:text-white"
                >
                  <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M20.4 20.5h-3.6v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.7H9.3V9h3.4v1.6h.1c.5-.9 1.6-1.9 3.4-1.9 3.6 0 4.3 2.4 4.3 5.5v6.3ZM5.3 7.4a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2ZM7.1 20.5H3.5V9h3.6v11.5ZM22.2 0H1.8C.8 0 0 .8 0 1.7v20.6c0 .9.8 1.7 1.8 1.7h20.4c1 0 1.8-.8 1.8-1.7V1.7C24 .8 23.2 0 22.2 0Z" />
                  </svg>
                </a>
              </div>
              <p className="mt-4 text-xs text-slate-500">
                Quick response on WhatsApp for batch timings & fee structure.
              </p>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row">
            <p>© {new Date().getFullYear()} {BRAND.name} · {BRAND.legalName}. All rights reserved.</p>
            <p>Founder & Director: {FOUNDER.name} · {BRAND.website}</p>
          </div>
        </div>
      </footer>

      {/* Interactive Modals */}
      <CourseModal
        course={activeCourseModal}
        onClose={() => setActiveCourseModal(null)}
        onApply={handleApplyForCourse}
      />
      <VideoPreviewModal open={videoModalOpen} onClose={() => setVideoModalOpen(false)} />
    </div>
  )
}
