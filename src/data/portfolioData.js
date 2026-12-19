// Real Portfolio Data for Hafiz Muhammad Soban
import {
  FaHtml5, FaCss3Alt, FaJsSquare, FaPhp, FaDatabase, FaGitAlt, FaGithub, FaWordpress, FaReact, FaMobileAlt, FaBrain
} from 'react-icons/fa';
import { SiTailwindcss, SiFirebase, SiLaravel, SiElementor, SiShopify } from 'react-icons/si';
import southernAlohaImg from '../assets/projects/southern-aloha.jpg';
import anthonyFloresImg from '../assets/projects/anthony-flores.jpg';
import sylexStoriesImg from '../assets/projects/sylex-stories.jpg';
import personalizedGiftsImg from '../assets/projects/personalized-gifts.jpg';
import jeanPierreRealtyImg from '../assets/projects/jean-pierre-realty.jpg';
import ohiriShopImg from '../assets/projects/ohiri-shop.jpg';
import pthdWellnessImg from '../assets/projects/pthd-wellness.jpg';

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
    { value: "40+", label: "Websites Built" },
    { value: "1.5+ Years", label: "Professional Experience" },
    { value: "100%", label: "Responsive Layout Focus" }
  ],
  bio: "I'm Soban, a web developer who pays attention to the details clients usually notice only when they go wrong: a layout that breaks on mobile, a page that loads slowly, an admin panel nobody can figure out. I build websites that look sharp, work properly, and are easy to manage after launch.",
  bioSecondary: "My foundation is hands-on client work. At ARK Digital, I grew from intern to junior developer, customizing 40+ WordPress and Elementor websites to match real client requirements. Today I work as a Junior CMS Developer at Nexcody, while completing my Software Engineering diploma at Aptech, which keeps expanding what I can build with PHP, Laravel, and Flutter. If you have a project to launch or a site that needs fixing, send it over and I'll help you find the right approach.",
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
    id: "exp-3",
    type: "experience",
    role: "Junior CMS Developer",
    company: "Nexcody",
    duration: "Oct 2026 - Present",
    status: "Active",
    description: "Developing and managing custom WordPress and Shopify CMS solutions for client brands and e-commerce businesses.",
    achievements: [
      "Building responsive, conversion-focused WordPress and Shopify websites tailored to client requirements.",
      "Customizing themes, templates, and CMS workflows for streamlined content and store management.",
      "Ensuring cross-browser compatibility, mobile responsiveness, and fast page performance."
    ]
  },
  {
    id: "exp-1",
    type: "experience",
    role: "Junior Web Developer (Promoted from Intern)",
    company: "Bytecraft Technologies",
    duration: "May 2025 - Oct 2026",
    status: "Completed",
    description: "Started as a WordPress Developer Intern (May 2025 – Oct 2025) and was promoted to Junior Web Developer (Oct 2025 – Oct 2026), taking ownership of client website builds and e-commerce deliveries.",
    achievements: [
      "Internship (May 2025 – Oct 2025): Built and customized responsive WordPress and Shopify websites using Elementor and clean CSS.",
      "Junior Web Developer (Oct 2025 – Oct 2026): Led end-to-end client website builds, WooCommerce setups, and Shopify storefront deliveries.",
      "Collaborated with project leads on UI polish, speed optimization, and cross-device QA."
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
    id: "wp-southern-aloha",
    title: "Southern Aloha",
    category: "WordPress",
    type: "Coastal Lifestyle & Apparel E-Commerce",
    description: "A full-featured WordPress & WooCommerce storefront blending Southern hospitality with Aloha coastal lifestyle collections, apparel catalogs, and brand storytelling.",
    details: "Designed and customized a vibrant, conversion-focused WordPress e-commerce platform for Southern Aloha. Features curated lifestyle collections, interactive product grids, chapter storytelling sections, and responsive mobile shopping.",
    features: [
      "Custom WooCommerce product & collection grids",
      "Responsive hero & lifestyle storytelling sections",
      "Interactive category filtering and quick-shop flows",
      "Mobile-first checkout and newsletter integration"
    ],
    challenges: "Balancing rich, full-bleed coastal photography and multiple product collections while keeping page load times fast.",
    solutions: "Optimized media assets, structured clean Elementor layouts, and streamlined WooCommerce scripts for smooth browsing.",
    tech: ["WordPress", "WooCommerce", "Elementor", "CSS3", "Responsive Design"],
    duration: "Client Project",
    status: "Completed",
    demo: "https://southernaloha.org/",
    image: southernAlohaImg,
    screenshots: [southernAlohaImg]
  },
  {
    id: "wp-anthony-flores",
    title: "Anthony D. Flores (Libera Nos)",
    category: "WordPress",
    type: "Author, Educator & Speaker Platform",
    description: "An editorial WordPress website for author and speaker Anthony D. Flores showcasing his book catalog, articles, reader reviews, video/audio media, and newsletter.",
    details: "Built a refined, literary-inspired WordPress site for Anthony D. Flores. Highlights featured novels including Lazarus Rising, Eyes of Payne, and South of Grace alongside an editorial blog and speaking inquiry hub.",
    features: [
      "Custom book showcase & purchase links",
      "Editorial articles & blog publishing layout",
      "Reader reviews and Watch & Listen media section",
      "Newsletter signup (The Flores Dispatch) & contact flow"
    ],
    challenges: "Organizing a large volume of books, articles, reviews, and speaking engagements into a clean, easy-to-navigate editorial hierarchy.",
    solutions: "Crafted modular Elementor sections with balanced serif/sans-serif typography and clear visual spacing.",
    tech: ["WordPress", "Elementor", "Custom CSS", "Responsive Design"],
    duration: "Client Project",
    status: "Completed",
    demo: "https://anthonydflores.com/",
    image: anthonyFloresImg,
    screenshots: [anthonyFloresImg]
  },
  {
    id: "wp-sylex-stories",
    title: "Sylex Stories",
    category: "WordPress",
    type: "Book Publishing Agency",
    description: "A high-converting WordPress agency website for Sylex Stories featuring a 4-step publishing journey, featured book portfolio, author metrics, testimonials, and FAQs.",
    details: "Developed a polished, trust-building WordPress platform for Sylex Stories to guide authors from manuscript to published book. Includes a step-by-step timeline, author success stats, and interactive FAQ accordions.",
    features: [
      "4-step visual publishing journey timeline",
      "Featured books showcase & credibility badges",
      "Author testimonials and key metrics counter strip",
      "Interactive FAQ accordion & consultation CTA"
    ],
    challenges: "Communicating a multi-stage publishing workflow clearly while maintaining a luxury editorial aesthetic.",
    solutions: "Used alternating step layouts, high-contrast navy and gold accents, and concise conversion-focused CTAs.",
    tech: ["WordPress", "Elementor", "CSS3", "UI/UX Design"],
    duration: "Client Project",
    status: "Completed",
    demo: "https://sylexstories.com/",
    image: sylexStoriesImg,
    screenshots: [sylexStoriesImg]
  },
  {
    id: "wp-personalized-gifts",
    title: "Personalized Gifts & Custom Keepsakes",
    category: "WordPress",
    type: "Custom Gift & Keepsake Store",
    description: "A boutique WordPress & WooCommerce store for personalized gifts, featuring curated collections like Flight Crew, Travel & Adventure, and Shop by Occasion.",
    details: "Built an inviting, category-rich e-commerce storefront tailored for custom keepsakes and occasion-based gifting. Features clean collection cards, occasion filters, and seamless product discovery.",
    features: [
      "Curated gift collections & occasion-based browsing",
      "Custom WooCommerce product cards with category badges",
      "Warm, cohesive brand palette and typography",
      "Fully responsive shopping experience across devices"
    ],
    challenges: "Making dozens of gift categories and custom product types easy to browse without overwhelming shoppers.",
    solutions: "Structured the homepage around clear visual collection blocks and 'Shop by Occasion' grids.",
    tech: ["WordPress", "WooCommerce", "Elementor", "CSS3"],
    duration: "Client Project",
    status: "Completed",
    demo: "https://ivory-mink-923753.hostingersite.com/",
    image: personalizedGiftsImg,
    screenshots: [personalizedGiftsImg]
  },
  {
    id: "wp-jean-pierre-realty",
    title: "Jean Pierre Realty (JPR)",
    category: "WordPress",
    type: "Chicago Real Estate Agency",
    description: "A luxury real estate WordPress website for Chicago-based Jean Pierre Realty featuring property search, featured listings, service tabs, client testimonials, and lead capture.",
    details: "Created a modern, authoritative real estate platform for Jean Pierre Realty in Chicagoland. Combines bold architectural visuals with featured property cards, interactive service breakdowns, and a direct inquiry form with map integration.",
    features: [
      "Featured property listings & search bar",
      "Interactive services & process breakdown sections",
      "Client testimonials and agent profile highlight",
      "Lead-capture contact form with location map"
    ],
    challenges: "Presenting property listings, agency services, and local market expertise in a cohesive luxury layout.",
    solutions: "Paired dark navy and gold accents with structured property cards and clear call-to-action flows.",
    tech: ["WordPress", "Elementor", "Custom CSS", "Lead Forms"],
    duration: "Client Project",
    status: "Completed",
    demo: "https://jeanpierrerealty.com/",
    image: jeanPierreRealtyImg,
    screenshots: [jeanPierreRealtyImg]
  },
  {
    id: "shopify-ohiri",
    title: "Ohiri",
    category: "Shopify",
    type: "Home & Kitchen Essentials Store",
    description: "A clean, conversion-focused Shopify storefront for home and kitchen organizers featuring featured product grids, category browsing, customer reviews, and promotional banners.",
    details: "Designed and configured a modern Shopify e-commerce store for Ohiri. Includes curated home-essentials collections, sale badges, customer testimonial slider, and responsive mobile shopping.",
    features: [
      "Custom hero & promotional collection banners",
      "Featured products & Shop by Categories grids",
      "Customer testimonial carousel & newsletter signup",
      "Streamlined Shopify cart and checkout flow"
    ],
    challenges: "Organizing diverse kitchen and household products into a clean, scannable storefront layout.",
    solutions: "Structured clear category blocks, consistent product card ratios, and high-contrast sale badges.",
    tech: ["Shopify", "Liquid", "CSS3", "Responsive Design"],
    duration: "Client Project",
    status: "Completed",
    demo: "https://ohiris.shop/",
    image: ohiriShopImg,
    screenshots: [ohiriShopImg]
  },
  {
    id: "shopify-pthd-wellness",
    title: "PTHD Wellness",
    category: "Shopify",
    type: "Health & Supplements Store",
    description: "A high-converting Shopify wellness and supplements storefront featuring seasonal hero campaigns, category-filtered product grids, benefit spotlights, and science-backed video cards.",
    details: "Built a comprehensive Shopify store for PTHD Wellness showcasing immune support, weight management kits, vitality supplements, and sleep gummies with rich product storytelling.",
    features: [
      "Category-filtered shop tabs & bundle product cards",
      "Alternating benefit spotlight sections",
      "Science-backed video showcase cards",
      "Announcement bar, live chat widget & newsletter"
    ],
    challenges: "Presenting detailed supplement benefits and protocol kits without cluttering the shopping flow.",
    solutions: "Paired clean product grids with dedicated editorial benefit sections and clear calls to action.",
    tech: ["Shopify", "Liquid", "CSS3", "E-Commerce UX"],
    duration: "Client Project",
    status: "Completed",
    demo: "https://pthdwellness.com/",
    image: pthdWellnessImg,
    screenshots: [pthdWellnessImg]
  }
];
