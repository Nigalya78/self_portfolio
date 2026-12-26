// Edit your details here. Every section of the site reads from this file.

export const profile = {
  name: "Nigalya V",
  headline: "I build software that small businesses run on.",
  intro:
    "AI and Data Science student in Coimbatore, working in Java, Python and TypeScript. My projects include a jewellery stock system in active use and two live client websites.",
  location: "Coimbatore, Tamil Nadu, India",
  seeking: "Pre-final year. Open to software development internships.",
  phone: "+91 98422 99978",
  phoneHref: "tel:+919842299978",
  email: "nigalya1414@gmail.com",
  resume: "/Nigalya_V_Resume.pdf",
  links: [
    { label: "GitHub", href: "https://github.com/Nigalya78" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/nigalya-v-630a11370" },
    { label: "LeetCode", href: "https://leetcode.com/u/Nigalya_V/" },
  ],
};

// The numbers a recruiter sees first. Keep them in step with the sections below.
export const highlights = [
  { value: "8.48", label: "CGPA, B.Tech AI and Data Science" },
  { value: "277", label: "LeetCode problems solved" },
  { value: "2", label: "live client websites, built with a teammate" },
  { value: "1st", label: "place, inter-collegiate Vibe Coding Competition" },
];

export type Project = {
  name: string;
  kind: string;
  date: string;
  summary: string;
  points: string[];
  stack: string[];
  link?: { label: string; href: string };
  image?: { src: string; alt: string; width: number; height: number };
};

export const projects: Project[] = [
  {
    name: "ChainTrack",
    kind: "Jewellery inventory system",
    date: "Dec 2026",
    summary:
      "A web and mobile app that replaced paper registers at a jewellery business. It follows raw material through labour and finishing to stock and sales.",
    points: [
      "Stock changes run inside database transactions, so a half-saved entry can't leave the numbers wrong.",
      "Accounts are protected by JWT sign-in, lockout after repeated failed attempts, and device session control.",
      "The whole app works in English and Tamil.",
    ],
    stack: ["Next.js", "TypeScript", "React Native", "PostgreSQL", "Prisma", "Auth.js"],
    link: { label: "View code on GitHub", href: "https://github.com/Nigalya78/chaintrack" },
    image: { src: "/projects/chaintrack.jpg", alt: "ChainTrack sign-in screen with English and Tamil options", width: 778, height: 555 },
  },
  {
    name: "Raghul Delights",
    kind: "Online store for a client",
    date: "Oct 2026",
    summary:
      "A live shop for traditional snacks, millet laddus and podis. Built together with a teammate.",
    points: [
      "Pack sizes with their own prices, combo offers, wishlist and order tracking.",
      "Razorpay for payments and Shiprocket for delivery.",
    ],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Razorpay", "Shiprocket"],
    link: { label: "Visit raghuldelights.in", href: "https://www.raghuldelights.in" },
    image: { src: "/projects/raghul-delights.jpg", alt: "Raghul Delights home page", width: 1368, height: 850 },
  },
  {
    name: "Au Emerald",
    kind: "Jewellery website for a client",
    date: "Jun 2026",
    summary:
      "A live catalogue site for a South Indian jeweller in Adelaide, Australia. Built together with a teammate.",
    points: [
      "An admin panel where the shop adds and edits products and uploads photos.",
      "Visitors browse collections and enquire on WhatsApp.",
    ],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "NextAuth.js", "Cloudflare R2"],
    link: { label: "Visit auemerald.com.au", href: "https://www.auemerald.com.au" },
    image: { src: "/projects/au-emerald.jpg", alt: "Au Emerald home page", width: 1368, height: 850 },
  },
  {
    name: "InstaPilot",
    kind: "Seller management platform",
    date: "Nov 2026",
    summary:
      "A platform for Instagram sellers to manage customers, products, orders and inventory. It grew out of the chat-to-order converter from my internship.",
    points: ["Each seller's data is kept separate from every other seller's."],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Gemini API"],
  },
  {
    name: "BioNode",
    kind: "College project",
    date: "Sept 2026",
    summary: "A clinical trial management platform with a Spring Boot API, a React front end and MySQL.",
    points: [],
    stack: ["Java", "Spring Boot", "React", "MySQL"],
  },
];

export const experience = {
  company: "Sporada Secure India Private Limited",
  role: "Python Developer Intern",
  date: "Oct 2026",
  points: [
    "Developed an AI chat-to-order converter that turns chat messages into structured orders, using Python and LLMs.",
    "Built REST APIs with FastAPI to connect AI and backend features with frontend applications.",
    "Implemented semantic search for RAG-based chatbots with Sentence Transformers and vector databases.",
  ],
};

export const skills = [
  { group: "Languages", items: "Java, Python, C++, TypeScript" },
  { group: "Computer science", items: "Data structures and algorithms, OOP, operating systems, DBMS, complexity analysis" },
  { group: "Frameworks", items: "Spring Boot, FastAPI, Next.js, React, React Native, Tailwind CSS" },
  { group: "Data and tools", items: "SQL, MySQL, PostgreSQL, vector databases, Prisma, REST APIs, Git, GitHub" },
  { group: "AI", items: "LLMs, RAG, prompt engineering, semantic search, Sentence Transformers" },
];

export const education = [
  { title: "B.Tech in Artificial Intelligence and Data Science", place: "Sri Krishna College of Technology, Coimbatore", note: "CGPA 8.48", date: "2024 to 2028" },
  { title: "Higher Secondary", place: "KPM Matriculation Higher Secondary School, Coimbatore", note: "92.8%", date: "2024" },
];

export const recognition = [
  { title: "First place, inter-collegiate Vibe Coding Competition", place: "Coimbatore Institute of Technology" },
  { title: "277 LeetCode problems solved", place: "In Java, C++ and MySQL" },
  { title: "Applied Accelerated Artificial Intelligence, Elite + Gold", place: "IIT Guwahati, Oct 2026" },
  { title: "Disaster Recovery and Build Back Better, Elite + Silver", place: "IIT Roorkee, Apr 2026" },
  { title: "Cloud Computing", place: "IIT Kharagpur, Oct 2025" },
];
