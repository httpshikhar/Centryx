export interface ServiceHighlight {
  title: string;
  body: string;
}

export interface Service {
  slug: string;
  name: string;
  summary: string;
  description: string;
  overview: readonly string[];
  highlights: readonly ServiceHighlight[];
  tags: readonly string[];
  path: string;
}

export interface CaseStudy {
  slug: string;
  client: string;
  sector: string;
  services: string;
  summary: string;
  paragraphs: readonly string[];
  techStack: readonly string[];
  website?: string;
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

export interface Principle {
  title: string;
  body: string;
}

export interface TeamMember {
  name: string;
  role: string;
}

export interface NavItem {
  label: string;
  href: string;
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
    overview: [
      "We design and build websites that look sharp, load quickly and make the next step obvious. Whether it is a corporate site, a portfolio or a web application, the work starts with your goals and your users.",
      "Our designers and developers work in the same team, so the interface you approve is the one that gets built: responsive, accessible and structured for search from the first line of code.",
    ],
    highlights: [
      {
        title: "Responsive by default",
        body: "Layouts that work properly on phones, tablets and desktops, not just at one screen size.",
      },
      {
        title: "User-centred interface",
        body: "Clear navigation and layouts shaped around what visitors are trying to do.",
      },
      {
        title: "Search-friendly structure",
        body: "Clean markup, sensible page structure and metadata that give search engines something to work with.",
      },
      {
        title: "Performance in mind",
        body: "Fast-loading pages built with attention to images, scripts and loading behaviour.",
      },
      {
        title: "Secure and reliable",
        body: "Current security practices, sensible integrations and code that is easy to maintain.",
      },
      {
        title: "Built to grow",
        body: "A scalable foundation that can take on new pages, features and integrations as your business changes.",
      },
    ],
    tags: ["UX & UI design", "Front-end development", "Performance"],
    path: "/services/website-design-development",
  },
  {
    slug: "cms-based-websites",
    name: "CMS-based websites",
    summary: "A content platform your team can actually run.",
    description:
      "Custom and WordPress-based content management systems with the editing workflow, roles and SEO tools your team needs to publish without calling a developer.",
    overview: [
      "A website is only useful if your team can update it without waiting on a developer. We build WordPress and custom CMS sites around the way your organisation actually publishes.",
      "Editors get a clear interface, the right permissions and built-in SEO fields. Your team gets training and documentation so everyday changes stay in-house.",
    ],
    highlights: [
      {
        title: "Simple editing",
        body: "Create, update and publish pages without touching code.",
      },
      {
        title: "Custom content models",
        body: "Page types and fields shaped around your services, team, locations or case studies.",
      },
      {
        title: "Roles and permissions",
        body: "Separate access for editors, contributors and administrators.",
      },
      {
        title: "SEO built in",
        body: "Editable titles, descriptions, URLs and social sharing details on every page.",
      },
      {
        title: "Integrations",
        body: "Connect the CMS to CRMs, analytics, e-commerce or other tools you already use.",
      },
      {
        title: "Training and support",
        body: "A walkthrough and written notes so your team can run the site confidently.",
      },
    ],
    tags: ["WordPress", "Custom CMS", "Content operations"],
    path: "/services/cms-based-websites",
  },
  {
    slug: "e-commerce-solutions",
    name: "E-commerce solutions",
    summary: "Online stores designed to browse easily and check out smoothly.",
    description:
      "Storefronts that make products easy to find and buying effortless, with secure payments, clean product data and the analytics you need to improve conversion.",
    overview: [
      "We build online stores that make browsing simple and checkout straightforward. From a focused product range to a larger catalogue, the storefront is shaped around how people shop and how your team fulfils orders.",
      "Payments, product data, inventory and analytics are set up carefully, so the store looks good on launch day and holds up when traffic and order volumes grow.",
    ],
    highlights: [
      {
        title: "Storefront and UX",
        body: "Product pages, search, filtering and checkout designed to reduce friction.",
      },
      {
        title: "Payment integration",
        body: "Support for payment gateways that fit your market, with encryption in place.",
      },
      {
        title: "Catalogue and inventory",
        body: "Structured product data, categories and stock tracking your team can manage.",
      },
      {
        title: "Responsive experience",
        body: "A consistent shopping experience across mobile, tablet and desktop.",
      },
      {
        title: "Marketing and analytics",
        body: "Promotions, tracking and reporting so you can see what is selling and where to improve.",
      },
      {
        title: "Multi-language and currency",
        body: "Options to sell across regions when your business needs them.",
      },
    ],
    tags: ["Storefront & UX", "Payments", "Analytics"],
    path: "/services/e-commerce-solutions",
  },
  {
    slug: "mobile-app-development",
    name: "Mobile app development",
    summary: "High-performance iOS and Android apps with a native feel.",
    description:
      "From first prototype to store release, we build cross-platform and native apps that are quick, reliable and designed around the way people actually use them.",
    overview: [
      "We design and build iOS and Android apps that feel natural to use and hold up under real-world conditions. That covers native apps and cross-platform builds, depending on your audience, timeline and budget.",
      "From the first prototype through store submission, we handle interface design, development, APIs and the release process as one joined-up project.",
    ],
    highlights: [
      {
        title: "Native and cross-platform",
        body: "Apps built with Swift, Kotlin, Flutter or React Native, chosen to fit the product.",
      },
      {
        title: "Clear, usable design",
        body: "Interfaces that make the main tasks easy to find and quick to complete.",
      },
      {
        title: "Secure and scalable",
        body: "Reliable architecture and sensible security practices from the start.",
      },
      {
        title: "API integration",
        body: "Connect to your existing systems, payments, content or third-party services.",
      },
      {
        title: "Offline-friendly",
        body: "Careful handling of poor connectivity so the app stays useful away from Wi-Fi.",
      },
      {
        title: "Launch support",
        body: "Help with store submission, release checks and post-launch updates.",
      },
    ],
    tags: ["iOS & Android", "Cross-platform", "API design"],
    path: "/services/mobile-app-development",
  },
  {
    slug: "search-engine-optimization",
    name: "Search engine optimization",
    summary: "Technical and editorial SEO that helps the right people find you.",
    description:
      "We fix the technical foundations, structure content around real searches and track what matters, so organic traffic brings in people who are ready to act.",
    overview: [
      "Good SEO starts with a site that search engines can crawl, understand and trust. We review the technical foundations first, then plan content around the searches your customers actually make.",
      "We report on what changed and what it did, focusing on qualified organic traffic and enquiries rather than vanity rankings.",
    ],
    highlights: [
      {
        title: "Technical audit",
        body: "A clear review of indexing, site structure, speed and mobile usability.",
      },
      {
        title: "Keyword research",
        body: "Topics and phrases mapped to real customer intent.",
      },
      {
        title: "On-page optimisation",
        body: "Stronger titles, descriptions, headings and internal links across key pages.",
      },
      {
        title: "Content strategy",
        body: "A practical publishing plan for service pages, articles and landing pages.",
      },
      {
        title: "Local SEO",
        body: "Improve visibility for location-based searches where your offices and clients are.",
      },
      {
        title: "Reporting and refinement",
        body: "Monthly tracking and adjustments as search results and your business change.",
      },
    ],
    tags: ["Technical SEO", "Content strategy", "Local search"],
    path: "/services/search-engine-optimization",
  },
  {
    slug: "website-maintenance",
    name: "Website maintenance",
    summary: "Proactive care so your site stays secure, fast and current.",
    description:
      "Updates, security monitoring, backups, performance checks and content changes handled on a regular schedule, with a clear report each month.",
    overview: [
      "A live website needs regular attention. Our maintenance plans cover updates, security checks, backups and performance monitoring, so small issues get fixed before they become outages.",
      "We also handle content changes and improvements on an agreed schedule, with a monthly report showing what was done and what needs attention next.",
    ],
    highlights: [
      {
        title: "Platform updates",
        body: "Core, plugin and theme updates tested in a safe order.",
      },
      {
        title: "Security monitoring",
        body: "Checks for malware, vulnerabilities and unusual activity.",
      },
      {
        title: "Backups and recovery",
        body: "Scheduled backups with a tested restore path.",
      },
      {
        title: "Performance checks",
        body: "Monitoring uptime and load times, and fixing slowdowns.",
      },
      {
        title: "Content edits",
        body: "A set amount of routine updates handled each month.",
      },
      {
        title: "Monthly reporting",
        body: "A plain-English summary of work done, site health and recommendations.",
      },
    ],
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

export const caseStudies: readonly CaseStudy[] = [
  {
    slug: "ln-medical-college",
    client: "LN Medical College",
    sector: "Education",
    services: "Web design, Bootstrap 5, Shopify",
    summary:
      "A modern web presence for LN Medical College Bishkek, presenting its medical programme and campus to prospective students.",
    paragraphs: [
      "LN Medical College Bishkek is a medical education institution running in collaboration with Kyrgyz National University. As a subsidiary of LNMC Bhopal, it offers Indian students access to medical education abroad.",
      "The college is recognised by WHO, NMC, ECFMG and the World Directory of Medical Schools. We handled web design and built the site with Bootstrap 5 and Shopify, giving the college a modern, responsive home for its programme, recognition and campus information.",
    ],
    techStack: ["Web design", "Bootstrap 5", "Shopify"],
    website: "https://lnmc.kg",
    image: "/images/work/lnmc.png",
    alt: "LN Medical College building with white columns",
    path: "/work/ln-medical-college",
  },
  {
    slug: "grafton-lodge",
    client: "Grafton Lodge",
    sector: "Hospitality",
    services: "Web design, Bootstrap, PHP",
    summary:
      "A warm, editorial website for a mountainside bed-and-breakfast and secluded cottage near Lake Lure.",
    paragraphs: [
      "Tucked away on a peaceful mountainside near Lake Lure, Grafton Lodge is a bed-and-breakfast that blends charm, comfort and quiet romance. Each room has a private entrance and bath, and guests can choose a farm-fresh breakfast or a room-only stay.",
      "We designed and built a website that reflects that calm: inviting rooms, clear stay details and a simple way to plan a visit. The site is built with Bootstrap and PHP, keeping it fast, responsive and easy to maintain.",
    ],
    techStack: ["Web design", "Bootstrap", "Website development", "PHP"],
    website: "https://www.graftonlodge.com",
    image: "/images/work/grafton-lodge.png",
    alt: "Grafton Lodge entrance framed by red roses",
    path: "/work/grafton-lodge",
  },
  {
    slug: "house-of-billiards",
    client: "House of Billiards",
    sector: "Recreation",
    services: "WordPress development",
    summary:
      "A venue website for a Noida cue-sports club, built to showcase its tables, tournaments and community.",
    paragraphs: [
      "House of Billiards is a recreational club in Noida for pool and snooker players of every level. The venue pairs competition with a relaxed atmosphere, with quality tables and a welcoming space to play.",
      "The club hosts friendly matches, tournaments and community events. We handled website development on WordPress, giving the club a flexible, editable site that can grow with its events.",
    ],
    techStack: ["Website development", "WordPress development"],
    website: "https://houseofbilliards.in",
    image: "/images/work/house-of-billiards.png",
    alt: "House of Billiards club interior",
    path: "/work/house-of-billiards",
  },
  {
    slug: "kassio",
    client: "Kassio",
    sector: "Fintech",
    services: "Shopify, web development",
    summary: "A Shopify storefront and website build for a fintech brand in the crypto space.",
    paragraphs: [
      "Kassio is a fintech brand with a focus on the crypto market. We developed its Shopify storefront and website, covering both the e-commerce setup and the wider site build.",
      "The project combined Shopify with web development to give the brand a polished, responsive presence that is simple to browse and easy to manage.",
    ],
    techStack: ["Shopify", "Website development"],
    image: "/images/work/kassio.png",
    alt: "Bitcoin tokens stacked in front of a trading chart",
    path: "/work/kassio",
  },
  {
    slug: "mediconation",
    client: "Mediconation",
    sector: "Education",
    services: "Web design, WordPress",
    summary: "A WordPress website for Mediconation's education platform.",
    paragraphs: [
      "Mediconation is an education platform. We designed and built its website on WordPress, covering web design, website development and the WordPress build itself.",
      "The site gives Mediconation a clean, responsive home online and a WordPress setup its team can update as the platform grows.",
    ],
    techStack: ["Web design", "Website development", "WordPress development"],
    image: "/images/work/mediconation.png",
    alt: "Mediconation learning platform",
    path: "/work/mediconation",
  },
  {
    slug: "optimum-air-co",
    client: "Optimum Air Co",
    sector: "HVAC services",
    services: "Web development, WordPress",
    summary:
      "A WordPress website for an HVAC company offering heating, cooling and air-quality services.",
    paragraphs: [
      "Optimum Air Co is a residential HVAC company providing installation, maintenance and repair for heating, ventilation and air-conditioning systems. Its Optimum Performance Plan adds preventive maintenance and priority service year-round.",
      "The company works with American Standard and Rheem equipment. We built its website on WordPress to present its services, plans and brands clearly, with a structure the team can update as the business grows.",
    ],
    techStack: ["Website development", "WordPress development"],
    website: "https://optimumairco.com",
    image: "/images/work/optimum-air.jpg",
    alt: "Optimum Air Co heating and cooling service",
    path: "/work/optimum-air-co",
  },
  {
    slug: "powertech-electrical",
    client: "Powertech Electrical",
    sector: "Industrial automation",
    services: "Web design, WordPress",
    summary:
      "A Figma-designed website for an electrical engineering and industrial automation firm.",
    paragraphs: [
      "Powertech Electrical & Automation is an electrical engineering and industrial automation company. It designs and commissions LT panels, control panels and power management systems, along with PLC, SCADA, DCS, HMI and building automation solutions.",
      "We designed the website in Figma and built it on WordPress, giving Powertech a clear, responsive site for its services and turnkey capabilities.",
    ],
    techStack: ["Figma", "Website design", "WordPress development"],
    website: "https://powertechind.com",
    image: "/images/work/powertech.png",
    alt: "Electrical engineer working on an industrial control panel",
    path: "/work/powertech-electrical",
  },
  {
    slug: "reliance-educare",
    client: "Reliance Educare",
    sector: "Education",
    services: "Website design, Custom WordPress",
    summary:
      "A custom WordPress website for an education consultancy guiding students through admissions and career planning.",
    paragraphs: [
      "Reliance Educare is an education consultancy helping students with university admissions, course selection and career planning. Its team works with students and parents across India and abroad.",
      "We handled the design in Figma and built the site with custom WordPress development, giving the consultancy a clear, approachable website for its counselling services and global education guidance.",
    ],
    techStack: ["Figma design", "Website design", "Custom WordPress development"],
    website: "https://www.relianceeducare.com",
    image: "/images/work/reliance-educare.png",
    alt: "Reliance Educare education consultancy website",
    path: "/work/reliance-educare",
  },
  {
    slug: "kjs-technologies",
    client: "KJS Technologies",
    sector: "Engineering",
    services: "Web design, Custom development, WordPress",
    summary:
      "A WordPress and custom development build for an engineering and infrastructure company delivering turnkey industrial projects.",
    paragraphs: [
      "KJS Technologies India is an engineering and infrastructure solutions company working on turnkey electrical, mechanical, solar and automation projects. Its work spans EHV substations, transmission lines, industrial plants and water treatment facilities.",
      "We combined web design, custom development and WordPress to present that range of capabilities in a clear, professional website.",
    ],
    techStack: ["Web design", "Custom development", "WordPress development"],
    website: "https://www.kjstechnologies.co.in",
    image: "/images/work/kjs-technologies.png",
    alt: "KJS Technologies engineering and infrastructure website",
    path: "/work/kjs-technologies",
  },
  {
    slug: "hyperglobal",
    client: "HyperGlobal",
    sector: "Distribution",
    services: "Web design, Bootstrap, PHP",
    summary: "A B2B website for a home and hardware distribution company.",
    paragraphs: [
      "HyperGlobal is a B2B distributor of home and hardware products. The company handles sourcing, supply and distribution for business partners.",
      "We designed and developed its website with Bootstrap and PHP, creating a clear, responsive presence for its product range and supply services.",
    ],
    techStack: ["Web design", "Bootstrap", "Website development", "PHP"],
    website: "https://www.hgb2b.com",
    image: "/images/work/hyperglobal.png",
    alt: "Long aisle of stocked warehouse shelving",
    path: "/work/hyperglobal",
  },
  {
    slug: "peplok",
    client: "Peplok",
    sector: "Creator economy",
    services: "Bootstrap 5, Shopify, Website development",
    summary:
      "A website for an influencer marketing platform connecting brands with digital creators.",
    paragraphs: [
      "Peplok is an influencer marketing and brand collaboration platform established in 2022. It connects businesses with creators and helps both sides run campaigns and partnerships.",
      "We built the website with Bootstrap 5, custom development and Shopify, giving Peplok a clear, responsive home for its platform and services.",
    ],
    techStack: ["Bootstrap 5", "Website development", "Shopify"],
    website: "https://peplok.ca",
    image: "/images/work/peplok.png",
    alt: "Creator recording a beauty product with a phone",
    path: "/work/peplok",
  },
  {
    slug: "sustinen-tech",
    client: "SustinenTech",
    sector: "Fintech",
    services: "Web design, Bootstrap, PHP",
    summary: "A fintech website for a company modernising the lending ecosystem.",
    paragraphs: [
      "SustinenTech builds technology for banks and financial institutions, with a focus on lending platforms that serve retail, SME and corporate clients. Its approach centres on flexibility, scalability and smarter decision-making.",
      "We designed and developed the website with Bootstrap and PHP to present its lending technology clearly.",
    ],
    techStack: ["Web design", "Bootstrap", "Website development", "PHP"],
    website: "https://sustinentech.com",
    image: "/images/work/sustinen-tech.png",
    alt: "SustinenTech fintech website",
    path: "/work/sustinen-tech",
  },
];

export const clients: readonly string[] = caseStudies.map((study) => study.client);

export const featuredWork: readonly CaseStudy[] = caseStudies.slice(0, 6);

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

export const principles: readonly Principle[] = [
  {
    title: "One team, start to finish",
    body: "The people who scope your project stay on it through design, build and launch. Less handover, fewer lost details.",
  },
  {
    title: "Plain updates, every week",
    body: "You see progress in working software rather than status decks, and you can give feedback while changes are still cheap.",
  },
  {
    title: "Decisions tied to goals",
    body: "Every feature and page has a reason. We agree how success will be measured before we start, then check against it.",
  },
  {
    title: "Built to be looked after",
    body: "Clear code, documentation and backups mean your site is easy to maintain — by us or by your own team.",
  },
];

export const team: readonly TeamMember[] = [
  { name: "Deepak Sharma", role: "Sr. UI/UX Designer" },
  { name: "Rahul Mishra", role: "Director of Sales" },
  { name: "Rohit Kumar", role: "Sr. PHP Developer" },
  { name: "Deepak Kumar", role: "Digital Marketing Expert" },
  { name: "Dhananjay Singh", role: "iOS Developer" },
];

export const primaryNav: readonly NavItem[] = [
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "Process", href: "/#process" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];
