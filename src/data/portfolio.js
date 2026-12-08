export const PERSONAL_INFO = {
  name: "Poorvik Kuthyala",
  firstName: "Poorvik",
  lastName: "Kuthyala",
  roles: ["Backend Developer", "AIML Engineer", "Competitive Programmer"],
  location: "Mangalore, India",
  email: "poorvik935@gmail.com",
  phone: "+91 88670 70511",
  phoneRaw: "+918867070511",
  website: "https://poorvikkuthyala.in",
  contactEndpoint:
    "https://script.google.com/macros/s/AKfycbwY28G8sShCLRd6zlfQX4OdGyzS4wtsWEO_7krZoqm5J7G6twwfkFNdbbod9xd_VUnwNQ/exec",
  socials: {
    github: "https://github.com/poorvikkg",
    linkedin: "https://www.linkedin.com/in/poorvik-kuthyala/",
    leetcode: "https://leetcode.com/u/Poorvikkg/",
    gfg: "https://www.geeksforgeeks.org/profile/poorvikkg?tab=overview",
  },
  about: [
    "I'm an AIML student who believes in building things that actually matter.",
    "I enjoy working on ideas from scratch, taking responsibility, and seeing them through to completion. For me, the process matters just as much as the result — understanding problems, thinking through solutions, and improving with every step.",
    "I value discipline, consistency, and clarity in the way I work. I'm always trying to grow — not just in technical skills, but in how I think, collaborate, and handle challenges.",
  ],
};

export const DSA_STATS = {
  metrics: [
    { label: "Total Problems Solved", value: 3000, suffix: "+", accent: "emerald" },
    { label: "LeetCode Solved", value: 2029, suffix: "+", accent: "amber" },
    { label: "GeeksforGeeks Solved", value: 520, suffix: "+", accent: "cyan" },
    { label: "LeetCode Contest Rating", value: 2129, suffix: " (Guardian)", accent: "violet" },
  ],
  gfgRank: "#1 Institute Rank",
  certificates: [
    {
      title: "TUF (TakeUForward) — Core CS & DSA",
      url: "https://takeuforward.org/verify-certificate?id=-g2x9f7K",
    },
    {
      title: "GeeksforGeeks — Tools & DevOps",
      url: "https://www.geeksforgeeks.org/certificate/488023270d7f44704cf064657b0a9ea3?utm_source=socials&utm_medium=cc_link",
    },
  ],
};

export const SKILL_CATEGORIES = [
  {
    title: "Backend & Systems",
    items: ["Node.js", "Express.js", "Spring Boot", "FastAPI", "REST APIs", "HLD / LLD"],
  },
  {
    title: "AI / Machine Learning",
    items: ["Deep Learning", "Computer Vision", "NLP", "RAG", "Digital Image Processing", "LangChain"],
  },
  {
    title: "Languages",
    items: ["C++", "Java", "Python", "JavaScript"],
  },
  {
    title: "Databases & Vector",
    items: ["MySQL", "PostgreSQL", "MongoDB", "Redis", "FAISS"],
  },
  {
    title: "Frontend",
    items: ["React", "Next.js", "HTML", "CSS", "JavaScript"],
  },
  {
    title: "Tools & Core CS",
    items: ["Docker", "Git", "GitHub", "Linux", "Postman", "OOP", "DBMS", "OS", "Networks"],
  },
];

export const PROJECTS = [
  {
    title: "Fixy",
    category: "Web & AI",
    description:
      "An AI-powered system architecture platform that automates high/low-level designs and analyzes codebases to identify performance bottlenecks.",
    features: [
      "Generates HLD and LLD from user requirements",
      "Analyzes existing codebases to identify bottlenecks",
      "Suggests scalability & performance improvements",
    ],
    tech: ["Next.js", "Node.js", "LangChain", "System Design"],
    github: "https://github.com/poorvikkg/fixy",
    live: "https://circuit-fixer.vercel.app/",
    accent: "from-emerald-500/20 to-cyan-500/20",
  },
  {
    title: "MadaDai",
    category: "AI / RAG",
    description:
      "A retrieval-augmented generation assistant for customer support that finds relevant information to help answer customer questions.",
    features: [],
    tech: [],
    github: "https://github.com/poorvikkg/madadai",
    accent: "from-violet-500/20 to-indigo-500/20",
  },
  {
    title: "Missing Person Detection System",
    category: "AI / ML",
    description:
      "A real-time AI system that detects and identifies missing individuals using CCTV video feeds and deep learning-based facial recognition.",
    features: [
      "Face detection from CCTV streams using RetinaFace",
      "Feature extraction using ArcFace for high-accuracy recognition",
      "Fast similarity search using FAISS vector database",
    ],
    tech: ["Python", "OpenCV", "RetinaFace", "ArcFace", "FAISS"],
    github: "https://github.com/poorvikkg/Major-project",
    accent: "from-violet-500/20 to-fuchsia-500/20",
  },
  {
    title: "MediCare",
    category: "AI / ML",
    description:
      "An accessible, voice-guided medicine reminder system built to help elderly patients manage medication regimens using camera-based pill verification.",
    features: [
      "Accessible high-contrast UI with large typography",
      "Voice assistant integration (TTS and voice input)",
      "Camera-based pill verification (OCR & color AI)",
    ],
    tech: ["Next.js", "Express.js", "Web Speech API", "AI/OCR"],
    github: "https://github.com/poorvikkg/medicine",
    live: "https://medicine-neon.vercel.app/login",
    accent: "from-cyan-500/20 to-blue-500/20",
  },
  {
    title: "Banking Backend System",
    category: "Web & Backend",
    description:
      "A backend-focused system simulating core banking operations with secure transaction handling and containerized scalability.",
    features: [
      "Account creation and management",
      "Deposit, withdrawal, and transaction processing",
      "Data validation and modular containerized design",
    ],
    tech: ["Node.js", "Express.js", "React", "PostgreSQL", "Docker"],
    github: "https://github.com/poorvikkg/wallet-backend",
    accent: "from-amber-500/20 to-orange-500/20",
  },
  {
    title: "Stock Management System",
    category: "Web & Backend",
    description:
      "A high-scale stock management system designed to handle inventory operations reliably as demand grows.",
    features: [],
    tech: [],
    github: "https://github.com/poorvikkg/stock",
    accent: "from-sky-500/20 to-indigo-500/20",
  },
  {
    title: "Hostel Laundry Management",
    category: "Web & Backend",
    description:
      "A full-stack application to manage hostel laundry operations, including booking, real-time tracking, and administration.",
    features: [
      "Laundry booking and scheduling system",
      "Order tracking with status updates",
      "Admin panel for managing multi-user requests",
    ],
    tech: ["Node.js", "Express.js", "React", "MySQL"],
    github: "https://github.com/poorvikkg/PBLFINAL",
    live: "https://pblfinal-frontend.onrender.com/",
    accent: "from-teal-500/20 to-emerald-500/20",
  },
  {
    title: "Blind Spot Detection System",
    category: "AI / ML",
    description:
      "A real-time computer vision system that detects vehicles and objects in blind spots to improve driving safety.",
    features: [
      "Real-time object detection from video/CCTV feed",
      "Detection of vehicles in blind spot regions using YOLO",
      "Alerts for potential collision risks",
    ],
    tech: ["Python", "OpenCV", "YOLO", "Computer Vision"],
    github: "https://github.com/poorvikkg/blind-spot",
    accent: "from-rose-500/20 to-orange-500/20",
  },
];

export const LEADERSHIP_AWARDS = [
  {
    title: "LeetCode Guardian — Competitive Programming",
    detail: "Achieved the prestigious Guardian badge on LeetCode (2129 rating), ranking in the top tier globally.",
    verify: "https://leetcode.com/u/Poorvikkg/",
  },
  {
    title: "Founder & President — College Technical Club",
    detail: "Organized coding events to foster a strong developer community on campus.",
    verify: "https://www.linkedin.com/posts/poorvik-kuthyala_nucleussjec-geeksforgeeks-ai-ugcPost-7438207865586270208-xdyE/?utm_source=share&utm_medium=member_desktop",
  },
  {
    title: "Campus Representative — GeeksforGeeks",
    detail: "Conducted technical seminars and actively promoted DSA resources to the student body.",
    verify: "https://www.linkedin.com/posts/poorvik-kuthyala_geeksforgeeks-campusmantri-leadership-share-7419045158551412736--Nku/?utm_source=share&utm_medium=member_desktop",
  },
  {
    title: "Rank #1 — Campus DSA",
    detail: "Secured the #1 institute rank across the entire campus in Data Structures & Algorithms.",
    verify: "https://www.geeksforgeeks.org/profile/poorvikkg?tab=overview",
  },
  {
    title: "1st Place — CP Contest (DevHost)",
    detail: "Secured 1st place at the Competitive Programming Contest organised by DevHost.",
  },
  {
    title: "Award Winner — Project-Based Learning",
    detail: "Recognized and awarded by the college for exceptional performance in project-based learning.",
    verify: "https://www.linkedin.com/posts/poorvik-kuthyala_thrilled-to-share-an-achievement-our-activity-7400552519090917376-udsJ?utm_source=share&utm_medium=member_desktop",
  },
];

export const EDUCATION = [
  {
    degree: "B.E. — AI & ML",
    period: "2023 — 2027",
    institution: "St Joseph Engineering College, Mangalore",
    details: "Pursuing B.E. in AI & ML with focus on deep learning, backend systems, and competitive programming.",
    score: "CGPA 8.52",
  },
  {
    degree: "PUC — Science (PCMB)",
    period: "2021 — 2023",
    institution: "St Philomena PU College, Puttur",
    details: "Completed pre-university education with Physics, Chemistry, Mathematics, and Biology.",
    score: "93%",
  },
  {
    degree: "SSLC — Secondary School",
    period: "2021",
    institution: "St Kuriakose English Medium School, Sullia",
    details: "Completed secondary school education with distinction.",
    score: "86%",
  },
];
