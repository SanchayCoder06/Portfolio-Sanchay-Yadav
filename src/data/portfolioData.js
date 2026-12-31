export const profile = {
  name: "Sanchay Manoj Yadav",
  email: "sanchaymyadav@gmail.com",
  phone: "+91-8850031613",
  education: "B.Tech Computer Science, VIT",
  expectedGraduation: "July 2027",
  cgpa: "8.92",
  resume: "/Sanchay_Yadav_Resume_ATS.pdf",
};

export const stats = [
  { value: "8.92", label: "CGPA" },
  { value: "5", label: "projects built" },
  { value: "1", label: "Azure certification" },
  { value: "1", label: "storybook written" },
  { value: "6", label: "certifications" },
];

export const education = [
  {
    degree: "B.Tech in Computer Science and Engineering",
    school: "Vellore Institute of Technology",
    detail: "CGPA 8.92",
    date: "Expected July 2027",
  },
  {
    degree: "HSC (Class 12)",
    school: "Pace Junior Science College",
    detail: "79%",
    date: "June 2023",
  },
  {
    degree: "CBSE (Class 10)",
    school: "Poddar Brio International School",
    detail: "88.4%",
    date: "May 2021",
  },
];

export const skills = [
  {
    category: "Core CS",
    skills: ["Data Structures & Algorithms", "OOP", "DBMS", "Operating Systems", "Computer Networks"],
  },
  {
    category: "Programming",
    skills: ["Java (Core & Advanced)", "Python", "C++", "JavaScript", "SQL", "HTML5", "CSS3"],
  },
  {
    category: "AI / ML",
    skills: ["TensorFlow", "Keras", "scikit-learn", "CNNs", "Random Forest", "Grad-CAM", "Gemini API", "Ollama", "Prompt Engineering", "OpenCV", "NumPy", "Pandas"],
  },
  {
    category: "Web",
    skills: ["React", "Next.js", "Node.js", "Express", "FastAPI", "Spring Boot", "REST APIs", "Tailwind CSS", "Streamlit"],
  },
  {
    category: "Cloud & Databases",
    skills: ["AWS", "Azure", "PostgreSQL", "MySQL", "MongoDB", "Redis"],
  },
  {
    category: "Tools",
    skills: ["Git", "GitHub", "Docker", "Celery", "Vercel", "Postman", "Power BI", "Figma", "Android Development"],
  },
];

export const projects = [
  {
    number: "01",
    title: "AgriGuard",
    subtitle: "Crop Disease Detection",
    description:
      "A practical crop-health assistant that turns a leaf photo into a clear diagnosis and next steps for farmers.",
    stack: ["Python", "TensorFlow", "OpenCV", "Streamlit"],
    result: "94.6% validation accuracy",
    bullets: [
      "Validated on 17,500+ unseen leaf images across 38 classes and 14 crop species.",
      "Grad-CAM highlights infected areas; treatment advice is available in English and Hindi with a downloadable PDF report.",
      "Connects each diagnosis to 700+ Krishi Vigyan Kendras and live weather-based spread risk.",
    ],
    live: "https://agrigrid.streamlit.app/",
    code: "https://github.com/SanchayCoder06/CROP-DISEASE-DETECTION-USING-MACHINE-LEARNING-",
    tone: "lime",
  },
  {
    number: "02",
    title: "Open Bell",
    subtitle: "AI Trading Journal & Behavior Analytics",
    description:
      "A trade journal built to make the numbers—and the habits behind them—easier to understand.",
    stack: ["Python", "FastAPI", "Next.js", "PostgreSQL", "scikit-learn", "Docker", "Redis / Celery"],
    result: "9 automated tests passing",
    bullets: [
      "Import Zerodha or Groww trade files to calculate FIFO-matched P&L, win rate, profit factor, max drawdown and an equity curve.",
      "Flags revenge trading, over-leveraging and over-trading; a Random Forest estimates each trade's win probability.",
      "A local Ollama AI coach answers questions using the trader's own statistics.",
    ],
    live: "https://open-bell.vercel.app/",
    code: "https://github.com/SanchayCoder06/OpenBell",
    tone: "blue",
  },
  {
    number: "03",
    title: "Bola Marathi",
    subtitle: "AI-Assisted Language Learning",
    description:
      "A friendly Marathi learning app pairing instant AI support with a habit-building review loop.",
    stack: ["JavaScript", "Gemini API", "Vercel", "PWA"],
    result: "6 serverless AI endpoints",
    bullets: [
      "AI feedback for grammar correction, doubt solving, translation and assessment.",
      "SM-2 spaced repetition brings less familiar words back at scheduled intervals.",
    ],
    code: "https://github.com/SanchayCoder06/Bola-Marathi",
    tone: "violet",
  },
  {
    number: "04",
    title: "Professional Lyricist Website",
    subtitle: "A creative portfolio built for songs, albums & achievements",
    description:
      "A MERN-stack website showcasing a lyricist's work, with dynamic content and social integration.",
    stack: ["MongoDB", "Express", "React", "Node.js"],
    result: "MERN portfolio",
    bullets: [
      "Brings songs, albums and achievements together in one personal destination.",
      "Dynamic content and social integration keep the creative work easy to explore.",
    ],
    live: "https://manojyadavportfolio.vercel.app/",
    code: "https://github.com/SanchayCoder06/Manoj-Yadav-Portfolio",
    tone: "rose",
  },
  {
    number: "05",
    title: "Library Management System",
    subtitle: "Student Seat & Payment Tracking",
    description:
      "An admin-focused web app for managing student seat assignments, recording payments, and tracking outstanding dues.",
    stack: ["React", "JavaScript", "Node.js", "Express.js"],
    result: "Admin seat & dues management",
    bullets: [
      "Admin tools for assigning and managing student seats.",
      "Payment tracking makes outstanding student dues easy to review.",
      "React frontend with a Node.js and Express backend.",
    ],
    tone: "violet",
  },
];

export const certifications = [
  { name: "MERN Full Stack", issuer: "Ethnus", mark: "01", image: "/certificates/mern.jpg", link: "https://www.linkedin.com/in/sanchay-yadav-778abb27b/overlay/Certifications/3168715/treasury/?profileId=ACoAAERUMYwBl7X88v-pySAL9dGVlaspIAm9wIs" },
  { name: "Azure Data Fundamentals", issuer: "Microsoft", mark: "02", image: "/certificates/azure.jpg", link: "https://www.linkedin.com/in/sanchay-yadav-778abb27b/overlay/Certifications/1274751850/treasury/?profileId=ACoAAERUMYwBl7X88v-pySAL9dGVlaspIAm9wIs" },
  { name: "Introduction to Machine Learning", issuer: "NPTEL · Elite", mark: "03", image: "/certificates/nptel.jpg", link: "https://www.linkedin.com/in/sanchay-yadav-778abb27b/overlay/Certifications/484041253/treasury/?profileId=ACoAAERUMYwBl7X88v-pySAL9dGVlaspIAm9wIs" },
  { name: "The Bits and Bytes of Computer Networking", issuer: "Google", mark: "04", image: "/certificates/bits-and-bytes.jpg", link: "https://www.linkedin.com/in/sanchay-yadav-778abb27b/overlay/Certifications/1530718795/treasury/?profileId=ACoAAERUMYwBl7X88v-pySAL9dGVlaspIAm9wIs" },
  { name: "Fundamentals of Digital Marketing", issuer: "Google", mark: "05", image: "/certificates/digital-marketing.jpg", link: "https://www.linkedin.com/in/sanchay-yadav-778abb27b/overlay/Certifications/485013504/treasury/?profileId=ACoAAERUMYwBl7X88v-pySAL9dGVlaspIAm9wIs" },
  { name: "Deloitte Data Analytics Job Simulation", issuer: "Deloitte · Forage", mark: "06", image: "/certificates/deloitte-forage.jpg", link: "https://www.linkedin.com/in/sanchay-yadav-778abb27b/recent-activity/all/" },
];

export const activities = [
  "Participated in multiple hackathons, including Smart India Hackathon (SIH)",
  "Social Lead, Techno Mech Club",
  "Visited T-Hub and attended a prototyping workshop at T-Works, Hyderabad",
  "Arduino & Robotics workshop, Pune",
];

export const socials = [
  { name: "GitHub", href: "https://github.com/SanchayCoder06", color: "text-slate-100", glow: "hover:shadow-slate-400/25" },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/sanchay-yadav-778abb27b/", color: "text-sky-400", glow: "hover:shadow-sky-400/25" },
  { name: "LeetCode", href: "#", color: "text-amber-400", glow: "hover:shadow-amber-400/25" },
  { name: "X", href: "https://x.com/sanchay_y06", color: "text-slate-100", glow: "hover:shadow-slate-100/20" },
  { name: "Instagram", href: "https://www.instagram.com/y_sanchay06?igsh=MXVucDdsbGV1dTFuYw==", color: "text-pink-400", glow: "hover:shadow-pink-400/25" },
  { name: "Wattpad", href: "#", color: "text-orange-400", glow: "hover:shadow-orange-400/25" },
];
