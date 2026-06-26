export interface College {
  name: string;
  location: string;
}

export interface Resource {
  name: string;
  url: string;
}

export interface CourseDetails {
  name: string;
  slug: string;
  image?: string;
  icon?: string;
  description: string;
  about: string;
  eligibility: string;
  departments: string[];
  admissionProcess: string;
  totalColleges: string | number;
  topColleges: College[];
  careerOpportunities: string[];
  officialResources: Resource[];
  themeColor: {
    gradient: string;
    primary: string;
    lightBg: string;
    border: string;
    badge: string;
    iconBg: string;
  };
}

export const courses: CourseDetails[] = [
  {
    name: "Engineering",
    slug: "engineering",
    image: "/images/eng.jpg",
    icon: "⚙️",
    description: "Build innovative technology, hardware, infrastructure, and software solutions.",
    about: "Engineering is the structured application of scientific, mathematical, economic, social, and practical knowledge in order to design, build, maintain, and improve structures, machines, devices, systems, materials, and processes. It encompasses a broad range of more specialized fields of engineering, each with a more specific emphasis on particular areas of applied mathematics, applied science, and types of application.",
    eligibility: "10+2 with Physics, Chemistry, and Mathematics (PCM) as core subjects, with a minimum aggregate of 50-60% from a recognized educational board.",
    departments: [
      "Computer Science & Engineering",
      "Mechanical Engineering",
      "Civil Engineering",
      "Electrical & Electronics Engineering",
      "Electronics & Communication Engineering",
      "Chemical Engineering",
      "Aerospace & Aeronautical Engineering",
      "Data Science & Artificial Intelligence"
    ],
    admissionProcess: "Admission is primarily determined by national or state-level entrance examinations. Key exams include JEE Main and JEE Advanced (for IITs/NITs), BITSAT (for BITS), VITEEE, or state-specific centralized counselling committees.",
    totalColleges: "4,500+",
    topColleges: [
      { name: "IIT Bombay", location: "Mumbai, Maharashtra" },
      { name: "IIT Delhi", location: "New Delhi, Delhi" },
      { name: "BITS Pilani", location: "Pilani, Rajasthan" },
      { name: "NIT Trichy", location: "Tiruchirappalli, Tamil Nadu" },
      { name: "VIT University", location: "Vellore, Tamil Nadu" }
    ],
    careerOpportunities: [
      "Software Developer / Engineer",
      "Data Scientist",
      "Mechanical Systems Engineer",
      "Structural & Civil Engineer",
      "Electrical Design Specialist",
      "Chemical Process Engineer",
      "Aerospace Technology Researcher",
      "Product Manager"
    ],
    officialResources: [
      { name: "JoSAA Counseling Portal", url: "https://josaa.nic.in" },
      { name: "JEE Main Official Website", url: "https://jeemain.nta.ac.in" }
    ],
    themeColor: {
      gradient: "from-blue-600 via-indigo-600 to-violet-600",
      primary: "text-indigo-600 dark:text-indigo-400",
      lightBg: "bg-indigo-50/50 dark:bg-indigo-950/20",
      border: "border-indigo-100 dark:border-indigo-900/40",
      badge: "bg-indigo-100 text-indigo-800 dark:bg-indigo-900/60 dark:text-indigo-300",
      iconBg: "bg-indigo-600"
    }
  },
  {
    name: "Medical",
    slug: "medical",
    image: "/images/med.jpg",
    icon: "🩺",
    description: "Pursue a career in healthcare, life-saving clinical practice, and patient care.",
    about: "Medical and clinical science is dedicated to diagnosing, treating, and preventing illnesses and injuries. It is a highly respected and rigorous field of study that encompasses general medicine, dental surgery, indigenous medicine systems, nursing, and pharmaceutical sciences. Medical professionals play a central role in maintaining global health standards and advancing clinical research.",
    eligibility: "10+2 with Physics, Chemistry, Biology/Biotechnology (PCB) and English as core subjects, with a minimum of 50% aggregate marks for the general category.",
    departments: [
      "Bachelor of Medicine & Bachelor of Surgery (MBBS)",
      "Bachelor of Dental Surgery (BDS)",
      "Bachelor of Ayurvedic Medicine & Surgery (BAMS)",
      "Bachelor of Homeopathic Medicine & Surgery (BHMS)",
      "Bachelor of Physiotherapy (BPT)",
      "B.Sc. Nursing",
      "Bachelor of Pharmacy (B.Pharm)"
    ],
    admissionProcess: "Admission requires qualifying for the National Eligibility cum Entrance Test (NEET-UG). Seats are allocated through the Medical Counselling Committee (MCC) for All India Quota (15%) and respective state counselling bodies for State Quota (85%).",
    totalColleges: "1,800+",
    topColleges: [
      { name: "AIIMS", location: "New Delhi, Delhi" },
      { name: "Christian Medical College (CMC)", location: "Vellore, Tamil Nadu" },
      { name: "Armed Forces Medical College (AFMC)", location: "Pune, Maharashtra" },
      { name: "Maulana Azad Medical College", location: "New Delhi, Delhi" },
      { name: "JIPMER", location: "Puducherry" }
    ],
    careerOpportunities: [
      "General Physician",
      "Specialist Surgeon (Cardio, Neuro, Ortho)",
      "Clinical Dentist",
      "Medical Research Scientist",
      "Hospital & Healthcare Administrator",
      "Pharmacotherapist",
      "Public Health Consultant"
    ],
    officialResources: [
      { name: "Medical Counselling Committee (MCC)", url: "https://mcc.nic.in" },
      { name: "NTA NEET UG Portal", url: "https://neet.nta.nic.in" }
    ],
    themeColor: {
      gradient: "from-rose-600 via-pink-600 to-red-600",
      primary: "text-rose-600 dark:text-rose-400",
      lightBg: "bg-rose-50/50 dark:bg-rose-950/20",
      border: "border-rose-100 dark:border-rose-900/40",
      badge: "bg-rose-100 text-rose-800 dark:bg-rose-900/60 dark:text-rose-300",
      iconBg: "bg-rose-600"
    }
  },
  {
    name: "Commerce",
    slug: "commerce",
    image: "/images/com.jpg",
    icon: "💼",
    description: "Master business administration, accounting, corporate finance, and accounting skills.",
    about: "Commerce is the study of trade, business, and financial transactions, alongside the wider economy. It equips students with analytical, financial, managerial, and entrepreneurial skills necessary to run organizations, audit records, manage wealth, and understand consumer markets. It bridges theory with practical industry case studies.",
    eligibility: "10+2 in any stream (Science, Commerce, or Arts, preferably Commerce with Mathematics or Economics) with a minimum aggregate of 50-60% marks.",
    departments: [
      "B.Com (General / Honors)",
      "Bachelor of Business Administration (BBA)",
      "Chartered Accountancy (CA Pathway)",
      "Company Secretaryship (CS Pathway)",
      "Cost & Management Accountancy (CMA)",
      "Financial Analysis (CFA Prep)",
      "B.Com in Actuarial Studies"
    ],
    admissionProcess: "Admissions are based either on merit (10+2 board percentages) or national examinations like the Common University Entrance Test (CUET) for central universities, followed by institutional counselling.",
    totalColleges: "6,000+",
    topColleges: [
      { name: "Shri Ram College of Commerce (SRCC)", location: "Delhi University, Delhi" },
      { name: "Lady Shri Ram College for Women (LSR)", location: "Delhi University, Delhi" },
      { name: "Loyola College", location: "Chennai, Tamil Nadu" },
      { name: "St. Xavier's College", location: "Mumbai, Maharashtra" },
      { name: "Christ University", location: "Bengaluru, Karnataka" }
    ],
    careerOpportunities: [
      "Chartered Accountant (CA)",
      "Investment Banking Analyst",
      "Corporate Financial Advisor",
      "Tax Consultant & Auditor",
      "Business Operations Manager",
      "Company Secretary (CS)",
      "Financial Risk Manager",
      "Start-up Founder / Entrepreneur"
    ],
    officialResources: [
      { name: "Institute of Chartered Accountants of India (ICAI)", url: "https://www.icai.org" },
      { name: "CUET UG Admission Portal", url: "https://cuetug.ntaonline.in" }
    ],
    themeColor: {
      gradient: "from-amber-500 via-orange-600 to-yellow-600",
      primary: "text-amber-600 dark:text-amber-400",
      lightBg: "bg-amber-50/50 dark:bg-amber-950/20",
      border: "border-amber-100 dark:border-amber-900/40",
      badge: "bg-amber-100 text-amber-800 dark:bg-amber-900/60 dark:text-amber-300",
      iconBg: "bg-amber-600"
    }
  },
  {
    name: "Hotel Management",
    slug: "hotel-management",
    icon: "🏨",
    description: "Explore the global hospitality sector, guest services, culinary arts, and tourism.",
    about: "Hotel and Hospitality Management covers the core aspects of running service industries, including hotel operations, resort administration, catering services, cruise ships, front office operations, house keeping, event planning, and food & beverage services. It focuses heavily on soft skills, guest relations, and multicultural communications.",
    eligibility: "10+2 pass in any stream (Science, Commerce, or Arts) with English as a compulsory subject, with a minimum aggregate of 45-50% marks.",
    departments: [
      "B.Sc. in Hospitality & Hotel Administration",
      "Bachelor of Hotel Management (BHM)",
      "Diploma in Food Production & Culinary Arts",
      "Front Office & Guest Relations Management",
      "Housekeeping & Facilities Administration",
      "Food & Beverage Service Management"
    ],
    admissionProcess: "Primarily through national entrance exams such as the NCHMCT JEE (National Council for Hotel Management Joint Entrance Exam), followed by centralized seat allocation counselling rounds.",
    totalColleges: "2,400+",
    topColleges: [
      { name: "IHM Pusa", location: "New Delhi, Delhi" },
      { name: "IHM Mumbai", location: "Mumbai, Maharashtra" },
      { name: "Welcomgroup Graduate School (WGSHA)", location: "Manipal, Karnataka" },
      { name: "IHM Bangalore", location: "Bengaluru, Karnataka" },
      { name: "Oberoi Centre of Learning & Development (OCLD)", location: "New Delhi, Delhi" }
    ],
    careerOpportunities: [
      "Hotel & Resort General Manager",
      "Executive Chef / Kitchen Manager",
      "Front Office Manager",
      "Event & Banquet Planner",
      "Cruise Ship Hospitality Executive",
      "Aviation Cabin Crew",
      "Customer Relations Executive"
    ],
    officialResources: [
      { name: "NCHMCT Official Portal", url: "https://nchmct.info" },
      { name: "NTA NCHM JEE Exam Portal", url: "https://exams.nta.ac.in/NCHM/" }
    ],
    themeColor: {
      gradient: "from-purple-600 via-fuchsia-600 to-pink-600",
      primary: "text-purple-600 dark:text-purple-400",
      lightBg: "bg-purple-50/50 dark:bg-purple-950/20",
      border: "border-purple-100 dark:border-purple-900/40",
      badge: "bg-purple-100 text-purple-800 dark:bg-purple-900/60 dark:text-purple-300",
      iconBg: "bg-purple-600"
    }
  },
  {
    name: "Agriculture",
    slug: "agriculture",
    image: "/images/ag.jpg",
    icon: "🌾",
    description: "Understand crop science, horticulture, forestry, and sustainable farming systems.",
    about: "Agricultural Sciences deal with the study of agricultural technology, crop breeding, soil chemistry, plant genetics, agricultural engineering, food safety, and animal husbandry. As food security and environmental conservation become critical, this stream integrates molecular biology and digital technology with traditional farming systems.",
    eligibility: "10+2 with Science stream (Physics, Chemistry, Biology/Mathematics, or Agriculture) with a minimum of 50% aggregate marks.",
    departments: [
      "B.Sc. (Hons) Agriculture",
      "B.Sc. (Hons) Horticulture",
      "B.Tech. Agricultural Engineering",
      "B.Sc. (Hons) Forestry",
      "Soil Science & Agronomy",
      "Plant Breeding, Genetics & Pathology",
      "Agricultural Entomology & Economics"
    ],
    admissionProcess: "Admission is conducted through the ICAR AIEEA (All India Entrance Examination for Admission) administered by NTA, or via state-level agricultural university entrance tests.",
    totalColleges: "600+",
    topColleges: [
      { name: "Indian Agricultural Research Institute (IARI)", location: "New Delhi, Delhi" },
      { name: "Punjab Agricultural University (PAU)", location: "Ludhiana, Punjab" },
      { name: "Tamil Nadu Agricultural University (TNAU)", location: "Coimbatore, Tamil Nadu" },
      { name: "G.B. Pant University of Agriculture", location: "Pantnagar, Uttarakhand" },
      { name: "CCS Haryana Agricultural University", location: "Hisar, Haryana" }
    ],
    careerOpportunities: [
      "Agricultural Development Officer (ADO)",
      "Commercial Farm Operations Manager",
      "Soil Conservation Specialist",
      "Food Safety Inspector",
      "Plant Breeding Geneticist",
      "Agronomist & Fertilizer Consultant",
      "Agri-Business Banker & Consultant"
    ],
    officialResources: [
      { name: "Indian Council of Agricultural Research (ICAR)", url: "https://icar.org.in" },
      { name: "NTA ICAR Admission Exam Portal", url: "https://exams.nta.ac.in/ICAR/" }
    ],
    themeColor: {
      gradient: "from-emerald-600 via-green-600 to-teal-600",
      primary: "text-emerald-600 dark:text-emerald-400",
      lightBg: "bg-emerald-50/50 dark:bg-emerald-950/20",
      border: "border-emerald-100 dark:border-emerald-900/40",
      badge: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-300",
      iconBg: "bg-emerald-600"
    }
  },
  {
    name: "Law",
    slug: "law",
    image: "/images/la.jpg",
    icon: "⚖️",
    description: "Explore legal frameworks, corporate law, public policy, and the judicial system.",
    about: "Legal studies focus on the systems of rules and regulations that a country or community uses to regulate the actions of its members. Integrated Law programs (such as B.A. LL.B. or B.B.A. LL.B.) allow students to combine a foundational undergraduate degree with professional law training, preparing them for litigation, corporate counsel, and public service.",
    eligibility: "10+2 in any stream (Science, Commerce, or Arts) with a minimum of 45% aggregate marks (40% for SC/ST candidates).",
    departments: [
      "Integrated B.A. LL.B. (5 Years)",
      "Integrated B.B.A. LL.B. (5 Years)",
      "Integrated B.Com. LL.B. (5 Years)",
      "Corporate & Commercial Law",
      "Criminal Law & Forensics",
      "Intellectual Property Law (IPL)",
      "Constitutional & Human Rights Law"
    ],
    admissionProcess: "Admission to national law universities is determined by the Common Law Admission Test (CLAT) or AILET (for NLU Delhi). Private institutions and state colleges accept LSAT India or state CET scores.",
    totalColleges: "1,500+",
    topColleges: [
      { name: "National Law School of India University (NLSIU)", location: "Bengaluru, Karnataka" },
      { name: "National Law University (NLU)", location: "New Delhi, Delhi" },
      { name: "NALSAR University of Law", location: "Hyderabad, Telangana" },
      { name: "The West Bengal National University of Juridical Sciences (NUJS)", location: "Kolkata, West Bengal" },
      { name: "Symbiosis Law School", location: "Pune, Maharashtra" }
    ],
    careerOpportunities: [
      "Litigating Advocate / Trial Lawyer",
      "Corporate Legal Counsel",
      "Judicial Officer / Magistrate",
      "Legal Analyst & Researcher",
      "Public Prosecutor / State Counsel",
      "Legal Journalist & Editor",
      "Alternative Dispute Resolution (ADR) Specialist"
    ],
    officialResources: [
      { name: "Consortium of NLUs (CLAT)", url: "https://consortiumofnlus.ac.in" },
      { name: "Bar Council of India (BCI)", url: "http://www.barcouncilofindia.org" }
    ],
    themeColor: {
      gradient: "from-slate-700 via-zinc-800 to-neutral-900",
      primary: "text-slate-700 dark:text-slate-300",
      lightBg: "bg-slate-100/50 dark:bg-zinc-800/20",
      border: "border-slate-200 dark:border-zinc-700/40",
      badge: "bg-slate-200 text-slate-800 dark:bg-zinc-800 dark:text-zinc-300",
      iconBg: "bg-slate-700"
    }
  },
  {
    name: "Arts",
    slug: "arts",
    icon: "🎨",
    description: "Express creativity and analyze society through humanities, languages, and fine arts.",
    about: "Arts and Humanities studies emphasize analytical thinking, creative writing, historical contexts, psychological insights, and aesthetic design. By studying literature, sociology, fine arts, economics, or political science, students build structural understandings of human civilizations, preparing them for highly versatile career fields.",
    eligibility: "10+2 pass in any stream (Arts, Science, or Commerce) from a recognized board, requiring a minimum aggregate of 45-50% marks.",
    departments: [
      "B.A. English Literature",
      "B.A. Political Science & International Relations",
      "B.A. Psychology & Behavioral Science",
      "B.A. Sociology & Anthropology",
      "B.A. Economics",
      "Bachelor of Fine Arts (BFA)",
      "B.A. Journalism & Mass Communication"
    ],
    admissionProcess: "Largely merit-based (board percentage cut-offs) or through entrance tests such as the Common University Entrance Test (CUET) for central and state universities.",
    totalColleges: "8,000+",
    topColleges: [
      { name: "St. Stephen's College", location: "Delhi University, Delhi" },
      { name: "Lady Shri Ram College for Women (LSR)", location: "Delhi University, Delhi" },
      { name: "Loyola College", location: "Chennai, Tamil Nadu" },
      { name: "St. Xavier's College", location: "Kolkata, West Bengal" },
      { name: "Miranda House", location: "Delhi University, Delhi" }
    ],
    careerOpportunities: [
      "Civil Services Officer (IAS / IPS / IFS)",
      "Clinical Counselor / Psychologist",
      "Journalist, News Editor or Writer",
      "Content & Copy Strategist",
      "Human Resources Generalist",
      "Public Relations (PR) Specialist",
      "Social Activist & NGO Coordinator"
    ],
    officialResources: [
      { name: "CUET UG Admission Portal", url: "https://cuetug.ntaonline.in" },
      { name: "University Grants Commission (UGC)", url: "https://www.ugc.gov.in" }
    ],
    themeColor: {
      gradient: "from-violet-600 via-purple-600 to-fuchsia-600",
      primary: "text-violet-600 dark:text-violet-400",
      lightBg: "bg-violet-50/50 dark:bg-violet-950/20",
      border: "border-violet-100 dark:border-violet-900/40",
      badge: "bg-violet-100 text-violet-800 dark:bg-violet-900/60 dark:text-violet-300",
      iconBg: "bg-violet-600"
    }
  },
  {
    name: "Science",
    slug: "science",
    icon: "🔬",
    description: "Conduct research, study life sciences, mathematics, computer science, and physics.",
    about: "Science disciplines involve structured observation, experimentation, and critical reasoning of the natural and physical world. Ranging from astrophysics and molecular chemistry to statistics and computer systems, pure and applied sciences build the baseline foundation for global industrial R&D, environmental policy, and numerical computation.",
    eligibility: "10+2 with Science stream (Physics, Chemistry, Mathematics/Biology) with a minimum aggregate of 50-60% in core subjects.",
    departments: [
      "B.Sc. Physics / Astrophysics",
      "B.Sc. Chemistry / Biochemistry",
      "B.Sc. Mathematics & Statistics",
      "B.Sc. Biotechnology & Microbiology",
      "B.Sc. Computer Science & Artificial Intelligence",
      "B.Sc. Environmental & Climate Sciences",
      "BS-MS Dual Degree (Research Program)"
    ],
    admissionProcess: "Admission is merit-based or through national tests like the Common University Entrance Test (CUET) or the IISER Aptitude Test (IAT) for scientific research institutes (IISERs and IISc).",
    totalColleges: "5,000+",
    topColleges: [
      { name: "Indian Institute of Science (IISc)", location: "Bengaluru, Karnataka" },
      { name: "Miranda House", location: "Delhi University, Delhi" },
      { name: "Hindu College", location: "Delhi University, Delhi" },
      { name: "St. Stephen's College", location: "Delhi University, Delhi" },
      { name: "Loyola College", location: "Chennai, Tamil Nadu" }
    ],
    careerOpportunities: [
      "Scientific Research Officer (R&D)",
      "Laboratory Analyst & Quality Manager",
      "Data Scientist & Numerical Programmer",
      "Academic Professor & Lecturer",
      "Clinical Trial Bio-technologist",
      "Statistical Analyst",
      "Environment and Energy Consultant"
    ],
    officialResources: [
      { name: "IISER Admissions Portal", url: "https://iiseradmission.in" },
      { name: "CUET UG Admission Portal", url: "https://cuetug.ntaonline.in" }
    ],
    themeColor: {
      gradient: "from-cyan-600 via-sky-600 to-blue-600",
      primary: "text-cyan-600 dark:text-cyan-400",
      lightBg: "bg-cyan-50/50 dark:bg-cyan-950/20",
      border: "border-cyan-100 dark:border-cyan-900/40",
      badge: "bg-cyan-100 text-cyan-800 dark:bg-cyan-900/60 dark:text-cyan-300",
      iconBg: "bg-cyan-600"
    }
  },
  {
    name: "Fisheries",
    slug: "fisheries",
    image: "/images/fis.jpg",
    icon: "🐟",
    description: "Manage marine aquaculture, aquatic health, fish farming, and marine biology.",
    about: "Fisheries Science is an multidisciplinary academic study of aquatic ecosystems, aquaculture management, fish genetics, processing technology, fisheries economics, and marine engineering. As global populations increase, sustainable fisheries management and aquaculture production are critical in maintaining seafood supply chains and conservation.",
    eligibility: "10+2 with Science stream (Physics, Chemistry, and Biology/Biotechnology) with a minimum aggregate of 50% marks in core subjects.",
    departments: [
      "Bachelor of Fisheries Science (B.F.Sc.)",
      "Aquaculture & Fish Breeding Systems",
      "Fisheries Resource & Catchment Management",
      "Aquatic Animal Health & Disease Control",
      "Fish Processing & Post-Harvest Technology",
      "Fisheries Engineering & Marine Crafts"
    ],
    admissionProcess: "Admission is conducted through the ICAR AIEEA (All India Entrance Examination) or via state-level joint entrance tests (CETs) specific to professional veterinary and fisheries universities.",
    totalColleges: "124",
    topColleges: [
      { name: "ICAR-Central Institute of Fisheries Education (CIFE)", location: "Mumbai, Maharashtra" },
      { name: "College of Fisheries", location: "Mangalore, Karnataka" },
      { name: "Kerala University of Fisheries & Ocean Studies (KUFOS)", location: "Kochi, Kerala" },
      { name: "Faculty of Fishery Sciences (WBUAFS)", location: "Kolkata, West Bengal" },
      { name: "College of Fisheries (TNJFU)", location: "Tuticorin, Tamil Nadu" }
    ],
    careerOpportunities: [
      "Fisheries Development Officer (FDO)",
      "Commercial Aquaculture Farm Manager",
      "Fish Processing Plant Quality Manager",
      "Fisheries Extension Officer (State Govt)",
      "Marine Biologist & Coastal Surveyor",
      "Hatchery Operations Manager",
      "Aquarium & Ornamental Fish Curator"
    ],
    officialResources: [
      { name: "ICAR Official Website", url: "https://icar.org.in" },
      { name: "CIFNET Training & Admission Portal", url: "https://cifnet.gov.in" }
    ],
    themeColor: {
      gradient: "from-teal-600 via-cyan-600 to-blue-500",
      primary: "text-teal-600 dark:text-teal-400",
      lightBg: "bg-teal-50/50 dark:bg-teal-950/20",
      border: "border-teal-100 dark:border-teal-900/40",
      badge: "bg-teal-100 text-teal-800 dark:bg-teal-900/60 dark:text-teal-300",
      iconBg: "bg-teal-600"
    }
  }
];