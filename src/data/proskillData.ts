export interface CourseItem {
  id: string
  number: string
  title: string
  shortSubtitle: string
  category: 'Core tracks' | 'Design and tools' | 'Career prep'
  description: string
  image?: string
  duration: string
  mode: string
  level: string
  highlights: string[]
  tools: string[]
  featured?: boolean
}

export const BRAND = {
  name: 'Proskill',
  subtitle: 'Engineering upskilling academy',
  legalName: 'Skill Pro Engineering Academy',
  tagline: 'Learn. Practice. Grow.',
  batchDate: '15 Jan 2027',
  batchLabel: '15 January 2027',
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
    number: '1',
    title: 'Civil Engineering',
    shortSubtitle: 'Design, drafting and construction technology',
    category: 'Core tracks',
    description:
      'Structural drawing reading, RCC and steel construction technology, concrete quality checks, and building execution from layout to handover.',
    image: '/images/course-civil.jpg',
    duration: '16 weeks',
    mode: 'Offline lab and online',
    level: 'Diploma and B.Tech',
    featured: true,
    highlights: [
      'Project lifecycle from site layout to final handover',
      'Reading foundation, column, beam, and slab structural drawings',
      'Concrete technology, shuttering, curing, and QA/QC checks',
      'Bar Bending Schedule (BBS) and site documentation',
    ],
    tools: ['AutoCAD', 'MS Excel', 'BOQ formats', 'IS codes'],
  },
  {
    id: 'peb-technology',
    number: '2',
    title: 'PEB & Structural Engineering',
    shortSubtitle: 'Design, detailing and steel execution',
    category: 'Core tracks',
    description:
      'Pre-Engineered Building framing systems, primary and secondary steel members, shop drawing detailing, fabrication coordination, and site erection.',
    image: '/images/course-peb.jpg',
    duration: '12 weeks',
    mode: 'Offline lab and online',
    level: 'Intermediate',
    featured: true,
    highlights: [
      'Tapered rafters, built-up columns, purlins, girts, and bracing',
      'Fabrication and site erection workflows with anchor bolt layouts',
      'Connection detailing, GA drawings, and bill of materials',
      'Industrial PEB case studies drawn from 21 years of field work',
    ],
    tools: ['Tekla basics', 'AutoCAD steel', 'GA and shop drawings'],
  },
  {
    id: 'autocad-tekla',
    number: '3',
    title: 'AutoCAD & Tekla Basics',
    shortSubtitle: '2D drafting and 3D structural detailing',
    category: 'Design and tools',
    description:
      'Lab-based instruction on production drafting standards, structural steel GA drawings, and introductory 3D part modeling and numbering in Tekla.',
    image: '/images/course-autocad.jpg',
    duration: '8 weeks',
    mode: 'Computer lab',
    level: 'Beginner to intermediate',
    featured: true,
    highlights: [
      'Architectural plans, sections, elevations, and layer standards',
      'Structural steel GA drawings and dimensioning conventions',
      'Introductory 3D steel modeling and part marks in Tekla',
      'Sheet sets, plotting standards, and drawing issue packages',
    ],
    tools: ['AutoCAD 2D', 'Tekla Structures', 'Plot layouts'],
  },
  {
    id: 'site-engineer',
    number: '4',
    title: 'Site Engineer Training',
    shortSubtitle: 'Execution, QA/QC, safety and site videos',
    category: 'Core tracks',
    description:
      'Field supervision fundamentals: layout checks, daily progress reporting, contractor coordination, quality and safety audits, and site video walkthroughs.',
    image: '/images/course-site.jpg',
    duration: '10 weeks',
    mode: 'Classroom and site videos',
    level: 'Freshers and supervisors',
    featured: true,
    highlights: [
      'Daily Progress Reports (DPR) and subcontractor coordination',
      'QA/QC inspection checklists for RCC and steel works',
      'Site safety compliance, PPE discipline, and hazard checks',
      'Annotated video walkthroughs from active industrial sites',
    ],
    tools: ['DPR formats', 'QA/QC sheets', 'Safety logs'],
  },
  {
    id: 'mechanical-engineering',
    number: '5',
    title: 'Mechanical Engineering',
    shortSubtitle: 'Design and manufacturing concepts',
    category: 'Core tracks',
    description:
      'Industrial drawing interpretation, steel fabrication practices, welding symbols, equipment coordination with civil teams, and plant maintenance basics.',
    duration: '12 weeks',
    mode: 'Offline lab and online',
    level: 'Diploma and B.Tech Mechanical',
    highlights: [
      'Engineering drawing interpretation and GD&T fundamentals',
      'Industrial fabrication, welding symbols, and inspection',
      'Equipment layout coordination with civil and structural teams',
      'Plant safety, maintenance, and shop-floor execution basics',
    ],
    tools: ['AutoCAD', 'Fabrication specs', 'Inspection sheets'],
  },
  {
    id: 'quantity-estimation',
    number: '6',
    title: 'Quantity Surveying, Estimation & Billing',
    shortSubtitle: 'BOQ, costing, budgeting and RA bills',
    category: 'Design and tools',
    description:
      'Converting drawings into material quantities, rate analyses, tender budgets, Measurement Books (MB), and contractor Running Account (RA) bills.',
    duration: '6 weeks',
    mode: 'Online and live practice',
    level: 'Job-focused track',
    highlights: [
      'Take-offs for earthwork, RCC, masonry, and structural steel',
      'Rate analysis, costing sheets, and budget variance tracking',
      'Measurement Books (MB) and Running Account (RA) billing',
      'Working Excel BOQ templates kept after the batch',
    ],
    tools: ['MS Excel', 'BOQ and MB sheets', 'BBS templates'],
  },
  {
    id: 'career-readiness',
    number: '7',
    title: 'Interview Preparation',
    shortSubtitle: 'Technical rounds and mock panels',
    category: 'Career prep',
    description:
      'Site-tested technical Q&A for Civil, Mechanical, PEB, and Site Engineering roles, paired with resume review and 1-on-1 mock technical interviews.',
    duration: '4 weeks',
    mode: 'Online live',
    level: 'Final year and job seekers',
    highlights: [
      'Practical interview questions drawn from real project execution',
      'Project-focused engineering resume review',
      '1-on-1 mock technical and HR interview rounds',
      'Role guidance across EPC sites, PEB plants, and design offices',
    ],
    tools: ['Mock interviews', 'Resume review', 'Career guidance'],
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
    title: 'Placement and interview support',
    detail: 'Mock panels, resume review, and direct career mentoring for engineering roles.',
  },
]

// Note: 1000+ and 90%+ originate from the reference UI mockup; confirm real figures before launch.
export const IMPACT_STATS = [
  { value: '21+', label: 'Years in civil and PEB industry', source: 'Confirmed in plan' },
  { value: '1000+', label: 'Students guided and trained', source: 'From mockup — confirm' },
  { value: '90%+', label: 'Placement support rate', source: 'From mockup — confirm' },
]

export const FOUNDER = {
  name: 'Brajesh Prasad',
  title: 'Founder and Director',
  academy: 'Proskill · Skill Pro Engineering Academy',
  experience: '21 years of professional experience',
  image: '/images/brajesh-prasad.jpg',
  paragraphs: [
    'Brajesh Prasad is a Civil Engineering and Project Management professional with over 21 years of industry experience across project planning, coordination, and execution.',
    'His work covers construction and infrastructure projects with specialized depth in Pre-Engineered Buildings (PEB), structural engineering, steel fabrication, and industrial project development.',
    'Across two decades, he has handled the complete project lifecycle—from conceptual planning, design and detailing, estimation, budgeting, and procurement through site execution, quality control, safety compliance, and final handover.',
  ],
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
  'Online courses with recorded modules and site video walkthroughs',
  'Paid practical training in AutoCAD, Tekla, BOQ and PEB',
  'Offline computer lab admissions in Chhapra (15 January 2027)',
  'Institutional workshops and educational brand promotion',
]

export const QUALIFICATION_OPTIONS = [
  'Diploma in Civil Engineering',
  'B.Tech / B.E. in Civil Engineering',
  'Diploma in Mechanical Engineering',
  'B.Tech / B.E. in Mechanical Engineering',
  'Working site engineer or fresher',
  'Other technical background',
]
