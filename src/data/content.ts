/**
 * Single source of truth for all portfolio content.
 * Every fact below is taken from the Resume and the detailed CV. Nothing is invented.
 */

export const profile = {
  name: 'Jakkireddy Satish Reddy',
  shortName: 'Satish Reddy',
  initials: 'JSR',
  role: 'Mechanical Engineer | Associate Design Engineer',
  tagline: 'Engineering Ideas Into Real-World Solutions.',
  support: 'Designing, developing, and engineering the next generation of mechanical systems.',
  heroDescription:
    'Passionate about mechanical design, product development, manufacturing, robotics, and engineering innovation. Focused on transforming engineering concepts into functional, practical solutions.',
  email: 'jakkireddysatishreddy@gmail.com',
  phone: '+91 9392415210',
  phoneHref: 'tel:+919392415210',
  linkedinLabel: 'linkedin.com/in/jakkireddy-satishreddy',
  linkedin: 'https://www.linkedin.com/in/jakkireddy-satishreddy',
  location: 'Hyderabad, India',
  resumeFile: import.meta.env.BASE_URL + 'Jakkireddy_Satish_Reddy_Resume.pdf',
  cvFile: import.meta.env.BASE_URL + 'Jakkireddy_Satish_Reddy_CV.pdf',
  photo: import.meta.env.BASE_URL + 'satish-reddy.png',
}

export const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'research', label: 'Research' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
] as const

export const about = {
  paragraphs: [
    'I am a Mechanical Engineering graduate with professional experience in product design, mechanical system integration, quality assurance, and industrial maintenance across deep-tech, automotive, and manufacturing sectors.',
    'Today I work as an Associate Design Engineer at Aiila Innovations in Hyderabad, developing 3D mechanical models and electronic enclosures in Autodesk Fusion 360, preparing toleranced engineering drawings, and applying design-for-manufacturing principles for CNC machining, milling, and 3D printing.',
    'My foundation is hands-on: CAD in CATIA V5, SOLIDWORKS, Siemens NX and Fusion 360, engineering drawing interpretation, GD&T, and time spent on real shop floors. I am working toward a Master’s degree in Germany to go deeper into mechatronics, robotics, automation, and renewable energy.',
  ],
  stats: [
    { value: 8.16, decimals: 2, label: 'B.Tech CGPA', note: 'Mechanical Engineering, VVIT' },
    { value: 8.7, decimals: 1, label: 'Diploma CGPA', note: 'Bapatla Polytechnic College' },
    { value: 2, decimals: 0, label: 'Academic Medals', note: 'Bronze and Silver, academic topper' },
    { value: 2, decimals: 0, label: 'Published Research Papers', note: 'IJVRA and IJEDR, 2026' },
  ],
  panels: [
    { k: 'Current role', v: 'Associate Design Engineer' },
    { k: 'Company', v: 'Aiila Innovations Pvt Ltd' },
    { k: 'Base', v: 'Hyderabad, India' },
    { k: 'Degree', v: 'B.Tech, Mechanical Engineering' },
    { k: 'Languages', v: 'Telugu, English (B2), Hindi, German (A1)' },
    { k: 'Next goal', v: "Master's degree in Germany" },
  ],
  interests: [
    'CAD Modeling',
    'Product Development',
    'Manufacturing',
    'Robotics',
    'Automation',
    'Mechatronics',
    'Renewable Energy',
  ],
}

export type Experience = {
  id: string
  company: string
  mark: string
  role: string
  period: string
  start: string
  location: string
  sector: string
  current?: boolean
  points: string[]
  tools: string[]
}

export const experience: Experience[] = [
  {
    id: 'aiila',
    company: 'Aiila Innovations Pvt Ltd',
    mark: 'AI',
    role: 'Associate Design Engineer',
    period: 'July 2026 – Present',
    start: '2026',
    location: 'Hyderabad, India',
    sector: 'Deep-tech',
    current: true,
    points: [
      'Develop 3D mechanical models and electronic enclosures using Autodesk Fusion 360, considering PCB integration, assembly, and thermal management.',
      'Prepare 2D engineering drawings with dimensions and tolerances, applying DFM principles for CNC machining, milling, and 3D printing.',
      'Support product development through mechanical design modifications, prototyping, FEA, and system integration.',
    ],
    tools: ['Autodesk Fusion 360', 'Enclosure Design', 'PCB Integration', 'Thermal Management', 'DFM', 'FEA', 'Prototyping'],
  },
  {
    id: 'slap',
    company: 'SL AP Pvt Ltd',
    mark: 'SL',
    role: 'Quality Control Engineer Intern',
    period: 'January 2026 – June 2026',
    start: '2026',
    location: 'Ananthapur, India',
    sector: 'Automotive components',
    points: [
      'Performed quality inspections and dimensional checks on automotive components to ensure compliance with specifications.',
      'Supported quality documentation, defect identification, and inspection activities in the manufacturing process.',
    ],
    tools: ['Quality Inspection', 'Dimensional Checks', 'Defect Identification', 'Quality Documentation'],
  },
  {
    id: 'brakes',
    company: 'Brakes India Pvt Ltd',
    mark: 'BI',
    role: 'Maintenance Engineer Intern',
    period: 'May 2025 – July 2025',
    start: '2025',
    location: 'Chennai, India',
    sector: 'Automotive',
    points: [
      'Assisted in preventive maintenance, equipment inspections, and maintenance documentation.',
      'Supported CNC machine breakdown analysis and maintenance activities to improve equipment reliability.',
      'Performed preventive maintenance on 6 CNC and hydraulic machines, and applied GD&T principles to validate brake component tolerances during quality checks.',
    ],
    tools: ['Preventive Maintenance', 'CNC Machines', 'Breakdown Analysis', 'GD&T', 'Equipment Inspection'],
  },
  {
    id: 'schneider',
    company: 'Schneider Electric Pvt Ltd',
    mark: 'SE',
    role: 'Manufacturing Engineer Intern',
    period: 'August 2022 – February 2023',
    start: '2022',
    location: 'Hyderabad, India',
    sector: 'Manufacturing',
    points: [
      'Gained industrial exposure through an internship program in an engineering and manufacturing environment.',
      'Monitored production operations across 3 assembly stations and helped resolve sub-assembly defects.',
      'Applied 5S methodology to improve workstation organization and inspection efficiency.',
    ],
    tools: ['Manufacturing Operations', 'Assembly Stations', '5S Methodology', 'Inspection'],
  },
]

export type ProjectCategory = 'materials' | 'robotics' | 'energy'

export const projectCategories: { id: 'all' | ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All projects' },
  { id: 'materials', label: 'Materials & Additive Mfg' },
  { id: 'robotics', label: 'Robotics & Mechatronics' },
  { id: 'energy', label: 'Renewable Energy' },
]

export type Project = {
  id: string
  index: string
  category: ProjectCategory
  kind: string
  short: string
  title: string
  period: string
  description: string
  contributions: string[]
  concepts: string[]
  approach: { step: string; text: string }[]
  results?: { value: string; label: string }[]
  publication?: { journal: string; url: string }
  visualNote: string
}

export const projects: Project[] = [
  {
    id: 'epoxy-polymers',
    index: '01',
    category: 'materials',
    kind: 'Major Project',
    short: 'Epoxy-Bonded 3D Printed Polymers',
    title:
      'Effect of Infill Pattern and Material Combination on the Mechanical and Microstructural Behaviour of Epoxy-Bonded 3D Printed Polymers',
    period: 'December 2025 – April 2026',
    description:
      'Investigated the effect of infill patterns and epoxy bonding on the mechanical properties of 3D-printed polymers through specimen fabrication and tensile testing.',
    contributions: [
      'Fabricated FDM 3D-printed specimens across infill patterns and material combinations, then bonded them with epoxy.',
      'Carried out tensile testing to analyse tensile strength, deformation, and mode of failure.',
      'Studied bonding at the micro level to relate material configuration to mechanical performance.',
    ],
    concepts: ['FDM 3D Printing', 'Infill Patterns', 'Epoxy Bonding', 'Tensile Testing', 'Failure Analysis', 'Microstructure'],
    approach: [
      { step: 'Fabricate', text: 'Print polymer specimens with different infill patterns and material combinations.' },
      { step: 'Bond', text: 'Join the printed parts with epoxy to form bonded test specimens.' },
      { step: 'Test', text: 'Load the specimens in tension and record strength and deformation.' },
      { step: 'Analyse', text: 'Examine the mode of failure and the bond at the micro level, then relate configuration to performance.' },
    ],
    visualNote:
      'Illustrative lab visualisation. The infill geometries shown are common FDM patterns for explanation, not the test matrix or measured data.',
  },
  {
    id: 'fire-robot',
    index: '02',
    category: 'robotics',
    kind: 'Minor Project',
    short: 'Autonomous Fire-Fighting Robot',
    title: 'Design and Development of an Autonomous Fire-Fighting Robot',
    period: 'December 2024 – May 2025',
    description:
      'Designed and developed a mobile fire-fighting robot integrating flame sensors, a microcontroller, DC motors, and a water pump for automated fire detection and suppression.',
    contributions: [
      'Created the mechanical structure of the robot using CAD modelling.',
      'Integrated flame sensors, an ESP32 microcontroller, DC motors, and a water pump into one mobile platform.',
      'Tested the prototype for mobility, stability, sensor response, and fire extinguishing performance.',
      'Co-authored the resulting paper on multi-axis nozzle control.',
    ],
    concepts: ['Mechatronics', 'CAD Modelling', 'ESP32', 'Flame Sensing', 'DC Motor Drive', 'Multi-Axis Nozzle'],
    approach: [
      { step: 'Detect', text: 'Flame sensors watch for fire in front of the robot.' },
      { step: 'Decide', text: 'The microcontroller reads the sensors and commands the drive and pump.' },
      { step: 'Approach', text: 'DC motors drive the chassis toward the detected flame.' },
      { step: 'Suppress', text: 'The water pump feeds a multi-axis nozzle aimed at the fire.' },
    ],
    publication: {
      journal: 'International Journal of Engineering Development and Research, 2026',
      url: 'https://rjwave.org/IJEDR/viewpaperforall?paper=IJEDR2603489',
    },
    visualNote:
      'Procedural concept model built for this website to explain the system layout. It is not the CAD of the physical prototype.',
  },
  {
    id: 'hybrid-energy',
    index: '03',
    category: 'energy',
    kind: 'Research Project',
    short: 'Hybrid Solar-Wind Power System',
    title:
      'Design and Implementation of a Low-Cost Hybrid Solar-Wind Power Generation System for Off-Grid Electrification',
    period: 'November 2023 – April 2024',
    description:
      'Investigated the integration of solar PV panels, wind energy conversion, and battery storage to develop a hybrid renewable energy system for off-grid power generation.',
    contributions: [
      'Designed and developed a hybrid solar-wind system with MPPT, battery storage, and power conversion.',
      'Analysed energy generation, power management, and storage requirements.',
      'Evaluated system performance under varying environmental conditions to improve power availability and reliability.',
      'Published the work as sole author in IJVRA.',
    ],
    concepts: ['Solar PV', 'Wind Energy Conversion', 'MPPT', 'Battery Storage', 'Power Conversion', 'Off-Grid Systems'],
    approach: [
      { step: 'Generate', text: 'Solar PV panels and a wind turbine harvest energy from two complementary sources.' },
      { step: 'Manage', text: 'An MPPT stage and power management combine the two inputs.' },
      { step: 'Store', text: 'A battery bank stores energy so power stays available when a source drops.' },
      { step: 'Deliver', text: 'Power conversion supplies the off-grid load.' },
    ],
    results: [
      { value: '336 Wh/day', label: 'Energy output' },
      { value: '76.5%', label: 'System efficiency' },
    ],
    publication: {
      journal: 'International Journal of Versatile Research and Analysis (IJVRA), 2026',
      url: 'https://ijpub.org/IJVRA/viewpaperforall?paper=IJVRA2609308',
    },
    visualNote:
      'Schematic of the system architecture. The source toggles show qualitative power routing only; the two figures are the results stated in the resume.',
  },
]

export const skillGroups = [
  {
    id: 'cad',
    code: 'M01',
    title: 'CAD & Design',
    blurb: 'Parametric modelling and assembly design tools.',
    items: ['CATIA V5', 'SOLIDWORKS', 'Siemens NX 11.0', 'Autodesk Fusion 360'],
  },
  {
    id: 'design',
    code: 'M02',
    title: 'Engineering Design',
    blurb: 'From concept geometry to a drawing a shop can build from.',
    items: [
      '3D Modeling',
      '2D Engineering Drawings',
      'Engineering Drawing Interpretation',
      'GD&T',
      'Tolerancing',
      'Design for Manufacturing',
    ],
  },
  {
    id: 'mfg',
    code: 'M03',
    title: 'Manufacturing & Quality',
    blurb: 'Shop-floor practice from maintenance and quality internships.',
    items: [
      'CNC Operations',
      'Manufacturing Processes',
      'Preventive Maintenance',
      'Quality Control',
      'Defect Analysis',
      'Lean Manufacturing',
      '5S Methodology',
    ],
  },
  {
    id: 'analysis',
    code: 'M04',
    title: 'Engineering & Analysis',
    blurb: 'Systems thinking across mechanical, electronic and energy domains.',
    items: ['Mechanical Design', 'Product Development', 'FEA', 'Mechatronics', 'Robotics', 'Renewable Energy Systems'],
  },
] as const

export const education = [
  {
    id: 'btech',
    degree: 'B.Tech, Mechanical Engineering',
    school: 'Vasireddy Venkatadri Institute of Technology',
    place: 'Guntur, India',
    period: '2023 – 2026',
    gradeLabel: 'CGPA',
    grade: '8.16',
    coursework: [
      'Engineering Mechanics',
      'Strength of Materials',
      'Thermodynamics',
      'Fluid Mechanics',
      'Heat Transfer',
      'Machine Design',
      'Kinematics & Dynamics of Machinery',
      'Manufacturing Technology',
      'CAD/CAM',
      'FEA',
      'Mechatronics',
      'Energy Systems',
      'Industrial Engineering',
    ],
  },
  {
    id: 'diploma',
    degree: 'Diploma in Mechanical Engineering',
    school: 'Bapatla Polytechnic College',
    place: 'Bapatla, India',
    period: '2020 – 2023',
    gradeLabel: 'CGPA',
    grade: '8.7',
    coursework: [],
  },
  {
    id: 'ssc',
    degree: 'Secondary School Certificate',
    school: 'Scholars School',
    place: 'Piduguralla, India',
    period: '2019 – 2020',
    gradeLabel: 'Grade',
    grade: '10',
    coursework: [],
  },
]

export const medals = [
  {
    id: 'bronze',
    metal: 'bronze' as const,
    title: 'Bronze Medal',
    subtitle: 'Academic Topper, B.Tech',
    org: 'Vasireddy Venkatadri Institute of Technology',
    date: 'December 2025',
    note: 'Ranked in the top 3 in Semesters 3-1 and 3-2.',
  },
  {
    id: 'silver',
    metal: 'silver' as const,
    title: 'Silver Medal',
    subtitle: 'Academic Topper, Diploma',
    org: 'Bapatla Polytechnic College',
    date: '',
    note: 'Ranked among the top 2 performers.',
  },
]

export const publications = [
  {
    id: 'ijvra',
    title:
      'Design and Implementation of a Low-Cost Hybrid Solar-Wind Power Generation System for Off-Grid Electrification',
    authors: ['Jakkireddy Satish Reddy'],
    journal: 'International Journal of Versatile Research and Analysis (IJVRA)',
    year: '2026',
    volume: 'Volume 4, Issue 9',
    pages: 'Pages c776–c783',
    url: 'https://ijpub.org/IJVRA/viewpaperforall?paper=IJVRA2609308',
    topic: 'Renewable Energy',
    projectId: 'hybrid-energy',
  },
  {
    id: 'ijedr',
    title: 'Design and Development of an ESP32-Based Autonomous Fire-Fighting Robot with Multi-Axis Nozzle Control',
    authors: ['Jakkireddy Satish Reddy', 'Bojja Vyshnavi', 'Narenpati Chaitanya'],
    journal: 'International Journal of Engineering Development and Research',
    year: '2026',
    volume: 'Volume 14, Issue 3',
    pages: 'Pages 539–543',
    url: 'https://rjwave.org/IJEDR/viewpaperforall?paper=IJEDR2603489',
    topic: 'Robotics & Mechatronics',
    projectId: 'fire-robot',
  },
]

export const certifications = [
  { id: 'sw', title: 'SolidWorks Certificate', issuer: 'SkillDzire', field: 'CAD' },
  { id: 'sheet', title: 'Sheet Metal Design Certificate', issuer: 'APSSDC', field: 'Design' },
  { id: 'die', title: 'Die Design Certificate', issuer: 'APSSDC', field: 'Tooling' },
  { id: 'robot', title: 'Industrial Robotics', issuer: 'APSSDC', field: 'Robotics' },
  { id: 'ansys', title: 'ANSYS Fluid Dynamics Certificate', issuer: 'Edu Skills', field: 'CAE' },
  { id: 'german', title: 'German A1 Language Certificate', issuer: 'Goethe Institut', field: 'Language' },
]

export const leadership = [
  {
    id: 'sac',
    role: 'Vice President',
    body: 'Student Activity Council',
    org: 'VVIT University, Guntur',
    period: 'March 2025 – March 2026',
    points: [
      'Led and coordinated student activities, cultural programmes, and technical events.',
      'Collaborated with student representatives and faculty to organise events, manage teams, and encourage student participation.',
    ],
    themes: ['Event Coordination', 'Team Management', 'Student Engagement', 'Faculty Collaboration'],
  },
  {
    id: 'iei',
    role: 'Events Head',
    body: 'IEI MECH Student Body',
    org: 'VVIT University',
    period: '',
    points: ['Headed events for the IEI MECH student body at VVIT University, as listed in the resume.'],
    themes: ['Technical Events', 'Organisation', 'Teamwork'],
  },
]
