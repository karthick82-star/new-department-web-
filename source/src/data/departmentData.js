// Centralized verified department data for EASC – Department of Computer Science with Cyber Security
// All factual information is preserved directly from the existing department repository.

export const SITE_INFO = {
  brandShort: 'EASC Cyber Security',
  collegeName: 'Erode Arts and Science College',
  departmentName: 'Department of Computer Science with Cyber Security',
  fullTitle: 'EASC – Department of Computer Science with Cyber Security',
  siteUrl: 'https://www.easc-cs-cybersecurity.com',
  addressLine: 'Erode Arts and Science College, Erode, Tamil Nadu – 638009, India',
  city: 'Erode',
  state: 'Tamil Nadu',
  postalCode: '638009',
  country: 'India',
  phoneDisplay: '+91 8667316956',
  phoneHref: 'tel:+918667316956',
  whatsappUrl: 'https://wa.me/918667316956?text=Hello%20Department%20of%20Computer%20Science%20with%20Cyber%20Security',
  email: 'cybersecurity@college.edu',
  mapsUrl: 'https://www.google.com/maps/place/Erode+Arts+and+Science+College/@11.3014452,77.6982886,17z/',
  mapsEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3912.454609307513!2d77.69570830853135!3d11.301445188834652!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba96e52bc3f6c83%3A0x2ab8708d1c8b3a3!2sErode%20Arts%20and%20Science%20College!5e0!3m2!1sen!2sin!4v1748000000000!5m2!1sen!2sin',
  social: {
    youtube: 'https://www.youtube.com/@easc-cscs/shorts',
    instagram: 'https://www.instagram.com/easc_cs_cyber_security?igsh=MThseG80c2JteTVwZA==',
  },
};

export const PROGRAMMES = [
  {
    code: 'UG-CS-CYBER',
    name: 'B.Sc Computer Science (Cyber Security)',
    duration: '3 Years (6 Semesters)',
    eligibility: '10+2 (HSC) in any stream with minimum 55% aggregate from a recognized board',
    mode: 'Full-Time Undergraduate Programme',
    description:
      'A structured three-year undergraduate degree combining foundational computer science with specialized training in ethical hacking, network defense, digital forensics, cryptography, cloud security, and secure software engineering.',
    careerPaths: [
      'Cyber Security Analyst',
      'SOC (Security Operations Center) Analyst',
      'Ethical Hacker / Penetration Tester',
      'Digital Forensics Investigator',
      'Network Security Engineer',
      'Information Security Specialist',
    ],
    certificationsGuided: ['CEH (Certified Ethical Hacker)', 'OSCP', 'CompTIA Security+', 'AWS Security Specialty'],
    curriculumAreas: [
      'Ethical Hacking',
      'Penetration Testing',
      'Digital Forensics',
      'Network Security',
      'Cryptography',
      'Web Application Security',
      'Malware Analysis',
      'SIEM & SOC',
      'Cloud Security',
      'Incident Response',
      'VAPT',
      'Blockchain Security',
      'IoT Security',
      'Mobile Security',
      'Secure Coding',
      'Cyber Law & Compliance',
      'Risk Management',
      'Threat Intelligence',
      'Identity & Access Management',
    ],
  },
];

export const FACULTY_MEMBERS = [
  {
    _id: '1',
    name: 'Dr. J. Daniel Mano',
    designation: 'Assistant Professor and Head',
    role: 'Head of Department',
    department: 'Computer Science with Cyber Security',
    qualification: 'M.Sc., M.Phil., Ph.D.',
    dateOfJoining: '19.02.2019',
    areaOfSpecialization: 'Advanced Networking',
    specializations: ['Advanced Networking', 'Cyber Security', 'Network Defense', 'IDS/IPS', 'Security Policy'],
    experience: '8 Years',
    publications: '12 Journal Publications',
    contact: '9384587507 / 9095613277',
    email: 'j.danielmano@easc.ac.in / danie2516@gmail.com',
    bio: 'Dr. J. Daniel Mano leads the Department of Computer Science with Cyber Security with expertise in advanced networking, network defense, intrusion detection systems, and academic research mentorship.',
    photo: '/images/staff/daniel.jpg',
    isHod: true,
    isLabStaff: false,
  },
  {
    _id: '2',
    name: 'Mrs. V. Selvi',
    designation: 'Assistant Professor',
    role: 'Assistant Professor',
    department: 'Computer Science with Cyber Security',
    qualification: 'M.Sc., B.Ed., M.Phil.',
    dateOfJoining: '15.06.2023',
    areaOfSpecialization: 'Networking',
    specializations: ['Networking', 'Ethical Hacking', 'Penetration Testing', 'Web Security'],
    experience: '2 Years 5 Months',
    contact: '9384587507 / 9095613277',
    email: 'selvi@easc.ac.in',
    bio: 'Specializes in computer networking, ethical hacking fundamentals, and web application security methodologies for undergraduate students.',
    photo: '/images/staff/selvi.jpg',
    isHod: false,
    isLabStaff: false,
  },
  {
    _id: '3',
    name: 'Mrs. U. Anitha',
    designation: 'Assistant Professor',
    role: 'Assistant Professor',
    department: 'Computer Science with Cyber Security',
    qualification: 'M.Sc., M.Phil.',
    dateOfJoining: '15.06.2023',
    areaOfSpecialization: 'Networking',
    specializations: ['Networking', 'Cloud Security', 'Network Protocols'],
    experience: '3 Years 5 Months',
    contact: '9384587507 / 9095613277',
    email: 'anitha@easc.ac.in',
    bio: 'Focuses on networking protocols, cloud security architecture, and foundational computer science instruction.',
    photo: '/images/staff/anitha.jpg',
    isHod: false,
    isLabStaff: false,
  },
  {
    _id: '4',
    name: 'Mrs. D. Sashikala',
    designation: 'Assistant Professor',
    role: 'Assistant Professor',
    department: 'Computer Science with Cyber Security',
    qualification: 'M.Sc., B.Ed., M.Phil.',
    dateOfJoining: '15.06.2023',
    areaOfSpecialization: 'Networking',
    specializations: ['Networking', 'Digital Forensics', 'Incident Response'],
    experience: '1 Year+',
    contact: '9384587507 / 9095613277',
    email: 'sashikala@easc.ac.in',
    bio: 'Guides undergraduate learners in networking concepts, digital forensics procedures, and incident response fundamentals.',
    photo: '/images/staff/sashikala.jpg',
    isHod: false,
    isLabStaff: false,
  },
  {
    _id: '6',
    name: 'Ms. Banupriya',
    designation: 'Lab Assistant',
    role: 'Lab Assistant',
    department: 'Computer Science with Cyber Security',
    qualification: 'M.Sc. Information Technology',
    dateOfJoining: '15.06.2023',
    areaOfSpecialization: 'Lab Operations & IT',
    specializations: ['Lab Operations', 'IT Systems', 'Hardware & Network Maintenance'],
    experience: '2 Years 5 Months',
    contact: '9384587507 / 9095613277',
    email: 'banupriya@easc.ac.in',
    bio: 'Manages laboratory hardware, software environments, and technical support for practical cybersecurity and programming sessions.',
    photo: '/images/staff/banupriya.jpeg',
    isHod: false,
    isLabStaff: true,
  },
];

export const DEPARTMENT_OBJECTIVES = [
  {
    num: '01',
    title: 'Quality Education',
    desc: 'Provide quality education in ethical hacking, network security, digital forensics, and cyber defense technologies to meet industry standards.',
  },
  {
    num: '02',
    title: 'Industry-Ready Graduates',
    desc: 'Develop technically proficient graduates capable of addressing real-world cybersecurity challenges from day one of their career.',
  },
  {
    num: '03',
    title: 'Research & Innovation',
    desc: 'Foster research culture and encourage students to contribute to the field of information security through projects and publications.',
  },
  {
    num: '04',
    title: 'Ethical Professionals',
    desc: 'Build ethical security professionals grounded in legal and compliance standards — professionals who protect, not exploit.',
  },
  {
    num: '05',
    title: 'Evolving Curriculum',
    desc: 'Ensure an industry-aligned curriculum continuously updated with emerging threats, tools, and cybersecurity technologies.',
  },
  {
    num: '06',
    title: 'Certification Support',
    desc: 'Support students in preparing for recognized certifications (CEH, OSCP, CompTIA Security+, AWS Security) with faculty guidance and resources.',
  },
  {
    num: '07',
    title: 'Practical Laboratories',
    desc: 'Provide dedicated lab infrastructure for hands-on learning in penetration testing, network auditing, digital forensics, and programming.',
  },
  {
    num: '08',
    title: 'Industry Collaboration',
    desc: 'Maintain industry connections to facilitate expert guest lectures, workshops, technical exhibitions, and placement readiness.',
  },
  {
    num: '09',
    title: 'Community Awareness',
    desc: 'Contribute to society through cyber crime awareness drives, DigiLocker literacy workshops, and public digital safety initiatives.',
  },
];

export const WHY_STUDY_PILLARS = [
  {
    num: '01',
    title: 'Qualified Faculty & Mentorship',
    summary: 'Guided by a Ph.D.-qualified Head of Department and dedicated teaching & laboratory faculty specializing in networking, forensics, and security.',
    points: [
      'Experienced academic mentors and project advisors',
      'Individual student progress monitoring and guidance',
      'Certification preparation support (CEH, CompTIA Security+, OSCP)',
    ],
  },
  {
    num: '02',
    title: 'Specialized Cybersecurity & Networking Labs',
    summary: '40 Intel Core i5 workstations backed by enterprise Sophos firewall hardware, Gigabit switching, and dedicated security toolchains.',
    points: [
      'Nmap, Wireshark, Autopsy, and Cisco Packet Tracer installed',
      'Programming environments for Python, VB 6.0, Oracle DB, and Android Studio',
      'Uninterrupted 3KVA online UPS backup and interactive smart projectors',
    ],
  },
  {
    num: '03',
    title: 'Workshops, Awareness Drives & Student Research',
    summary: 'Active co-curricular calendar spanning Ethical Hacking workshops, Cyber Crime Awareness programmes, technical exhibitions, and student magazines.',
    points: [
      'Hands-on ethical hacking & vulnerability assessment sessions',
      'DigiLocker workshops, PTE training, and TRAI cyber awareness collaborations',
      'Student-authored Cyber Security Magazine publication',
    ],
  },
  {
    num: '04',
    title: 'Structured Career & Placement Readiness',
    summary: 'Dedicated preparation for SOC Analyst, VAPT, Network Engineer, and Security Operations roles through mock interviews and skill development.',
    points: [
      'Resume building, technical mock interviews, and aptitude preparation',
      'Guidance toward global industry certifications and higher studies',
      'Strong alumni network spanning batches from 2022 onward',
    ],
  },
];

export const MILESTONES = [
  {
    step: 'Phase 01',
    title: 'Department Establishment',
    desc: 'Founded at Erode Arts and Science College with a clear mission to deliver undergraduate education in computer science and cyber defense.',
  },
  {
    step: 'Phase 02',
    title: 'Laboratory Infrastructure Expansion',
    desc: 'Commissioned 40-seat computer, networking, and cybersecurity laboratories equipped with Gigabit switching, Sophos firewall, and forensic software.',
  },
  {
    step: 'Phase 03',
    title: 'Workshops & Community Outreach',
    desc: 'Launched practical Ethical Hacking workshops, Cyber Crime Awareness campaigns, DigiLocker training, and student technical exhibitions.',
  },
  {
    step: 'Phase 04',
    title: 'Student Publications & Research',
    desc: 'Published the student-contributed official Cyber Security Magazine – July 2026.',
  },
  {
    step: 'Phase 05',
    title: 'Growing Alumni & Batch Community',
    desc: 'Expanded across five academic cohorts (2022–2026) with structured placement preparation and active student developer contributions.',
  },
];

export const LAB_SPACES = [
  {
    id: 'programming-lab-1',
    title: 'Computer & Programming Lab I',
    category: 'Programming & Application Dev',
    description:
      'Equipped for core programming, data structures, Visual Basic 6.0 (VB 6.0) application development, and practical software engineering sessions.',
    image: '/images/labs/computer-lab-1.jpg',
    tagline: 'Workstation Bays with Frosted Partitions & High-Speed LAN',
  },
  {
    id: 'programming-lab-2',
    title: 'Computer & Programming Lab II',
    category: 'Software & Database Lab',
    description:
      'Configured for software development, Visual Basic 6.0, Oracle Database management (DBMS), and smart projector-assisted practical instruction.',
    image: '/images/labs/computer-lab-2.jpg',
    tagline: 'Interactive Practical Learning & Smart Projector Display',
  },
  {
    id: 'networking-lab',
    title: 'Networking & Security Lab',
    category: 'Networking & Protocol Analysis',
    description:
      'Configured for network routing, switching, SNMP monitoring, Nmap port scanning, Cisco Packet Tracer topology simulation, and protocol analysis.',
    image: '/images/labs/networking-lab.jpg',
    tagline: 'SNMP Network Monitoring, Nmap Auditing & Gigabit Switching',
  },
  {
    id: 'cyber-security-lab',
    title: 'Cyber Security Operations Lab',
    category: 'Cyber Defense & Forensics',
    description:
      'Dedicated environment for ethical hacking concepts, vulnerability assessment (VAPT), digital forensics with Autopsy, packet inspection, and threat defense.',
    image: '/images/labs/cyber-security-lab.jpg',
    tagline: 'Dedicated Cyber Operations Setup & VAPT Toolchain',
  },
];

export const HARDWARE_CONFIG = [
  { id: 1, item: 'Processor', config: 'Intel Core i5 11th Gen 11400 (2.90 GHz)', qty: '40 Systems' },
  { id: 2, item: 'Motherboard', config: 'ASUS PRIME H510M-E', qty: '40 Nos' },
  { id: 3, item: 'Memory (RAM)', config: 'Crucial 8GB DDR4 2666 MHz', qty: '40 Nos' },
  { id: 4, item: 'Primary SSD Storage', config: 'EVM 128GB NVMe SSD', qty: '40 Nos' },
  { id: 5, item: 'Secondary HDD Storage', config: 'Blue Feather 500GB Hard Disk', qty: '40 Nos' },
  { id: 6, item: 'Display Monitor', config: 'Samsung 22" Full HD LED Monitor', qty: '40 Nos' },
  { id: 7, item: 'Keyboard & Mouse', config: 'Dell KB216 Multimedia KB & Optical Mouse', qty: '40 Sets' },
  { id: 8, item: 'Cabinet & Power Supply', config: 'Circle / Clairtek CT 541 + Mercury SMPS', qty: '40 Units' },
  { id: 9, item: 'Network Infrastructure', config: '24-Port Gigabit Switches & Enterprise Router', qty: '4 Units' },
  { id: 10, item: 'UPS Power Backup', config: '3KVA Online UPS System', qty: '2 Units' },
  { id: 11, item: 'Interactive Smart Projector', config: 'Epson Ultra HD Interactive Projector & Screen', qty: '2 Units' },
  { id: 12, item: 'Hardware Firewall Appliance', config: 'Sophos Next-Gen Enterprise Network Firewall', qty: '1 Unit' },
];

export const SOFTWARE_CONFIG = [
  { id: 1, software: 'Windows 11 Pro (64-bit)', version: '23H2 (x64)', purpose: 'Primary Operating System' },
  { id: 2, software: 'Visual Studio Code', version: 'v1.85+', purpose: 'IDE / Code Editor' },
  { id: 3, software: 'Python & IDLE', version: 'v3.7 32-bit / 3.x', purpose: 'Python Programming' },
  { id: 4, software: 'Nmap & Zenmap GUI', version: 'v7.9x', purpose: 'Network Audit & Scanner' },
  { id: 5, software: 'Wireshark', version: 'v4.x', purpose: 'Packet & Protocol Analysis' },
  { id: 6, software: 'Autopsy', version: 'v4.21.0', purpose: 'Digital Forensics & IR' },
  { id: 7, software: 'Cisco Packet Tracer', version: 'v8.x', purpose: 'Network Topology Simulation' },
  { id: 8, software: 'Oracle DB & SQL Command Line', version: '19c / XE', purpose: 'Database Management' },
  { id: 9, software: 'XAMPP & WampServer', version: 'v8.x', purpose: 'Apache, MySQL, PHP Stack' },
  { id: 10, software: 'Android Studio', version: 'Hedgehog / Latest', purpose: 'Mobile App Development' },
  { id: 11, software: 'R Programming Language', version: 'v4.2.1', purpose: 'Statistical Computing & Analytics' },
  { id: 12, software: 'Macrium Reflect & AOMEI', version: 'Backup & Deploy', purpose: 'Disk Imaging & System Recovery' },
];

export const LAB_FACILITIES = [
  {
    key: 'smart-class',
    title: 'Smart Classrooms',
    desc: 'Interactive Epson smart projector classrooms integrated with digital teaching resources.',
  },
  {
    key: 'workstations',
    title: '40 High-Spec Workstations',
    desc: 'Intel Core i5 11th Gen systems with NVMe SSDs and Full HD monitors for practical coursework.',
  },
  {
    key: 'internet',
    title: 'High-Speed LAN & Internet',
    desc: '24-port Gigabit switching infrastructure supporting lab exercises and collaborative projects.',
  },
  {
    key: 'power',
    title: 'Online UPS Backup',
    desc: 'Dual 3KVA online UPS systems ensuring uninterrupted practical lab sessions.',
  },
  {
    key: 'firewall',
    title: 'Enterprise Firewall & Security Tools',
    desc: 'Sophos hardware firewall alongside Wireshark, Nmap, Autopsy, and Cisco Packet Tracer.',
  },
  {
    key: 'support',
    title: 'Dedicated Lab Technical Support',
    desc: 'Full-time lab assistance ensuring well-maintained systems and smooth practical sessions.',
  },
];

export const STUDENT_PROJECTS_AREAS = [
  {
    title: 'Vulnerability Assessment & Network Auditing',
    domain: 'Network Security',
    tools: 'Nmap, Zenmap, Wireshark, SNMP',
    summary: 'Hands-on host discovery, port auditing, packet capture inspection, and network topology modeling.',
  },
  {
    title: 'Digital Forensics & Evidence Acquisition',
    domain: 'Cyber Forensics',
    tools: 'Autopsy, Disk Imaging, Log Analysis',
    summary: 'Disk imaging workflows, file recovery exercises, and structured incident investigation procedures.',
  },
  {
    title: 'Secure Web & Full-Stack Application Development',
    domain: 'Application Security',
    tools: 'React, PHP, MySQL, XAMPP, Input Validation',
    summary: 'Student-built department web portal and secure form/database engineering with prepared statements.',
  },
  {
    title: 'Automation Scripts & Cybersecurity Documentation',
    domain: 'Systems & Outreach',
    tools: 'Python, Batch Scripting, Department E-Magazine',
    summary: 'Practical BAT-file automation concepts, cyber hygiene guides, and student-authored security articles.',
  },
];

export const FEATURED_ACTIVITIES = [
  {
    title: 'Ethical Hacking Workshop',
    category: 'Technical Workshop',
    image: '/images/gallery images/hacking 2.jpeg',
    description: 'Practical sessions introducing ethical hacking fundamentals, reconnaissance, and defensive practices.',
  },
  {
    title: 'Cyber Crime Awareness Programme',
    category: 'Outreach & Awareness',
    image: '/images/gallery images/cyber crime1.jpeg',
    description: 'Interactive awareness programme educating participants on online safety, phishing prevention, and cyber laws.',
  },
  {
    title: 'Department Technical Exhibition',
    category: 'Student Showcase',
    image: '/images/gallery images/exhibition1.jpeg',
    description: 'Student-led demonstrations of security concepts, network architectures, and technology projects.',
  },
  {
    title: 'DigiLocker & Digital Literacy Workshop',
    category: 'Skill Development',
    image: '/images/gallery images/digilocker1.jpeg',
    description: 'Hands-on digital governance training empowering students with verified document management skills.',
  },
  {
    title: 'PTE & Communication Training',
    category: 'Career Readiness',
    image: '/images/gallery images/pte1.jpeg',
    description: 'Structured English proficiency and communication training supporting placements and higher education.',
  },
  {
    title: 'Freshers Day & Cultural Festivities',
    category: 'Campus Community',
    image: '/images/gallery images/freshers1.jpeg',
    description: 'Welcoming incoming cohorts alongside Pongal, Onam, and Teachers Day celebrations.',
  },
];

export const PUBLICATIONS = {
  featured: {
    id: 'vol-july-2026',
    edition: 'July 2026 Edition',
    title: 'Cyber Security Magazine – July 2026',
    subtitle: 'Department of Computer Science with Cyber Security – Official Magazine Edition',
    description:
      'This official edition brings together practical computer skills, cybersecurity awareness, BAT-file automation concepts, MS Office productivity shortcuts, computer memory measurements, cybercrime awareness, and student-written articles on emerging cybersecurity topics.',
    date: 'July 2026',
    pages: '60+ Pages',
    fileSize: '6.7 MB',
    editor: 'Faculty & Student Contributions',
    coverImage: '/magazine/frontpage.png',
    pdfUrl: '/magazine/Cyber Security Magazine - July 2026.pdf',
  },
};

export const ANNOUNCEMENTS = [
  {
    id: 'ann-1',
    tag: 'Admissions 2026–27',
    date: 'Academic Year 2026–27',
    title: 'B.Sc Computer Science (Cyber Security) Admissions Open',
    summary: 'Enquiries are open for the 2026–27 academic intake. Eligibility: 10+2 (Any Stream) with 55% aggregate.',
    to: '/contact',
    cta: 'Submit Enquiry',
  },
  {
    id: 'ann-2',
    tag: 'Publication',
    date: 'July 2026',
    title: 'Cyber Security Magazine – July 2026 Released',
    summary: 'Read the 60+ page official department publication featuring student cybersecurity articles, BAT concepts, and digital literacy guides.',
    to: '/magazine',
    cta: 'Read Magazine',
  },
  {
    id: 'ann-3',
    tag: 'Directory',
    date: '2022–2026 Cohorts',
    title: 'Updated Batch & Student Contributors Directory',
    summary: 'Browse student profiles across the 2022, 2023, 2024, and 2025 batches and explore the 2026 batch portal.',
    to: '/batch',
    cta: 'View Batches',
  },
];

export const AEO_FAQS = [
  {
    q: 'What is the Cyber Security Department at Erode Arts?',
    a: 'The Department of Computer Science with Cyber Security at Erode Arts and Science College (EASC), Erode, Tamil Nadu, is an undergraduate academic department dedicated to teaching foundational computer science alongside ethical hacking, network defense, digital forensics, and cryptography.',
  },
  {
    q: 'What courses are available in Cyber Security?',
    a: 'Erode Arts and Science College offers the 3-year full-time undergraduate degree B.Sc Computer Science (Cyber Security) across six semesters. Candidates who have completed 10+2 (HSC) in any stream with a minimum 55% aggregate are eligible.',
  },
  {
    q: 'What cybersecurity laboratories are available?',
    a: 'The department operates four specialized laboratories—Computer & Programming Lab I and II, Networking & Security Lab, and Cyber Security Operations Lab—equipped with 40 Intel Core i5 11th Gen systems, 24-port Gigabit switches, a Sophos next-gen hardware firewall, Epson interactive smart projectors, and dual 3KVA online UPS systems.',
  },
  {
    q: 'What practical training is provided?',
    a: 'Students receive hands-on laboratory training using Wireshark, Nmap, Zenmap, Autopsy Digital Forensics, and Cisco Packet Tracer, alongside Python, Oracle DB, Android Studio, and guided preparation for CEH, OSCP, and CompTIA Security+ certifications.',
  },
  {
    q: 'What are the career opportunities in Cyber Security?',
    a: 'Graduates of B.Sc Computer Science (Cyber Security) can pursue roles as Cyber Security Analysts, SOC (Security Operations Center) Analysts, Ethical Hackers / Penetration Testers, Digital Forensics Investigators, Network Security Engineers, and Information Security Specialists.',
  },
  {
    q: 'What are the department activities?',
    a: 'The department conducts Ethical Hacking workshops, Cyber Crime Awareness drives, DigiLocker literacy workshops, PTE communication training, technical exhibitions, guest lectures, and publishes the student-contributed Cyber Security Magazine.',
  },
  {
    q: 'Where is the Cyber Security Department located and how can students contact it?',
    a: 'The department is located at Erode Arts and Science College, Erode, Tamil Nadu – 638009, India. Prospective students and parents can use the Contact page form, call +91 8667316956, message via WhatsApp on +91 8667316956, or email cybersecurity@college.edu.',
  },
];

export const GALLERY_CATEGORIES = [
  'All',
  'Freshers Day',
  'Teachers Day',
  'Drug Awareness',
  'Hacking Workshop',
  'Cyber Crime Awareness',
  'Exhibition',
  'DigiLocker Workshop',
  'PTE Training',
  'Pongal Celebration',
  'Onam Celebration',
  'Other Events',
];

export const GALLERY_ITEMS = [
  { _id: '1', title: 'Freshers Day 2024 – Welcome Program', category: 'Freshers Day', image: '/images/gallery images/freshers1.jpeg' },
  { _id: '2', title: 'Freshers Day 2024 – Cultural Performance', category: 'Freshers Day', image: '/images/gallery images/freshers2ii.jpeg' },
  { _id: '3', title: 'Freshers Day 2024 – Group Photo', category: 'Freshers Day', image: '/images/gallery images/freshers2iii.jpeg' },
  { _id: '4', title: 'Freshers Day 2024 – Student Activities', category: 'Freshers Day', image: '/images/gallery images/freshers3.jpeg' },
  { _id: '5', title: 'Freshers Day 2024 – Ceremony', category: 'Freshers Day', image: '/images/gallery images/freshers4.jpeg' },
  { _id: '25', title: 'Freshers Day 2026 – Welcome Program', category: 'Freshers Day', image: '/images/banner/banner3.jpg' },
  { _id: '26', title: 'Freshers Day 2026 – Cultural Showcase', category: 'Freshers Day', image: '/images/banner/banner4.jpg' },
  { _id: '27', title: 'Freshers Day 2026 – Group Event', category: 'Freshers Day', image: '/images/banner/banner5.jpg' },
  { _id: '6', title: "Teachers' Day – Tribute Program", category: 'Teachers Day', image: '/images/gallery images/teachers day intro.jpeg' },
  { _id: '7', title: "Teachers' Day – Faculty Felicitation", category: 'Teachers Day', image: '/images/gallery images/teacher 1.jpeg' },
  { _id: '8', title: "Teachers' Day – Student Performances", category: 'Teachers Day', image: '/images/gallery images/teachers day 2.jpeg' },
  { _id: '9', title: "Teachers' Day – Group Celebration", category: 'Teachers Day', image: '/images/gallery images/teachersday 3.jpeg' },
  { _id: '10', title: 'Drug Awareness Drive – Seminar', category: 'Drug Awareness', image: '/images/gallery images/drug awareness1.jpeg' },
  { _id: '11', title: 'Drug Awareness Drive – Pledge Ceremony', category: 'Drug Awareness', image: '/images/gallery images/drug awareness2.jpeg' },
  { _id: '12', title: 'Drug Awareness Drive – Campaign', category: 'Drug Awareness', image: '/images/gallery images/drug awareness 4.jpeg' },
  { _id: '13', title: 'Hacking Workshop – Session 1', category: 'Hacking Workshop', image: '/images/gallery images/hacking 2.jpeg' },
  { _id: '14', title: 'Hacking Workshop – Participant Feedback', category: 'Hacking Workshop', image: '/images/gallery images/hacking feedback1.jpeg' },
  { _id: '15', title: 'Hacking Workshop – Expert Session', category: 'Hacking Workshop', image: '/images/gallery images/hacking feedback2.jpeg' },
  { _id: '16', title: 'Cyber Crime Awareness – Workshop', category: 'Cyber Crime Awareness', image: '/images/gallery images/cyber crime1.jpeg' },
  { _id: '17', title: 'Cyber Crime Awareness – Interactive Session', category: 'Cyber Crime Awareness', image: '/images/gallery images/cyber crime 2.jpeg' },
  { _id: '18', title: 'Department Technical Exhibition', category: 'Exhibition', image: '/images/gallery images/exhibition1.jpeg' },
  { _id: '19', title: 'DigiLocker Workshop', category: 'DigiLocker Workshop', image: '/images/gallery images/digilocker1.jpeg' },
  { _id: '20', title: 'PTE Training Program', category: 'PTE Training', image: '/images/gallery images/pte1.jpeg' },
  { _id: '21', title: 'Pongal Celebration', category: 'Pongal Celebration', image: '/images/gallery images/pongal2.jpeg' },
  { _id: '22', title: 'Pongal Celebration – Cultural Event', category: 'Pongal Celebration', image: '/images/gallery images/pongal3.jpeg' },
  { _id: '28', title: 'Onam Celebration – Pookkalam & Festivities', category: 'Onam Celebration', image: '/images/gallery images/onam1.jpeg' },
  { _id: '29', title: 'Onam Celebration – Cultural Performances', category: 'Onam Celebration', image: '/images/gallery images/onam2.jpeg' },
  { _id: '30', title: 'Onam Celebration – Department Festivities', category: 'Onam Celebration', image: '/images/gallery images/onam3.jpeg' },
  { _id: '31', title: 'Onam Celebration – Traditional Attire', category: 'Onam Celebration', image: '/images/gallery images/onam4.jpeg' },
  { _id: '23', title: 'Department Activities – Campus Session', category: 'Other Events', image: '/images/gallery images/extra1.jpeg' },
  { _id: '24', title: 'Department Activities – Student Engagement', category: 'Other Events', image: '/images/gallery images/extra2.jpeg' },
];
