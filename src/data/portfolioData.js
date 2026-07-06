// Real Portfolio Data for Hafiz Muhammad Soban
import {
  FaHtml5, FaCss3Alt, FaJsSquare, FaPhp, FaDatabase, FaGitAlt, FaGithub, FaWordpress, FaReact, FaMobileAlt, FaBrain
} from 'react-icons/fa';
import { SiTailwindcss, SiFirebase, SiLaravel, SiElementor, SiShopify } from 'react-icons/si';

export const personalInfo = {
  name: "Hafiz Muhammad",
  lastName: "Soban",
  title: "Web & WordPress Developer",
  subtitle: "Turning ideas into scalable digital experiences, one project at a time.",
  availability: "WordPress Developer Intern at Bytecraft Technologies",
  resumeUrl: "assets/Hafiz-M.Soban.pdf",
  email: "sobanhashmani@gmail.com",
  phone: "+92 331 2655597",
  location: "Halari Memon Society, Gulzar-e-Hijri, Karachi, Pakistan",
  socials: [
    { name: "LinkedIn", url: "https://www.linkedin.com/in/soban-hashmani-a771b3333", icon: "FaLinkedin" },
    { name: "GitHub", url: "#", icon: "FaGithub" }, // GitHub coming soon
    { name: "Email", url: "mailto:sobanhashmani@gmail.com", icon: "FaEnvelope" }
  ],
  stats: [
    { value: "20+", label: "Websites Built in 2 Months" },
    { value: "2 Years", label: "Aptech Software Engineering" },
    { value: "100%", label: "Responsive Layout Focus" },
    { value: "6+", label: "Core Web Stack Expertise" }
  ],
  bio: "My journey into software engineering began with a curiosity about how digital systems function, which led me to enroll at Aptech in 2024 for a Two-Year Higher Diploma in Software Engineering. Over the course of my four-semester studies, I focused on building structured programming habits and creating responsive, user-first websites. Currently, I am working as a WordPress Developer Intern at Bytecraft Technologies. Over the last two months, I have built and customized more than 20 professional websites and Shopify e-commerce setups, aligning code with clients' design specifications. I am focused on expanding my programming skills to full-stack systems by studying React, Laravel, Flutter, and Firebase.",
  funFacts: [
    "Favorite Drink: Fueling late-night coding sessions with Chai ☕.",
    "Operating System: Windows enthusiast, but with a deep appreciation for macOS UI aesthetics.",
    "Development Preference: Backend logic combined with pixel-perfect Frontend engineering.",
    "Goal: Establishing an innovative technology house and software consultancy in Karachi.",
    "Work Philosophy: Build layouts that don't just look visually premium, but solve actual business challenges."
  ]
};

export const skills = {
  frontend: [
    { name: "HTML5", level: 80, icon: FaHtml5, color: "#E34F26" },
    { name: "CSS3", level: 80, icon: FaCss3Alt, color: "#1572B6" },
    { name: "JavaScript", level: 70, icon: FaJsSquare, color: "#F7DF1E" },
    { name: "React", level: 20, icon: FaReact, color: "#61DAFB" }
  ],
  backend: [
    { name: "PHP", level: 70, icon: FaPhp, color: "#777BB4" },
    { name: "Laravel", level: 70, icon: SiLaravel, color: "#FF2D20" },
    { name: "MySQL", level: 70, icon: FaDatabase, color: "#4479A1" }
  ],
  wordpress: [
    { name: "WordPress Core", level: 80, icon: FaWordpress, color: "#21759B" },
    { name: "Elementor Page Builder", level: 75, icon: SiElementor, color: "#92003B" },
    { name: "Shopify Storefronts", level: 70, icon: SiShopify, color: "#7AB55C" }
  ],
  mobile: [
    { name: "Flutter Mobile", level: 20, icon: FaMobileAlt, color: "#02569B" },
    { name: "Firebase Backend", level: 20, icon: SiFirebase, color: "#FFCA28" }
  ],
  tools: [
    { name: "Git Control", level: 50, icon: FaGitAlt, color: "#F05032" },
    { name: "GitHub Portals", level: 80, icon: FaGithub, color: "#FFFFFF" },
    { name: "AI Assisted Coding", level: 80, icon: FaBrain, color: "#A855F7" }
  ],
  softSkills: [
    "Problem Solving (70%)",
    "Technical Communication (65%)",
    "Creative Thinking",
    "Fast Learning",
    "Detail Oriented Coding",
    "Continuous Knowledge Pursuit"
  ]
};

export const services = [
  {
    id: "wp-dev",
    title: "WordPress Web Development",
    description: "Creating custom, clean-structured WordPress business platforms and personal web layouts.",
    details: "Focusing on optimized database parameters, theme customization, and client-centric designs.",
    icon: "FaWordpress"
  },
  {
    id: "elementor",
    title: "Elementor Website Customization",
    description: "Building responsive, modern landing layouts and multi-page configurations using Elementor page builders.",
    details: "Translating wireframe design layers into pixel-perfect pages with responsive layouts and fast load times.",
    icon: "FaPaintBrush"
  },
  {
    id: "shopify",
    title: "Shopify Store Development",
    description: "Assembling functional e-commerce storefronts, cart configurations, and online payment channels.",
    details: "Setting up navigation elements, product display blocks, inventory schemas, and custom shop pages.",
    icon: "FaCode"
  },
  {
    id: "responsive",
    title: "Responsive Web Design",
    description: "Auditing and fixing layout parameters across desktop viewports, mobile screens, and tablet grids.",
    details: "Applying clean media rules, grid elements, and fluid widths for uniform viewing environments.",
    icon: "FaMobile"
  },
  {
    id: "speed",
    title: "Speed Optimization & Maintenance",
    description: "Minimizing bundle resources, compressing image assets, and utilizing script caching systems.",
    details: "Improving website performance scores and setting up regular system updates to prevent technical breaks.",
    icon: "FaDatabase"
  }
];

export const timeline = [
  {
    id: "exp-1",
    type: "experience",
    role: "WordPress Developer Intern",
    company: "Bytecraft Technologies",
    duration: "May 2026 - Present",
    status: "Active",
    description: "Translating wireframes and business requirements into responsive sites.",
    achievements: [
      "Built and customized more than 20 professional WordPress websites and Shopify e-commerce storefronts.",
      "Optimized design responsiveness for viewing platforms (mobile, tablet, desktop).",
      "Worked closely with project requirements to create custom layouts using Elementor page builders."
    ]
  },
  {
    id: "edu-1",
    type: "education",
    role: "Two-Year Higher Diploma in Software Engineering",
    company: "Aptech Pakistan",
    duration: "2024 - 2026",
    status: "Completed",
    description: "Four semesters covering programming logic, database management, and system architecture.",
    achievements: [
      "Graduated with practical experience in frontend foundations and backend languages.",
      "Participated in Aptech academic events and collaborative programming hackathons.",
      "Focused projects on desktop design systems and relational database structures."
    ]
  }
];

export const certifications = [
  {
    id: "cert-1",
    title: "Techwiz 2024 Award",
    issuer: "Aptech Pakistan",
    issueDate: "2024",
    link: "#",
    badgeColor: "from-purple-500 to-indigo-500"
  },
  {
    id: "cert-2",
    title: "Techwiz 2025 Award",
    issuer: "Aptech Pakistan",
    issueDate: "2025",
    link: "#",
    badgeColor: "from-blue-500 to-cyan-400"
  }
];

export const testimonials = [
  {
    id: "test-1",
    name: "Faisal Naeem",
    role: "Senior Project Manager",
    company: "Bytecraft Technologies",
    quote: "Soban has shown outstanding drive during his internship. Managing the delivery of 20+ WordPress and Shopify websites in less than two months is a significant achievement. He has strong problem-solving skills.",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150"
  },
  {
    id: "test-2",
    name: "Aptech Evaluator",
    role: "Academic Project Lead",
    company: "Aptech Pakistan",
    quote: "Soban's project submissions during his Software Engineering Diploma program were notable for clean structures and technical alignment. He is a fast learner who applies academic patterns to practical code.",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150"
  }
];

export const projects = [
  {
    id: "proj-1",
    title: "Bytecraft Client Portfolio Showcase",
    category: "WordPress",
    description: "A compilation of professional business websites built with custom Elementor widgets, featuring fluid response grids and optimized speed scores.",
    details: "Built during my internship at Bytecraft Technologies. I transformed design drafts into active WordPress pages, keeping stylesheet sizes small and ensuring page loading speeds remain under 2 seconds.",
    features: [
      "Custom responsive media alignments",
      "Dynamic contact form triggers",
      "Optimized image compression settings",
      "Consistent cross-browser font structures"
    ],
    challenges: "Adapting complex client design layers without utilizing bloated plugins that slow down database response cycles.",
    solutions: "Utilized clean Elementor structures, coded direct CSS adjustments, and managed asset caching using system plugins.",
    tech: ["WordPress", "Elementor", "CSS3", "PHP", "MySQL"],
    duration: "2 Months",
    status: "Completed",
    github: "#",
    demo: "#",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&auto=format&fit=crop",
    screenshots: [
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600",
      "https://images.unsplash.com/photo-1522542550221-31fd19575a2d?w=600",
      "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=600"
    ]
  },
  {
    id: "proj-2",
    title: "Shopify E-Commerce Storefronts",
    category: "Web",
    description: "Functional Shopify setups built for direct clients, featuring custom product inventory tags and clear checkout configurations.",
    details: "Part of my freelance and internship output, these digital storefronts include full collection mappings, customized navigation layouts, and integrated shipping calculation plugins.",
    features: [
      "Responsive collections layout",
      "Clear product sorting filters",
      "Secure e-commerce checkout integration",
      "Custom brand typography settings"
    ],
    challenges: "Configuring a streamlined, high-speed user journey that guides visitors from landing banners to checkout forms efficiently.",
    solutions: "Customized premium liquid theme files, optimized visual inventory sizes, and simplified header menu items.",
    tech: ["Shopify Liquid", "CSS3", "JavaScript", "HTML5"],
    duration: "3 Weeks",
    status: "Completed",
    github: "#",
    demo: "#",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&auto=format&fit=crop",
    screenshots: [
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600",
      "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?w=600"
    ]
  },
  {
    id: "proj-3",
    title: "Aptech Software Engineering Capstone",
    category: "Web",
    description: "A multi-layered relational database application built with PHP, Laravel, and MySQL to log and manage academic records.",
    details: "Created as my academic diploma project at Aptech. Features user roles, audit trails, and automatic calculation of semester marks.",
    features: [
      "Secure backend authentication structures",
      "Laravel database seeders and schema migrations",
      "Responsive tables tracking records",
      "Dynamic performance graphs"
    ],
    challenges: "Safely connecting complex relational schema queries while avoiding page load delays.",
    solutions: "Utilized Eloquent model relationships, added targeted table indexes, and set up clear query restrictions.",
    tech: ["PHP", "Laravel", "MySQL", "CSS3", "HTML5", "Git"],
    duration: "6 Weeks",
    status: "Completed",
    github: "#",
    demo: "#",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&auto=format&fit=crop",
    screenshots: [
      "https://images.unsplash.com/photo-1518770660439-4636190af475?w=600",
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600"
    ]
  }
];
