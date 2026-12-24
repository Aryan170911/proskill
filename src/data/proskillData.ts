export interface CourseItem {
  id: string
  index: string
  title: string
  shortSubtitle: string
  category: 'Core Tracks' | 'Design & Tools' | 'Career Prep'
  description: string
  image: string
  duration: string
  mode: string
  level: string
  highlights: string[]
  tools: string[]
  featured?: boolean
}

export const BRAND = {
  name: 'Proskill',
  subtitle: 'Engineering Upskilling Academy',
  legalName: 'Skill Pro Engineering Academy',
  tagline: 'Learn. Practice. Grow.',
  batchDate: '15 Jan 2027',
  batchLabel: 'January 15, 2027',
  address: 'Chandmari Road, infront of CPS School, Chhapra, Saran (Bihar)',
  phones: ['+91 88618 73723', '+91 79707 23245'],
  whatsappNumber: '918861873723',
  email: 'info@proskill.site',
  website: 'proskill.site',
  websiteUrl: 'https://proskill.site',
} as const

export const COURSES: CourseItem[] = [
  {
    id: 'civil-engineering',
    index: '01',
    title: 'Civil Engineering',
    shortSubtitle: 'Design, Drafting & Construction Technology',
    category: 'Core Tracks',
    description:
      'Structural drawing reading, RCC and steel construction technology, concrete quality checks, and complete building execution from layout to handover.',
    image: '/images/course-civil.jpg',
    duration: '16 Weeks',
    mode: 'Offline Lab + Online',
    level: 'Diploma / B.Tech',
    featured: true,
    highlights: [
      'Project lifecycle from site layout to final handover',
      'Reading foundation, column, beam, and slab structural drawings',
      'Concrete technology, shuttering, curing, and QA/QC checks',
      'Bar Bending Schedule (BBS) and site documentation',
    ],
    tools: ['AutoCAD', 'MS Excel', 'BOQ Formats', 'IS Codes'],
  },
  {
    id: 'peb-technology',
    index: '02',
    title: 'PEB & Structural Engineering',
    shortSubtitle: 'Design, Detailing & Steel Execution',
    category: 'Core Tracks',
    description:
      'Pre-Engineered Building framing systems, primary and secondary steel members, shop drawing detailing, fabrication coordination, and site erection sequencing.',
    image: '/images/course-peb.jpg',
    duration: '12 Weeks',
    mode: 'Offline Lab + Online',
    level: 'Intermediate / Job-Ready',
    featured: true,
    highlights: [
      'Tapered rafters, built-up columns, purlins, girts, and bracing',
      'Fabrication vs. site erection workflows and anchor bolt layouts',
      'Connection detailing, GA drawings, and bill of materials',
      'Case studies drawn from 21 years of industrial PEB projects',
    ],
    tools: ['Tekla Basics', 'AutoCAD Steel', 'GA & Shop Drawings'],
  },
  {
    id: 'autocad-tekla',
    index: '03',
    title: 'AutoCAD & Tekla Basics',
    shortSubtitle: '2D Drafting & 3D Structural Detailing',
    category: 'Design & Tools',
    description:
      'Lab-based instruction on production drafting standards, structural steel GA drawings, and introductory 3D part modeling and numbering in Tekla Structures.',
    image: '/images/course-autocad.jpg',
    duration: '8 Weeks',
    mode: 'Computer Lab',
    level: 'Beginner – Intermediate',
    featured: true,
    highlights: [
      'Architectural plans, sections, elevations, and layer discipline',
      'Structural steel GA drawings and dimensioning conventions',
      'Introductory 3D steel modeling and part marks in Tekla',
      'Sheet sets, plotting standards, and drawing issue packages',
    ],
    tools: ['AutoCAD 2D', 'Tekla Structures', 'Plot Layouts'],
  },
  {
    id: 'site-engineer',
    index: '04',
    title: 'Site Engineer Training',
    shortSubtitle: 'Execution, QA/QC, Safety & Site Videos',
    category: 'Core Tracks',
    description:
      'Day-to-day field supervision: layout checks, daily progress reporting, contractor coordination, quality and safety audits, backed by real construction site video walkthroughs.',
    image: '/images/course-site.jpg',
    duration: '10 Weeks',
    mode: 'Classroom + Site Videos',
    level: 'Freshers & Supervisors',
    featured: true,
    highlights: [
      'Daily Progress Reports (DPR) and subcontractor coordination',
      'QA/QC inspection checklists for RCC and steel works',
      'Site safety compliance, PPE discipline, and hazard checks',
      'Annotated video walkthroughs from active industrial sites',
    ],
    tools: ['DPR Formats', 'QA/QC Sheets', 'Safety Logs'],
  },
  {
    id: 'mechanical-engineering',
    index: '05',
    title: 'Mechanical Engineering',
    shortSubtitle: 'Design & Manufacturing Concepts',
    category: 'Core Tracks',
    description:
      'Industrial drawing interpretation, steel fabrication practices, welding symbols, equipment coordination with civil teams, and plant maintenance fundamentals.',
    image: '/images/course-peb.jpg',
    duration: '12 Weeks',
    mode: 'Offline Lab + Online',
    level: 'Diploma / B.Tech Mechanical',
    highlights: [
      'Engineering drawing interpretation and GD&T fundamentals',
      'Industrial fabrication, welding symbols, and inspection',
      'Equipment layout coordination with civil and structural teams',
      'Plant safety, maintenance, and shop-floor execution basics',
    ],
    tools: ['AutoCAD', 'Fabrication Specs', 'Inspection Sheets'],
  },
  {
    id: 'quantity-estimation',
    index: '06',
    title: 'Quantity Surveying, Estimation & Billing',
    shortSubtitle: 'BOQ, Costing, Budgeting & RA Bills',
    category: 'Design & Tools',
    description:
      'Converting structural and architectural drawings into accurate material quantities, rate analyses, tender budgets, Measurement Books (MB), and contractor RA bills.',
    image: '/images/course-civil.jpg',
    duration: '6 Weeks',
    mode: 'Online + Live Practice',
    level: 'Job-Focused Track',
    highlights: [
      'Take-offs for earthwork, RCC, masonry, and structural steel',
      'Rate analysis, costing sheets, and budget variance tracking',
      'Measurement Books (MB) and Running Account (RA) billing',
      'Working Excel BOQ templates you keep for the job',
    ],
    tools: ['MS Excel', 'BOQ & MB Sheets', 'BBS Templates'],
  },
  {
    id: 'career-readiness',
    index: '07',
    title: 'Interview Preparation',
    shortSubtitle: 'Technical Rounds & Mock Panels',
    category: 'Career Prep',
    description:
      'Site-tested technical Q&A for Civil, Mechanical, PEB, and Site Engineering roles, paired with resume tightening and 1-on-1 mock technical interviews.',
    image: '/images/course-autocad.jpg',
    duration: '4 Weeks',
    mode: 'Online Live',
    level: 'Final Year & Job Seekers',
    highlights: [
      'Practical interview questions drawn from real project execution',
      'Clear, project-focused engineering resume review',
      '1-on-1 mock technical and HR interview rounds',
      'Role guidance across EPC sites, PEB plants, and design offices',
    ],
    tools: ['Mock Interviews', 'Resume Review', 'Career Guidance'],
  },
]

export const WHY_CHOOSE = [
  {
    title: 'Industry-oriented syllabus',
    detail: 'Built around actual drawings, BOQs, and site workflows rather than exam theory.',
  },
  {
    title: 'Experienced trainers',
    detail: 'Led directly by Brajesh Prasad with 21 years across civil, steel, and PEB projects.',
  },
  {
    title: 'Hands-on computer lab',
    detail: 'Small offline batches in Chhapra for AutoCAD, Tekla basics, and Excel estimation.',
  },
  {
    title: 'Project-based learning',
    detail: 'Work through complete industrial warehouse and building documentation.',
  },
  {
    title: 'Practical site video library',
    detail: 'See steel erection, concreting, and inspection routines before stepping on site.',
  },
  {
    title: 'Placement & interview support',
    detail: 'Structured mock panels, resume review, and direct career mentoring.',
  },
]

export const IMPACT_STATS = [
  { value: '21+', label: 'Years in Civil & PEB Industry' },
  { value: '1000+', label: 'Students Guided & Trained' },
  { value: '90%+', label: 'Placement Support Record' },
]

export const FOUNDER = {
  name: 'Brajesh Prasad',
  title: 'Founder & Director',
  academy: 'Proskill · Skill Pro Engineering Academy',
  experience: '21 Years of Professional Experience',
  image: '/images/brajesh-prasad.jpg',
  paragraphs: [
    'Brajesh Prasad is a Civil Engineering and Project Management professional with over 21 years of industry experience across project planning, coordination, and execution.',
    'His work covers construction and infrastructure projects with specialized depth in Pre-Engineered Buildings (PEB), structural engineering, steel fabrication, and industrial project development.',
    'Across two decades, he has handled the complete project lifecycle—from conceptual planning, design and detailing, estimation, budgeting, and procurement through site execution, quality control, safety compliance, and final handover.',
  ],
  vision:
    'Engineering education should move past textbooks. Students deserve practical drawings, fabrication exposure, and real site context so they walk into their first role prepared.',
  mission:
    'To develop technically competent, confident, and site-ready Civil and Mechanical Engineering professionals.',
  commitment:
    'Education builds knowledge, practical training builds confidence, and industry exposure builds successful careers.',
}

export const EXPERTISE_AREAS: string[] = [
  'Project Management & Administration',
  'Project Planning & Scheduling',
  'Civil Construction & Infrastructure',
  'Pre-Engineered Building (PEB) Systems',
  'Structural Engineering & Steel Fabrication',
  'Engineering Design & Detailing',
  'Estimation, Costing & Budgeting',
  'Site Execution & Project Monitoring',
  'Quality Assurance & Quality Control',
  'Manpower & Resource Management',
  'Contract Management & Client Coordination',
  'Project Safety & Compliance',
]

export const TRAINING_MODES = [
  'Online Courses — recorded modules & site video walkthroughs',
  'Paid Practical Training — AutoCAD, Tekla, BOQ & PEB sprints',
  'Student Admissions — offline lab batch in Chhapra (15 Jan 2027)',
  'Institutional Workshops & Educational Brand Promotion',
]

export const QUALIFICATION_OPTIONS = [
  'Diploma in Civil Engineering',
  'B.Tech / B.E. in Civil Engineering',
  'Diploma in Mechanical Engineering',
  'B.Tech / B.E. in Mechanical Engineering',
  'Working Site Engineer / Fresher',
  'Other Technical Background',
]
