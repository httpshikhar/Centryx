export interface Service {
  slug: string;
  name: string;
  summary: string;
  description: string;
  tags: string[];
  path: string;
}

export interface CaseStudy {
  slug: string;
  client: string;
  sector: string;
  services: string;
  image: string;
  alt: string;
  path: string;
}

export interface HeroCard {
  client: string;
  service: string;
  image: string;
  alt: string;
}

export interface ProcessStep {
  label: string;
  title: string;
  body: string;
  deliverable: string;
}

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
}

export const contact = {
  email: "hello@centryx.in",
  phoneDisplay: "+91 99903 65764",
  phoneHref: "tel:+919990365764",
  offices: [
    {
      label: "Noida, India",
      lines: ["Sec-50, Noida", "Uttar Pradesh 201301"],
    },
    {
      label: "Los Angeles, USA",
      lines: ["68 Ventura Blvd", "Studio City, CA 91604"],
    },
  ],
} as const;

export const services: readonly Service[] = [
  {
    slug: "website-design-development",
    name: "Website design & development",
    summary: "Fast, accessible, search-friendly websites built around your business.",
    description:
      "We design and build modern, mobile-first websites that load quickly, read clearly and give visitors an obvious next step. Every build starts from your goals, not a template.",
    tags: ["UX & UI design", "Front-end development", "Performance"],
    path: "/services/website-design-development",
  },
  {
    slug: "cms-based-websites",
    name: "CMS-based websites",
    summary: "A content platform your team can actually run.",
    description:
      "Custom and WordPress-based content management systems with the editing workflow, roles and SEO tools your team needs to publish without calling a developer.",
    tags: ["WordPress", "Custom CMS", "Content operations"],
    path: "/services/cms-based-websites",
  },
  {
    slug: "e-commerce-solutions",
    name: "E-commerce solutions",
    summary: "Online stores designed to browse easily and check out smoothly.",
    description:
      "Storefronts that make products easy to find and buying effortless, with secure payments, clean product data and the analytics you need to improve conversion.",
    tags: ["Storefront & UX", "Payments", "Analytics"],
    path: "/services/e-commerce-solutions",
  },
  {
    slug: "mobile-app-development",
    name: "Mobile app development",
    summary: "High-performance iOS and Android apps with a native feel.",
    description:
      "From first prototype to store release, we build cross-platform and native apps that are quick, reliable and designed around the way people actually use them.",
    tags: ["iOS & Android", "Cross-platform", "API design"],
    path: "/services/mobile-app-development",
  },
  {
    slug: "search-engine-optimization",
    name: "Search engine optimization",
    summary: "Technical and editorial SEO that helps the right people find you.",
    description:
      "We fix the technical foundations, structure content around real searches and track what matters, so organic traffic brings in people who are ready to act.",
    tags: ["Technical SEO", "Content strategy", "Local search"],
    path: "/services/search-engine-optimization",
  },
  {
    slug: "website-maintenance",
    name: "Website maintenance",
    summary: "Proactive care so your site stays secure, fast and current.",
    description:
      "Updates, security monitoring, backups, performance checks and content changes handled on a regular schedule, with a clear report each month.",
    tags: ["Monitoring", "Security & backups", "Support"],
    path: "/services/website-maintenance",
  },
];

export const heroCards: readonly HeroCard[] = [
  {
    client: "Powertech Electrical",
    service: "Web design & WordPress",
    image: "/images/work/powertech.png",
    alt: "Electrical engineer working on an industrial control panel",
  },
  {
    client: "HyperGlobal",
    service: "Web & PHP development",
    image: "/images/work/hyperglobal.png",
    alt: "Long aisle of stocked warehouse shelving",
  },
  {
    client: "Peplok",
    service: "Shopify & Bootstrap",
    image: "/images/work/peplok.png",
    alt: "Creator recording a beauty product with a phone",
  },
];

export const clients: readonly string[] = [
  "LN Medical College",
  "Grafton Lodge",
  "Powertech Electrical",
  "HyperGlobal",
  "Kassio",
  "KJS Technologies",
  "Mediconation",
  "Optimum Air Co",
  "Peplok",
  "Reliance Educare",
  "SustinenTech",
  "House of Billiards",
];

export const featuredWork: readonly CaseStudy[] = [
  {
    slug: "ln-medical-college",
    client: "LN Medical College",
    sector: "Education",
    services: "Web design, Bootstrap 5, Shopify",
    image: "/images/work/lnmc.png",
    alt: "LN Medical College building with white columns",
    path: "/work/ln-medical-college",
  },
  {
    slug: "grafton-lodge",
    client: "Grafton Lodge",
    sector: "Hospitality",
    services: "Web design, Bootstrap, PHP",
    image: "/images/work/grafton-lodge.png",
    alt: "Grafton Lodge entrance framed by red roses",
    path: "/work/grafton-lodge",
  },
  {
    slug: "house-of-billiards",
    client: "House of Billiards",
    sector: "Recreation",
    services: "WordPress development",
    image: "/images/work/house-of-billiards.png",
    alt: "House of Billiards club interior",
    path: "/work/house-of-billiards",
  },
  {
    slug: "kassio",
    client: "Kassio",
    sector: "Fintech",
    services: "Shopify, web development",
    image: "/images/work/kassio.png",
    alt: "Bitcoin tokens stacked in front of a trading chart",
    path: "/work/kassio",
  },
  {
    slug: "mediconation",
    client: "Mediconation",
    sector: "Education",
    services: "Web design, WordPress",
    image: "/images/work/mediconation.png",
    alt: "Mediconation learning platform",
    path: "/work/mediconation",
  },
  {
    slug: "optimum-air-co",
    client: "Optimum Air Co",
    sector: "HVAC services",
    services: "Web development, WordPress",
    image: "/images/work/optimum-air.jpg",
    alt: "Optimum Air Co heating and cooling service",
    path: "/work/optimum-air-co",
  },
];

export const processSteps: readonly ProcessStep[] = [
  {
    label: "Step one",
    title: "Discover",
    body: "We start with your goals, your users and the constraints you already know about. That turns a loose idea into a scope everyone can stand behind.",
    deliverable: "Scope, roadmap and success measures",
  },
  {
    label: "Step two",
    title: "Shape",
    body: "We map the experience, test the risky parts early and settle the design direction before any production code is written.",
    deliverable: "Wireframes, prototypes and design system",
  },
  {
    label: "Step three",
    title: "Build",
    body: "Design and engineering work in short cycles. You see working software every week and can give feedback while changes are still easy.",
    deliverable: "Tested, accessible product ready to launch",
  },
  {
    label: "Step four",
    title: "Support",
    body: "We launch, watch how it performs and keep improving it. Maintenance plans cover updates, security, backups and performance.",
    deliverable: "Launch plan, monitoring and ongoing care",
  },
];

export const testimonials: readonly Testimonial[] = [
  {
    quote:
      "Working with Centryx has been a game changer for our business. Their team took the time to understand our goals and delivered a custom e-commerce platform that not only looks stunning but also performs flawlessly. Our online sales and user engagement have improved significantly since the new site went live.",
    name: "Anita Verma",
    role: "Head of E-Commerce",
  },
  {
    quote:
      "The Centryx team developed a tailored CRM solution that simplified our internal workflows and helped us serve clients more efficiently. Their transparent communication, technical expertise, and quick turnaround made the entire process seamless. We truly consider them an extension of our own team.",
    name: "Rohit Mehra",
    role: "Operations Manager",
  },
  {
    quote:
      "From concept to launch, Centryx brought our mobile app idea to life with exceptional attention to detail. Their design thinking approach ensured an intuitive user experience, while their developers made sure everything worked perfectly. It's rare to find a partner that combines creativity and reliability so well.",
    name: "Siddharth Rao",
    role: "Founder",
  },
];

export interface NavItem {
  label: string;
  to: string;
}

export const primaryNav: readonly NavItem[] = [
  { label: "Services", to: "/#services" },
  { label: "Work", to: "/#work" },
  { label: "Process", to: "/#process" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/#contact" },
];
