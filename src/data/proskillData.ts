export interface ColorToken {
  role: string
  formula: string
  hex: string
  hsb: string
}

export interface CourseItem {
  id: string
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

export interface TopicTile {
  id: string
  title: string
  subtitle: string
  icon: 'building' | 'warehouse' | 'cad' | 'hardhat' | 'calculator' | 'receipt' | 'interview' | 'video'
  linkedCourseId: string
}

export interface ExpertiseItem {
  title: string
  category: string
}

export const BRAND = {
  name: 'Proskill',
  subtitle: 'Upskilling Academy for Engineering Students',
  legalName: 'Skill Pro Engineering Academy',
  tagline: 'Learn. Practice. Grow.',
  heroHeadlineTop: 'Crack Placements.',
  heroHeadlineBottom: 'Build Your Future.',
  batchLabel: 'January 15, 2027 Batch',
  batchDateISO: '2027-01-15T09:00:00+05:30',
  address: 'Chandmari Road, infront of CPS School, Chhapra, Saran (Bihar)',
  phones: ['+91 88618 73723', '+91 79707 23245'],
  whatsappNumber: '918861873723',
  email: 'info@proskill.site',
  website: 'proskill.site',
  websiteUrl: 'https://proskill.site',
} as const

// Derived strictly from plan.md golden-angle formula with EM = #2563EB
export const COLOR_PALETTE: ColorToken[] = [
  {
    role: 'Primary (EM)',
    formula: 'X°, S%, B%',
    hex: '#2563EB',
    hsb: '221° · 84% · 92%',
  },
  {
    role: 'Accent',
    formula: '(X − 137.5°) mod 360, S%, 95%',
    hex: '#A2F226',
    hsb: '84° · 84% · 95%',
  },
  {
    role: 'Light',
    formula: 'X°, 38%, 81%',
    hex: '#8099CF',
    hsb: '221° · 38% · 81%',
  },
  {
    role: 'Dark',
    formula: 'X°, S%, (B × 0.382)%',
    hex: '#0E265A',
    hsb: '221° · 84% · 35%',
  },
]

export const TOPIC_TILES: TopicTile[] = [
  {
    id: 'civil-tile',
    title: 'Civil Engineering',
    subtitle: 'Design, Drafting & Construction',
    icon: 'building',
    linkedCourseId: 'civil-engineering',
  },
  {
    id: 'peb-tile',
    title: 'PEB Technology',
    subtitle: 'Design, Detailing & Execution',
    icon: 'warehouse',
    linkedCourseId: 'peb-technology',
  },
  {
    id: 'cad-tile',
    title: 'AutoCAD & Tekla Basics',
    subtitle: '2D Drafting & 3D Modeling',
    icon: 'cad',
    linkedCourseId: 'autocad-tekla',
  },
  {
    id: 'site-tile',
    title: 'Site Engineer Training',
    subtitle: 'Execution & Field Control',
    icon: 'hardhat',
    linkedCourseId: 'site-engineer',
  },
  {
    id: 'qs-tile',
    title: 'Quantity Surveying',
    subtitle: 'BOQ & Material Take-Off',
    icon: 'calculator',
    linkedCourseId: 'quantity-estimation',
  },
  {
    id: 'est-tile',
    title: 'Estimation & Billing',
    subtitle: 'Costing, BBS & RA Bills',
    icon: 'receipt',
    linkedCourseId: 'quantity-estimation',
  },
  {
    id: 'interview-tile',
    title: 'Interview Preparation',
    subtitle: 'Technical Rounds & Mock QA',
    icon: 'interview',
    linkedCourseId: 'career-readiness',
  },
  {
    id: 'video-tile',
    title: 'Practical Site Videos',
    subtitle: 'Real Construction Walkthroughs',
    icon: 'video',
    linkedCourseId: 'site-engineer',
  },
]

export const COURSES: CourseItem[] = [
  {
    id: 'civil-engineering',
    title: 'Civil Engineering',
    shortSubtitle: 'Design, Drafting & Construction Technology',
    category: 'Core Tracks',
    description:
      'Master structural reading, drafting workflows, concrete and steel construction technology, and end-to-end execution through real-world project case studies.',
    image: '/images/course-civil.jpg',
    duration: '16 Weeks',
    mode: 'Offline Lab + Online',
    level: 'Diploma / B.Tech / Freshers',
    featured: true,
    highlights: [
      'Complete building lifecycle from layout to handover',
      'Structural drawing reading (foundation, beam, slab, column)',
      'Concrete technology, curing, shuttering & quality checks',
      'Bar Bending Schedule (BBS) and site documentation',
    ],
    tools: ['AutoCAD', 'MS Excel', 'BOQ Templates', 'IS Code Standards'],
  },
  {
    id: 'peb-technology',
    title: 'PEB & Structural Engineering',
    shortSubtitle: 'Design, Detailing & Steel Execution',
    category: 'Core Tracks',
    description:
      'Learn Pre-Engineered Building (PEB) systems, primary & secondary framing, steel fabrication coordination, shop drawing detailing, and erection sequencing.',
    image: '/images/course-peb.jpg',
    duration: '12 Weeks',
    mode: 'Offline Lab + Online',
    level: 'Intermediate / Job-Ready',
    featured: true,
    highlights: [
      'PEB frame components: tapered rafters, columns, purlins & girts',
      'Fabrication vs. erection workflow and anchor bolt layout',
      'Connection detailing, GA drawings & bill of materials',
      'Industrial warehouse case studies from Brajesh Prasad’s 21+ yrs projects',
    ],
    tools: ['Tekla Basics', 'AutoCAD Steel', 'GA & Shop Drawings'],
  },
  {
    id: 'autocad-tekla',
    title: 'AutoCAD & Tekla Basics',
    shortSubtitle: 'Industry Drafting & Detailing Lab',
    category: 'Design & Tools',
    description:
      'Get hands-on training in our modern computer lab on industry-standard 2D drafting and 3D structural detailing workflows used by design offices.',
    image: '/images/course-autocad.jpg',
    duration: '8 Weeks',
    mode: 'Hands-On Computer Lab',
    level: 'Beginner to Intermediate',
    featured: true,
    highlights: [
      'Architectural plans, sections, elevations & layer standards',
      'Structural steel GA drawings and dimensioning conventions',
      'Introduction to 3D modeling & part numbering in Tekla Structures',
      'Plot layouts, sheet sets, and submission-ready PDF packages',
    ],
    tools: ['AutoCAD 2D', 'Tekla Structures Basics', 'PDF Plotting'],
  },
  {
    id: 'site-engineer',
    title: 'Site Engineer Training',
    shortSubtitle: 'Execution, QA/QC, Safety & Site Videos',
    category: 'Core Tracks',
    description:
      'Build real confidence on construction sites with practical execution checklists, level & layout basics, manpower coordination, safety compliance, and guided site video walkthroughs.',
    image: '/images/course-site.jpg',
    duration: '10 Weeks',
    mode: 'Field Videos + Classroom',
    level: 'Freshers & Site Supervisors',
    featured: true,
    highlights: [
      'Daily progress reporting (DPR) and contractor coordination',
      'Quality assurance, quality control (QA/QC) & checklist audits',
      'Site safety compliance, PPE discipline & risk spotting',
      'Practical site video breakdowns of live steel & civil works',
    ],
    tools: ['DPR Formats', 'QA/QC Checklists', 'Safety Logs'],
  },
  {
    id: 'mechanical-engineering',
    title: 'Mechanical Engineering',
    shortSubtitle: 'Design & Manufacturing Concepts',
    category: 'Core Tracks',
    description:
      'Practical engineering fundamentals covering industrial fabrication concepts, mechanical drawing interpretation, plant erection awareness, and manufacturing readiness.',
    image: '/images/course-peb.jpg',
    duration: '12 Weeks',
    mode: 'Offline Lab + Online',
    level: 'Diploma / B.Tech Mechanical',
    highlights: [
      'Engineering drawing interpretation & GD&T basics',
      'Industrial steel fabrication, welding symbols & inspection',
      'Equipment layout coordination with civil & structural teams',
      'Project maintenance, safety & productivity fundamentals',
    ],
    tools: ['AutoCAD', 'Fabrication Specs', 'Inspection Sheets'],
  },
  {
    id: 'quantity-estimation',
    title: 'Quantity Surveying, Estimation & Billing',
    shortSubtitle: 'BOQ, Costing, Budgeting & RA Bills',
    category: 'Design & Tools',
    description:
      'Turn drawings into accurate quantities, project budgets, tender estimates, and contractor Running Account (RA) bills using structured spreadsheet models.',
    image: '/images/course-civil.jpg',
    duration: '6 Weeks',
    mode: 'Online + Live Practice',
    level: 'Job-Focused Track',
    highlights: [
      'Quantity take-off for earthwork, RCC, masonry & structural steel',
      'Rate analysis, costing sheets & budget variance tracking',
      'Contractor measurement books (MB) and RA billing workflow',
      'Real-world BOQ template portfolio for interviews',
    ],
    tools: ['MS Excel', 'BOQ & MB Sheets', 'BBS Calculators'],
  },
  {
    id: 'career-readiness',
    title: 'Interview Preparation',
    shortSubtitle: 'Technical Questions, Resume & Placements',
    category: 'Career Prep',
    description:
      'Prepare specifically for Civil, Mechanical, PEB, and Site Engineering interviews with mock panels, portfolio reviews, and real site scenario Q&A.',
    image: '/images/course-autocad.jpg',
    duration: '4 Weeks',
    mode: 'Online Live Mentorship',
    level: 'Final Year & Job Seekers',
    highlights: [
      'Top 150+ practical interview questions with site-tested answers',
      'ATS-friendly engineering resume & project portfolio review',
      '1-on-1 mock technical and HR interview sessions',
      'Career roadmap for design offices, PEB firms & EPC sites',
    ],
    tools: ['Mock Panels', 'Resume Kit', 'Career Support'],
  },
]

export const WHY_CHOOSE = [
  'Industry-Oriented Curriculum',
  'Experienced & Qualified Trainers',
  'Hands-on Practical Training',
  'Modern Computer Lab',
  'Project-Based Learning',
  '100% Career & Placement Support',
]

export const IMPACT_STATS = [
  { value: '21+', label: 'Years of Industry Experience' },
  { value: '1000+', label: 'Students Guided & Trained' },
  { value: '90%+', label: 'Placement Support Focus' },
  { value: '12', label: 'Core Engineering Domains' },
]

export const FOUNDER = {
  name: 'Brajesh Prasad',
  title: 'Founder & Director',
  academy: 'Proskill · Skill Pro Engineering Academy',
  experience: '21 Years of Professional Experience',
  image: '/images/brajesh-prasad.jpg',
  paragraphs: [
    'Brajesh Prasad is an experienced Civil Engineering and Project Management professional with over 21 years of extensive industry experience in project planning, management, coordination, and execution.',
    'Throughout his professional career, he has been associated with diverse construction and infrastructure projects, specializing in Pre-Engineered Buildings (PEB), structural engineering, steel fabrication, civil construction, and industrial project development.',
    'His experience spans the complete project lifecycle—from conceptual planning, engineering coordination, design and detailing, estimation, budgeting, resource management, and procurement to site execution, quality control, safety management, and final project handover.',
  ],
  vision:
    'With more than two decades of practical industry exposure, Brajesh Prasad believes that engineering education should go beyond textbooks and theoretical knowledge. His vision is to bridge the gap between academic education and actual industry requirements by giving students practical skills and real-world project exposure.',
  mission:
    'To develop technically competent, professionally confident, and industry-ready Civil and Mechanical Engineering professionals.',
  commitment:
    'Education builds knowledge, practical training builds confidence, and industry exposure builds successful careers.',
}

export const EXPERTISE_AREAS: ExpertiseItem[] = [
  { title: 'Project Management & Administration', category: 'Leadership' },
  { title: 'Project Planning & Scheduling', category: 'Planning' },
  { title: 'Civil Construction & Infrastructure', category: 'Core Civil' },
  { title: 'Pre-Engineered Building (PEB) Systems', category: 'Specialty' },
  { title: 'Structural Engineering & Steel Fabrication', category: 'Specialty' },
  { title: 'Engineering Design & Detailing', category: 'Design' },
  { title: 'Estimation, Costing & Budgeting', category: 'Commercial' },
  { title: 'Site Execution & Project Monitoring', category: 'Field' },
  { title: 'Quality Assurance & Quality Control', category: 'Quality' },
  { title: 'Manpower & Resource Management', category: 'Operations' },
  { title: 'Contract Management & Client Coordination', category: 'Commercial' },
  { title: 'Project Safety & Compliance', category: 'Safety' },
]

export const LEARNING_PATHWAYS = [
  {
    title: 'Online Courses',
    subtitle: 'Learn at your own pace',
    description:
      'Structured recorded modules, drawing walkthroughs, and practical site video lessons accessible from anywhere.',
  },
  {
    title: 'Paid Practical Training',
    subtitle: 'Hands-on skill sprints',
    description:
      'Focused paid workshops in AutoCAD, Tekla basics, BOQ, estimation, billing, and PEB detailing with project reviews.',
  },
  {
    title: 'Student Admissions',
    subtitle: 'Classroom & lab batches',
    description:
      'Flagship offline batches starting January 15, 2027 at Chandmari Road, Chhapra with computer lab access and mentoring.',
  },
  {
    title: 'Educational Brand Promotion',
    subtitle: 'Workshops & partnerships',
    description:
      'Industry seminars, campus engineering sessions, and technical collaborations with institutes and engineering brands.',
  },
]

export const QUALIFICATION_OPTIONS = [
  'Diploma in Civil Engineering',
  'B.Tech / B.E. in Civil Engineering',
  'Diploma in Mechanical Engineering',
  'B.Tech / B.E. in Mechanical Engineering',
  'Working Site Engineer / Fresher',
  'Other Technical Background',
]
