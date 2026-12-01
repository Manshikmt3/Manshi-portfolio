export interface Skill {
  name: string;
  level: number; // proficiency mapping
  iconName: string;
}

export interface SkillCategory {
  category: string;
  skills: Skill[];
}

export interface Project {
  id: number;
  title: string;
  description: string;
  category: 'Frontend' | 'Backend' | 'Full Stack' | 'Mobile' | 'UI/UX';
  figmaUrl?: string;
  tags: string[];
  features: string[];
  image: string;
  liveUrl: string;
  githubUrl: string;
}

export interface Experience {
  id: number;
  role: string;
  company: string;
  duration: string;
  description: string[];
  logoText: string;
  techUsed: string[];
}

export interface EducationItem {
  id: number;
  degree: string;
  institution: string;
  duration: string;
  grade: string;
}

export interface CertificationItem {
  id: number;
  title: string;
  issuer: string;
  status: string;
  expectedCompletion?: string;
  description: string[];
  skills: string[];
  iconName?: string;
}

export interface AchievementItem {
  id: number;
  title: string;
  description: string;
  category: 'Competition' | 'Ambassador' | 'Leadership' | 'Volunteer';
}

export const personalInfo = {
  name: "MANSHI KUMAWAT",
  title: "Frontend Developer & UI/UX Designer",
  summary: "Frontend Developer and B.Tech Computer Science graduate with hands-on experience building responsive, scalable, and user-focused web applications using React, Next.js, TypeScript, HTML, CSS, and JavaScript. Skilled in UI development, API integration, performance optimization, and responsive design, with a strong focus on delivering seamless user experiences.",
  resumeUrl: "https://drive.google.com/file/d/1o4k6lVlsfcu9y0jRgLIiA2edme454JGB/view?usp=sharing",
  email: "manshikumawat13@gmail.com",
  phone: "+91 9887188479",
  location: "Jaipur, Rajasthan",
  socials: {
    github: "https://github.com/Manshikmt3",
    linkedin: "https://www.linkedin.com/in/manshi-kumawat-90b92130a/",
    portfolio: "https://manshikumawat.dev"
  }
};

export const skillCategories: SkillCategory[] = [
  {
    category: "Frontend",
    skills: [
      { name: "React.js", level: 95, iconName: "SiReact" },
      { name: "Next.js", level: 90, iconName: "SiNextdotjs" },
      { name: "Angular", level: 80, iconName: "SiAngular" },
      { name: "Tailwind CSS", level: 95, iconName: "SiTailwindcss" },
      { name: "Bootstrap", level: 85, iconName: "SiBootstrap" },
      { name: "HTML5", level: 95, iconName: "SiHtml5" },
      { name: "CSS3", level: 95, iconName: "SiCss3" }
    ]
  },
  {
    category: "Backend",
    skills: [
      { name: "Node.js", level: 85, iconName: "SiNodedotjs" },
      { name: "Express.js", level: 80, iconName: "SiExpress" }
    ]
  },
  {
    category: "Languages",
    skills: [
      { name: "JavaScript", level: 95, iconName: "SiJavascript" },
      { name: "TypeScript", level: 90, iconName: "SiTypescript" },
      { name: "C", level: 75, iconName: "SiC" },
      { name: "C++", level: 80, iconName: "SiCplusplus" }
    ]
  },
  {
    category: "Database",
    skills: [
      { name: "Supabase", level: 85, iconName: "SiSupabase" },
      { name: "Prisma ORM", level: 85, iconName: "SiPrisma" }
    ]
  },
  {
    category: "UI/UX",
    skills: [
      { name: "Figma", level: 90, iconName: "SiFigma" },
      { name: "Photoshop", level: 75, iconName: "SiAdobephotoshop" },
      { name: "Canva", level: 85, iconName: "SiCanva" },
      { name: "Wireframing", level: 85, iconName: "FiLayers" },
      { name: "Prototyping", level: 85, iconName: "FiSliders" },
      { name: "UI/UX Principles", level: 90, iconName: "FiLayout" },
      { name: "Responsive Web Design", level: 95, iconName: "FiSmartphone" }
    ]
  },
  {
    category: "Tools",
    skills: [
      { name: "Git", level: 90, iconName: "SiGit" },
      { name: "GitHub", level: 95, iconName: "SiGithub" },
      { name: "Clerk", level: 85, iconName: "SiClerk" },
      { name: "JWT", level: 80, iconName: "SiJsonwebtokens" },
      { name: "Chrome DevTools", level: 90, iconName: "SiGooglechrome" },
      { name: "UI Testing", level: 85, iconName: "FiCheckSquare" },
      { name: "Debugging", level: 90, iconName: "FiAlertTriangle" }
    ]
  },
  {
    category: "Platforms",
    skills: [
      { name: "Vercel", level: 90, iconName: "SiVercel" },
      { name: "Supabase Platform", level: 85, iconName: "SiSupabase" }
    ]
  }
];

export const experiences: Experience[] = [
  {
    id: 1,
    role: "Frontend Intern",
    company: "TRODEC (Innov Business Solutions Pvt. Ltd.)",
    duration: "January 2026 – March 2026",
    description: [
      "Built responsive web interfaces using React.js, Next.js, and Tailwind CSS, ensuring cross-browser compatibility and mobile-first design.",
      "Enhanced UI/UX for web applications through usability improvements, resulting in more intuitive and accessible user experiences.",
      "Developed reusable, scalable frontend components using a component-based architecture to improve development efficiency.",
      "Performed systematic testing and debugging to identify UI defects and optimize frontend performance."
    ],
    logoText: "TR",
    techUsed: ["React.js", "Next.js", "Tailwind CSS", "UI Testing", "Debugging"]
  },
  {
    id: 2,
    role: "Web Development Intern",
    company: "Apexplanet Software Pvt. Ltd.",
    duration: "July 2025 – August 2025",
    description: [
      "Built responsive web pages from UI designs using HTML5, CSS3, and JavaScript with cross-browser compatibility.",
      "Implemented DOM manipulation and REST API integration for dynamic, data-driven content.",
      "Performed frontend testing and debugging, improving UI quality and responsiveness across devices."
    ],
    logoText: "AP",
    techUsed: ["HTML5", "CSS3", "JavaScript", "REST API", "DOM Manipulation"]
  }
];

export const projects: Project[] = [
  {
    id: 1,
    title: "Pocket AI — Smart Finance Management Platform",
    description: "A smart finance tracking utility designed to optimize monetary logs using modern frontend frameworks and real-time backend synchronization.",
    category: "Full Stack",
    tags: ["Next.js", "Tailwind CSS", "Prisma", "Supabase", "Clerk"],
    features: [
      "Built responsive, component-based frontend interfaces in React with real-time data display via Supabase.",
      "Implemented secure authentication and role-based user flows using Clerk with JWT-protected routes and ARIA accessibility standards.",
      "Optimized performance through lazy loading, code splitting, and responsive design patterns across all device sizes."
    ],
    image: "/home.png",
    liveUrl: "https://pocket-ai-pink.vercel.app/",
    githubUrl: "https://github.com/Manshikmt3/POCKET-AI"
  },
  
    {
    id: 2,
    title: "BugMaffia — Code Review & Analysis Platform",
    description: "A code intelligence tool that reviews source code to surface bugs, optimization issues, and readability improvements.",
    category: "Full Stack",
    tags: ["Next.js", "Tailwind CSS", "Vercel"], 
    features: [
      "Built a code review workflow that identifies bugs, optimization opportunities, and readability improvements with server-side API integration.",
      "Designed a dashboard tracking total reviews, successful reviews (quality score of 8 or higher), critical issues, and average code quality.",
      "Organized the platform into dedicated modules for code review, code explanation, library analysis, and session-based review history."
    ],
    image: "/bugmaffia.png", 
    liveUrl: "https://bugmaffia.vercel.app/",
    githubUrl: "https://github.com/Manshikmt3/BugMaffia" 
},
  {
    id: 3,
    title:"Personal Portfolio — Modern React Portfolio",
    description:  "A premium developer portfolio built with React, Tailwind CSS, Framer Motion, and GSAP to showcase my frontend development journey, UI/UX designs, professional experience, and featured projects through immersive animations and modern interactions.",
    category: "Frontend",
    tags: ["React.js", "JavaScript", "CSS3", "Framer Motion", "GSAP", "Responsive Design",
  "UI/UX"],
    features: [
       "Built an interactive portfolio with advanced GSAP and Framer Motion animations, smooth scrolling, and engaging micro-interactions.",
       "Highlighted projects, internships, technical skills, achievements, and Figma UI designs through a clean, responsive, and accessible interface.",
       "Implemented reusable React components, responsive layouts, and performance optimization to deliver a fast, scalable, and production-ready web experience."
],
    image: "/portfolio.png",
    liveUrl: "https://manshi-portfolio-six.vercel.app/",
    githubUrl: "https://github.com/Manshikmt3/Manshi-portfolio"
  },
  {
    id: 4,
    title: "Blinkit Admin Dashboard — UI/UX Design",
    description: "Designed a modern admin dashboard for a Blinkit-inspired grocery delivery platform in Figma, focusing on usability, visual hierarchy, and efficient data management. Created a clean and scalable interface for monitoring business analytics, managing orders, tracking inventory, and overseeing customer activity.",
    category: "UI/UX",
    tags: ["Figma", "UI Design", "Prototyping", "Wireframing", "Components", "Auto Layout"],
    features: [
      "Designed responsive dashboard layouts with analytics, order management, inventory, and customer management screens.",
      "Built a reusable design system using components, Auto Layout, color styles, and typography for consistency.",
      "Created interactive high-fidelity prototypes with intuitive navigation and smooth user flows.",
      "Focused on accessibility, spacing, and modern dashboard design principles to deliver a professional user experience."
    ],
    image: "./blinkit.webp",
    liveUrl: "https://www.figma.com/community",
    githubUrl: "https://github.com/Manshikmt3",
    figmaUrl: "https://www.figma.com/proto/LrxCQmzo2gNEX4HH6Xdljq/manshi-kumawat?node-id=355-100&viewport=-29%2C-2760%2C0.79&t=MeLwTlTfzUVdSaMI-1&scaling=contain&content-scaling=fixed&page-id=37%3A4"
  },
  {
    id: 5,
    title: "DentalCare — Dental Clinic Website UI Design",
    description: "A modern and user-friendly dental clinic website designed in Figma, focused on creating a seamless patient experience through intuitive navigation, clean layouts, and accessible healthcare-focused interfaces.",
    category: "UI/UX",
    tags: ["Figma", "UI Design", "Prototyping", "Wireframing", "Components", "Auto Layout", "Design System"],
    features: [
      "Designed a complete dental clinic website including Home, About, Services, Doctors, Testimonials, Contact, and Appointment Booking pages with a clean and patient-friendly interface.",
      "Created a reusable design system using Auto Layout, components, typography styles, color tokens, and interactive UI elements to maintain consistency across the website.",
      "Built high-fidelity responsive prototypes with intuitive navigation, clear call-to-action sections, and modern healthcare-focused user experience principles." 
    ],
    image: "./Dental.png",
    liveUrl: "https://www.figma.com/community",
    githubUrl: "https://github.com/Manshikmt3",
    figmaUrl: "https://www.figma.com/proto/LrxCQmzo2gNEX4HH6Xdljq/manshi-kumawat?page-id=162%3A2&node-id=493-12&viewport=151%2C-1073%2C0.66&t=n8SWKaAVMoprKMxg-1&scaling=min-zoom&content-scaling=fixed"
  }
];

export const educationList: EducationItem[] = [
  {
    id: 1,
    degree: "B.Tech in Computer Science & Engineering",
    institution: "Bikaner Technical University",
    duration: "2022 – 2026",
    grade: "CGPA: 8.72 / 10"
  },
  {
    id: 2,
    degree: "Senior Secondary (R.B.S.E)",
    institution: "Krishna S S Sr Sec School, Kalwar, Jaipur",
    duration: "2020 – 2021",
    grade: "Percentage: 96.80%"
  }
];

export const achievementsList: AchievementItem[] = [
  {
    id: 1,
    title: "National Entrepreneurship Challenge Finalist",
    description: "Reached the final stage at E-Cell IIT Bombay, competing against over 10,000 participants nationwide.",
    category: "Competition"
  },
  {
    id: 2,
    title: "Smart India Hackathon (SIH) Winner",
    description: "Winner of College-level Smart India Hackathon showing full-stack web development abilities under strict time and resource constraints.",
    category: "Competition"
  },
  {
    id: 3,
    title: "Google Student Ambassador 2025",
    description: "Campus Ambassador representing Google Developer Group (GDG) at Gurugram University.",
    category: "Ambassador"
  },
  {
    id: 4,
    title: "President, SAC BTU",
    description: "Served as SAC President. Head of Social Media for E-Cell & Training and Placement Cell at Bikaner Technical University.",
    category: "Leadership"
  },
  {
    id: 5,
    title: "Conference Volunteer & Coordinator",
    description: "Volunteer at RAM Conference 2024 and National Conference on Industrial Minerals and Ceramics 2025.",
    category: "Volunteer"
  }
];

export const certificationsList: CertificationItem[] = [
  {
    id: 1,
    title: "Advanced Certificate Course (ACC) in High Performance Computing (HPC)",
    issuer: "CDAC, Mumbai (Juhu)",
    status: "In Progress",
    expectedCompletion: "Expected Completion: December 2026",
    description: [
      "Pursuing specialized training in Linux system administration, computer networking fundamentals, and HPC infrastructure concepts.",
      "Gaining hands-on exposure to shell scripting, network protocols, and system-level configuration in a high-performance computing environment."
    ],
    skills: [
      "Linux System Administration",
      "Shell Scripting",
      "Computer Networking",
      "HPC Infrastructure",
      "System-Level Configuration"
    ],
    iconName: "FiCpu"
  }
];
