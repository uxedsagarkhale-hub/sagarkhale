// ── Navigation ──────────────────────────

export const NAV_LINKS = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
] as const;

// ── Hero ─────────────────────────────────

export const HERO_TAG = "UI/UX · AI Design · Product";
export const HERO_FIRST_NAME = "Sagar";
export const HERO_LAST_NAME = "Khale";
export const HERO_SUBTITLE = "A Product designer from India.";
export const HERO_BODY =
  "Research → pixels → ship. I design digital products people actually love to use.";

export const SPECIALTIES = [
  { id: "01", label: "UX Research" },
  { id: "02", label: "UI & Visual" },
  { id: "03", label: "AI Workflow" },
  { id: "04", label: "Accessibility" },
] as const;

// ── Marquee ──────────────────────────────

export const MARQUEE_ITEMS = [
  "UX Researcher",
  "UI Designer",
  "Product Designer",
  "Motion Graphics",
  "Brand Strategy",
  "Web Design",
  "UX Audit",
  "Interaction Design",
  "Vibe Coder",
  "AIUX Design",
  "Agentic AI",
] as const;

// ── Capabilities ─────────────────────────

export interface Capability {
  id: string;
  title: string;
  description: string;
  tags: string[];
}

export const CAPABILITIES: Capability[] = [
  {
    id: "01",
    title: "UX Research",
    description: "Evidence-based insights that shape decisions.",
    tags: ["Usability Testing", "Heuristic Eval", "Journey Mapping", "A/B Testing"],
  },
  {
    id: "02",
    title: "UI & Visual",
    description: "Pixel-precise interfaces with soul.",
    tags: ["Hi-Fi Prototyping", "Design Systems", "Visual Hierarchy", "Micro-interactions"],
  },
  {
    id: "03",
    title: "AI Workflow",
    description: "Native AI tooling across every design phase.",
    tags: ["Claude Design", "Figma Make", "Lovable", "Galileo AI"],
  },
  {
    id: "04",
    title: "Accessibility",
    description: "Inclusive design for every human.",
    tags: ["WCAG 2.1 AA", "UX Writing", "Inclusive Design", "Responsive"],
  },
  {
    id: "05",
    title: "Design Systems",
    description: "Scalable components built to last.",
    tags: ["Component Libraries", "Design Tokens", "Gestalt", "Figma"],
  },
  {
    id: "06",
    title: "Product Strategy",
    description: "From research to roadmap, end-to-end.",
    tags: ["Info Architecture", "Wireframing", "SaaS Products", "B2B Enterprise"],
  },
];

// ── Tools ────────────────────────────────

export interface ToolItem {
  name: string;
  logo: string;
}

export interface ToolCategory {
  category: string;
  tools: ToolItem[];
}

export const TOOL_CATEGORIES: ToolCategory[] = [
  {
    category: "Design",
    tools: [
      { name: "Figma", logo: "/images/tools/logo-figma.svg" },
      { name: "Framer", logo: "/images/tools/logo-framer-v2.png" },
      { name: "Sketch", logo: "/images/tools/logo-sketch.svg" },
    ],
  },
  {
    category: "AI Design",
    tools: [
      { name: "Claude Design", logo: "/images/tools/logo-claude-v2.png" },
      { name: "Figma Make", logo: "/images/tools/logo-figma-make.svg" },
      { name: "Lovable AI", logo: "/images/tools/logo-lovable.png" },
      { name: "Antigravity", logo: "/images/tools/logo-antigravity.png" },
    ],
  },
  {
    category: "Research & Collab",
    tools: [
      { name: "Claude", logo: "/images/tools/logo-claude-v2.png" },
      { name: "ChatGPT", logo: "/images/tools/logo-chatgpt.svg" },
      { name: "Gemini", logo: "/images/tools/logo-gemini.svg" },
      { name: "Notion", logo: "/images/tools/logo-notion.svg" },
    ],
  },
];

// ── Projects ─────────────────────────────

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  image: string;
  overview: string;
  role: string;
  duration: string;
  csImages: string[];
  externalLink: string;
}

export const PROJECTS: Project[] = [
  {
    id: "atomflo",
    title: "Atomflo",
    subtitle: "Atomflo — Project Management",
    category: "SaaS Web App · Project Management",
    image: "/images/project-atomflo-v3.png",
    overview: "Designed a comprehensive project management SaaS application. The platform unifies team collaboration by integrating chat, document management, email, scheduling, and powerful AI automation features.",
    role: "Lead Product Designer",
    duration: "3 Months",
    csImages: [],
    externalLink: "https://www.atomflo.com/"
  },
  {
    id: "tasks-website",
    title: "Petpooja Tasks Website",
    subtitle: "Tasks — Website",
    category: "Marketing Website · Landing Page",
    image: "/images/project-tasks-website-v2.png",
    overview: "Designed a high-conversion marketing website for Petpooja Tasks. The goal was to communicate the value proposition of the SaaS platform clearly to restaurant owners, focusing on task management, AI reviews, and real-time tracking.",
    role: "Lead Product Designer",
    duration: "4 Weeks",
    csImages: [
      "/images/cs/tasks-hero.png",
      "/images/cs/tasks-features.png",
    ],
    externalLink: "https://www.petpooja.com/tasks"
  },
  {
    id: "tasks-mobile",
    title: "Tasks Mobile App",
    subtitle: "Tasks Mobile",
    category: "iOS · Android App",
    image: "/images/project-tasks-mobile-v2.png",
    overview: "Led the UX/UI design for the Petpooja Tasks mobile application. The app empowers restaurant staff to manage daily operations, track AI-driven reviews, handle attachments, and process geo-fenced tasks seamlessly on the go.",
    role: "Lead Product Designer",
    duration: "3 Months",
    csImages: [
      "/images/cs/mob-ux-img1-users.png",
      "/images/cs/mob-ux-img2-robot.png",
      "/images/cs/mob-ux-img3-media.png",
      "/images/cs/mob-ux-img4-attach.png",
      "/images/cs/mob-ux-img5-location.png",
    ],
    externalLink: "https://play.google.com/store/apps/details?id=com.petpooja.task_manager"
  },
  {
    id: "tasks-saas",
    title: "Project & Tasks SaaS App",
    subtitle: "Petpooja Tasks",
    category: "SaaS Web App · Dashboard · F&B",
    image: "/images/project-tasks-saas-v2.png",
    overview: "Architected the complete web-based SaaS dashboard for Petpooja Tasks. This platform allows restaurant managers to assign work, monitor employee progress, and utilize AI for automated task approval, resulting in a 40% reduction in manual tracking.",
    role: "Lead Product Designer",
    duration: "6 Months",
    csImages: [
      "/images/cs/saas-ux-img1-man.png",
      "/images/cs/saas-ux-img2-dark.png",
      "/images/cs/saas-ux-img3-light.png",
    ],
    externalLink: "https://tasksdashboard.petpooja.com/login"
  },
  {
    id: "merchant-app",
    title: "Merchant Mobile App",
    subtitle: "Merchant App",
    category: "Mobile App · Analytics",
    image: "/images/project-merchant-app-v2.png",
    overview: "Redesigned the Petpooja Merchant app to provide real-time business analytics for restaurant owners. The new interface surfaces critical data like live sales, top-selling items, and outlet comparisons in a highly digestible format.",
    role: "UX/UI Designer",
    duration: "2 Months",
    csImages: [
      "/images/cs/merch-ux-img1-sales.png",
      "/images/cs/merch-ux-img2-supplier.png",
      "/images/cs/merch-ux-img3-marketplace.png",
      "/images/cs/merch-ux-img4-pos.png",
    ],
    externalLink: "https://play.google.com/store/apps/details?id=com.petpooja.billing&hl=en_IN"
  },
  {
    id: "captain-app",
    title: "Captain App",
    subtitle: "Captain App",
    category: "Mobile App · POS · F&B",
    image: "/images/project-captain-app-v2.png",
    overview: "Revamped the Captain App used by waitstaff for taking orders directly at the table. The focus was on speed, minimizing errors during high-volume hours, and providing clear visual hierarchies for menu items and table management.",
    role: "UX/UI Designer",
    duration: "3 Months",
    csImages: [
      "/images/cs/capt-ux-img1-connect.png",
      "/images/cs/capt-ux-img2-screens.png",
      "/images/cs/capt-ux-img3-tables.png",
      "/images/cs/capt-ux-img4-order.png",
      "/images/cs/capt-ux-img5-menu.png",
    ],
    externalLink: "https://www.petpooja.com/poss/captain-ordering-app"
  },
];

// ── Experience ───────────────────────────

export interface Experience {
  company: string;
  role: string;
  period: string;
  location: string;
  bullets: string[];
}

export const EXPERIENCES: Experience[] = [
  {
    company: "Atomflo",
    role: "Product Designer (Freelance)",
    period: "Jan 2026 – Present",
    location: "Remote",
    bullets: [
      "Led end-to-end design of a SaaS product for project management.",
      "Designed core modules: project management, chat, documents, and collaboration tools.",
      "Built user flows for Scrum and Kanban-based workflows.",
      "Designed integrated features for email and calendar management.",
      "Conceptualized and designed Atom AI features for workflow automation.",
      "Owned UX strategy, wireframes, high-fidelity UI, and design systems.",
      "Collaborated closely with developers to ensure smooth implementation.",
      "Focused on scalability, usability, and performance across the platform.",
    ],
  },
  {
    company: "Petpooja (Prayosha Food Works)",
    role: "UI/UX Designer — Full Time",
    period: "Aug 2025 – Nov 2025",
    location: "Ahmedabad, IN",
    bullets: [
      "Led end-to-end UX for Petpooja's SaaS ecosystem — POS, Billing, Merchant App, Captain App serving 1M+ SMBs across F&B.",
      "Redesigned POS transaction workflows, reducing interaction steps and operational friction for high-volume merchants.",
      "Built and shipped Tasks — an internal productivity platform for business owners, owning the full design lifecycle.",
      "Developed a scalable design system and reusable component library in Figma, reducing cross-squad delivery time.",
      "Applied Claude Design + Figma Make for component generation, UX documentation, and automated spec annotation.",
    ],
  },
  {
    company: "Irus Menaxher",
    role: "UI/UX Designer — Full Time",
    period: "Feb 2023 – May 2025",
    location: "Pune, IN",
    bullets: [
      "Led UI design for Talentojo (KPIT) and Raymond's Distributor Management System — scalable interfaces for complex workflows.",
      "Designed end-to-end experiences for Intelligraph, Nutriburst, Donatekart, Aimly, NPSTX spanning branding and usability.",
      "Established visual identity and brand consistency through systematic design systems, reducing design debt.",
    ],
  },
  {
    company: "Enphase Energy Pvt Ltd",
    role: "Junior Engineer — Full Time",
    period: "Jun 2022 – Mar 2023",
    location: "Bangalore, IN",
    bullets: [
      "Designed and delivered 2000+ solar proposal layouts for U.S. clients ensuring compliance with fire and state codes.",
      "Collaborated with clients via Salesforce CRM, iterating on proposals based on data-driven feedback loops.",
    ],
  },
];

export const STATS = [
  { value: "3+", label: "Years Experience" },
  { value: "20+", label: "Projects Delivered" },
  { value: "1M+", label: "SMBs Impacted" },
] as const;

// ── About ────────────────────────────────

export const ABOUT_LABEL = "Behind the Designs";
export const ABOUT_HEADING = "Shaping Experiences That Make Life Simpler";
export const ABOUT_BODY =
  "I'm a product designer focused on building clean, intuitive interfaces that solve real-world problems.";
export const ABOUT_CTA = "Let's Build Something Meaningful Together";

// ── Contact / Footer ─────────────────────

export const CONTACT_EMAIL = "sagar.khale.sk@gmail.com";
export const CONTACT_PHONE = "+91 9960691339";
export const CONTACT_AVAILABILITY = "Available for projects · Mumbai, IN";

export const SOCIAL_LINKS = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/sagarkhaleuxai/" },
  { label: "Dribbble", href: "https://dribbble.com/sagarkhaleuxai" },
  { label: "Behance", href: "https://www.behance.net/sagarkhale" },
  { label: "Resume", href: "https://drive.google.com/file/d/1SyvBDnT4C7k5C5l0zGxT2qvyV9rcaJjb/view?usp=sharing" },
] as const;
