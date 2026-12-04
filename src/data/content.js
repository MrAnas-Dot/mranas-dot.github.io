// All content lives here — edit this file to update the whole site.
// PLACEHOLDERS to replace: github, linkedin, portfolio URL and project links.

export const profile = {
  name: "Mohamed Anas",
  role: "Full Stack Developer",
  tagline: "I build fast, animated, production-grade web experiences.",
  location: "Dubai, UAE",
  email: "smohamedanas99@gmail.com",
  phone: "+971 54 568 2907",
  phoneHref: "+971545682907",
  availability: "Open to full-time & freelance",
  visaNote: "UAE visit visa · eligible for in-country employment visa conversion",
  resume: "/Mohamed_Anas_Resume.pdf",
  socials: {
    github: "https://github.com/MrAnas-Dot",
    linkedin: "https://www.linkedin.com/in/mohamed-anas-943594199",
    whatsapp: "https://wa.me/971545682907",
    portfolio: "#",
  },
};

export const roles = [
  "Full Stack Developer",
  "React & Next.js Engineer",
  "E-commerce Builder",
  "TypeScript Enthusiast",
];

export const stats = [
  { value: 2.5, suffix: "+", label: "Years web development" },
  { value: 3, suffix: "", label: "Years telecom operations" },
  { value: 2, suffix: "", label: "Live e-commerce builds" },
  { value: 100, suffix: "%", label: "Remote-ready" },
];

export const about = {
  heading: "Developer with an operator's mindset.",
  paragraphs: [
    "I'm a full stack developer based in Dubai, building production e-commerce and web applications with React, Next.js and TypeScript. I care about the details users feel — speed, motion, and interfaces that just work.",
    "Before code, I spent three years running 24×7 telecom network operations at Indus Towers, managing incidents, escalations and SLAs across India. That background shapes how I build: calm under pressure, obsessed with reliability, and always thinking about what happens in production.",
  ],
  highlights: [
    "End-to-end e-commerce: catalogue, cart, checkout, payments",
    "REST APIs, Supabase auth & order management",
    "Performance: Core Web Vitals, SEO, lazy loading",
    "Design systems & reusable component architecture",
  ],
};

export const skillGroups = [
  {
    title: "Frontend",
    accent: "from-violet-500 to-fuchsia-500",
    items: ["React.js", "Next.js", "TypeScript", "JavaScript", "HTML5", "CSS3"],
  },
  {
    title: "Backend & Data",
    accent: "from-cyan-400 to-blue-500",
    items: ["Supabase", "REST APIs", "Authentication", "Order workflows"],
  },
  {
    title: "Integrations",
    accent: "from-rose-400 to-orange-400",
    items: ["Payment gateways", "Meta Ads / Pixel", "Analytics", "Email & forms"],
  },
  {
    title: "Tooling & Ops",
    accent: "from-emerald-400 to-teal-500",
    items: ["Git & GitHub", "Vite", "SEO", "Core Web Vitals", "Deployment", "SSL"],
  },
];

export const marqueeSkills = [
  "React",
  "Next.js",
  "TypeScript",
  "JavaScript",
  "Supabase",
  "REST APIs",
  "Tailwind",
  "Git",
  "Vite",
  "SEO",
  "Core Web Vitals",
  "Payment Gateways",
  "Framer Motion",
  "Responsive Design",
];

export const experience = [
  {
    role: "Full Stack Developer (Freelance)",
    company: "Winn Global Goods Wholesalers Co. L.L.C",
    place: "UAE",
    period: "01/2026 — Present",
    current: true,
    bullets: [
      "Built and shipped a responsive e-commerce storefront with Next.js, React and TypeScript using reusable, scalable components.",
      "Delivered the full purchase flow — catalogue, search, product pages, cart, checkout and orders — integrated with REST APIs, Supabase, auth and a payment gateway.",
      "Improved page speed and Core Web Vitals through image optimisation, lazy loading and code splitting.",
      "Ran end-to-end testing, production deployment, domain/SSL setup and ongoing maintenance.",
      "Supported Meta Ads campaigns with landing experiences and conversion tracking.",
    ],
    tech: ["Next.js", "React", "TypeScript", "Supabase", "REST"],
  },
  {
    role: "Front End Developer (Remote)",
    company: "Panda Panda Supermarket FZCO",
    place: "UAE",
    period: "07/2024 — 12/2025",
    current: false,
    bullets: [
      "Built responsive retail interfaces for desktop, tablet and mobile with a focus on intuitive navigation and accessibility.",
      "Created a reusable component library for product displays, categories, promos, navigation and forms.",
      "Implemented dynamic search, filtering, sorting, modals and sliders for a smooth browsing experience.",
      "Integrated REST APIs to render live pricing, availability and user data.",
      "Raised performance through image optimisation, lazy loading and code splitting.",
    ],
    tech: ["React", "JavaScript", "REST", "Performance"],
  },
  {
    role: "Executive TOC Engineer",
    company: "Indus Towers Limited",
    place: "India",
    period: "10/2020 — 06/2023",
    current: false,
    bullets: [
      "Monitored pan-India telecom tower infrastructure for multiple operators from a 24×7 Tower Operations Centre.",
      "Tracked real-time alarms, outages, power failures and equipment faults across sites.",
      "Managed incident tickets and severity-based escalations, restoring critical outages within SLA.",
      "Coordinated field engineers and O&M teams across regions; owned uptime, outage and SLA reporting.",
    ],
    tech: ["Incident Management", "SLA", "NOC", "Reporting"],
  },
];

export const projects = [
  {
    title: "Winn Global E-commerce",
    subtitle: "Full stack storefront",
    description:
      "Production e-commerce platform for a UAE wholesale business — catalogue, cart, checkout, payments, Supabase auth and order management.",
    tech: ["Next.js", "React", "TypeScript", "Supabase", "Payments"],
    accent: "from-violet-600 via-fuchsia-500 to-cyan-400",
    metric: "End-to-end build",
    link: "https://www.kitchenandsource.com/",
    linkLabel: "Visit live site",
    featured: true,
  },
  {
    title: "Panda Panda Storefront",
    subtitle: "Retail frontend",
    description:
      "Responsive supermarket interface with reusable components, live product APIs, dynamic search and filtering, and performance tuning.",
    tech: ["React", "JavaScript", "REST APIs", "Core Web Vitals"],
    accent: "from-cyan-500 via-blue-500 to-indigo-500",
    metric: "Component system",
    link: "https://github.com/MrAnas-Dot",
    linkLabel: "View on GitHub",
    featured: true,
  },
  {
    title: "Mindows AI",
    subtitle: "AI chat interface",
    description:
      "A fully functional AI chatbot UI with real-time message streaming, clean UX, third-party API integration and robust error handling.",
    tech: ["React", "API Integration", "Streaming"],
    accent: "from-rose-500 via-orange-400 to-amber-300",
    metric: "Real-time UX",
    link: "https://github.com/MrAnas-Dot",
    linkLabel: "View on GitHub",
    featured: false,
  },
  {
    title: "Personal Portfolio",
    subtitle: "This site",
    description:
      "An animated, responsive portfolio built with React, Tailwind and Framer Motion — custom cursor, scroll reveals, parallax and motion design.",
    tech: ["React", "Tailwind", "Framer Motion"],
    accent: "from-emerald-400 via-teal-400 to-cyan-400",
    metric: "Motion design",
    link: "https://github.com/MrAnas-Dot",
    linkLabel: "View on GitHub",
    featured: false,
  },
];

export const education = {
  degree: "B.Sc Computer Science",
  school: "Kalaimagal College",
  year: "2020",
};

export const certification = {
  title: "Full Stack Web Development",
  issuer: "Besant Technologies",
  year: "2024",
};

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];
