export const PROJECT_CATEGORIES = [
  "All",
  "Web App",
  "Dashboard",
  "MERN",
  "Landing Page",
];

export const PROJECTS = [
  {
    slug: "corecodex",
    title: "CoreCodeX",
    subtitle: "Creative Partner & Business Growth Systems",
    outcome:
      "Digital growth platform featuring a 3D ecosystem hub, project cost estimator, 3D tours showcase, and AI advisor.",
    categories: ["Web App", "Landing Page"],
    tech: ["React", "Vite", "Tailwind CSS", "3D Hub UI", "AI Advisor"],
    year: "2026",
    role: "Co-Founder & Full Stack Engineer",
    image: "/projects/corecodex.png",
    imageAlt: "CoreCodeX live website screenshot showing 3D ecosystem hub",
    liveUrl: "https://www.corecodex.co.in/",
    githubUrl: "",
    featured: true,
    problem:
      "Growing D2C and B2B brands often juggle separate agencies for brand identity, marketplace operations (Amazon, Flipkart, Meesho), web development, and AI automation—slowing launches and fragmenting accountability.",
    solution:
      "I engineered CoreCodeX as a unified creative and engineering storefront featuring an interactive 3D ecosystem hub, an interactive project estimator, 3D virtual tour previews, and a built-in AI Advisor for instant client qualification.",
    features: [
      "Interactive 3D Ecosystem Hub highlighting 3D web/apps, vector logos, AI automations, and logistics",
      "Built-in interactive scope & deliverables Estimator for rapid client pricing clarity",
      "Dedicated showcases for 3D Tours, Ads & Leads, and Marketplace Growth (Amazon, Flipkart, Meesho)",
      "Integrated CoreCodeX AI Advisor widget and direct founder contact pathways",
    ],
    techBreakdown: [
      { name: "React + Vite", detail: "Instant client-side transitions and modular multi-service views" },
      { name: "3D Interactive Hub", detail: "Layered orbital ecosystem visualizing full-service capabilities" },
      { name: "Tailwind CSS", detail: "Warm editorial palette paired with crisp dark-contrast CTAs" },
      { name: "AI Advisor Flow", detail: "Guided conversational assistant for service discovery & inquiries" },
    ],
    screenshots: [
      {
        src: "/projects/corecodex.png",
        caption: "CoreCodeX hero with interactive 3D Ecosystem Hub and direct founder proof",
      },
    ],
    result:
      "Showcases 16 end-to-end digital and marketplace services under one cohesive funnel backed by 30+ scaled brands.",
    learned:
      "Pairing an interactive scope estimator with a clean visual hub drastically shortens initial client discovery calls.",
  },
  {
    slug: "paxtechs",
    title: "PaxTechs",
    subtitle: "Custom Software, SaaS & AI Engineering Platform",
    outcome:
      "Client-facing BullRise technology division with dedicated service pages, algorithmic/billing showcases, and technical SEO.",
    categories: ["Web App", "Landing Page"],
    tech: ["Next.js", "React", "Tailwind CSS", "Technical SEO", "Schema.org"],
    year: "2026",
    role: "Creator & Full Stack Developer",
    image: "/projects/paxtechs.png",
    imageAlt: "PaxTechs live website screenshot",
    liveUrl: "https://www.paxtechs.com/",
    githubUrl: "",
    featured: true,
    problem:
      "BullRise needed a dedicated client-facing brand to showcase custom software engines, secure billing frameworks, mobile apps, SaaS, and AI/ML integration services with strong organic search visibility.",
    solution:
      "I conceptualized and built PaxTechs on Next.js with dedicated high-intent service pages, interactive product preview cards (Trading System & System Health telemetry), structured Schema.org metadata, and an SEO-ready blog system.",
    features: [
      "Dedicated conversion pages for Custom Software, Web/Mobile Apps, SaaS, and AI/ML Integrations",
      "Interactive hero showcase featuring live-styled System Health and Trading System UI cards",
      "Technical SEO foundation: semantic HTML, Schema.org JSON-LD, XML sitemap, and blog engine",
      "Responsive mobile-first interface built for fast B2B inquiry capture",
    ],
    techBreakdown: [
      { name: "Next.js", detail: "Server-rendered pages, clean routing, and fast organic indexing" },
      { name: "Technical SEO", detail: "Structured metadata, FAQ schema, and Core Web Vitals optimization" },
      { name: "Tailwind CSS", detail: "Crisp light-first SaaS aesthetic with subtle blue glass cards" },
      { name: "Content & Blog CMS", detail: "Structured Insights & Tech News articles for inbound search traffic" },
    ],
    screenshots: [
      {
        src: "/projects/paxtechs.png",
        caption: "PaxTechs homepage hero with floating Trading System and System Health telemetry cards",
      },
    ],
    result:
      "Launched paxtechs.com as a standalone commercial sub-brand of BullRise supporting organic search growth and B2B inquiries.",
    learned:
      "Pairing crisp product-style UI previews with technical SEO from day one builds immediate engineering credibility.",
  },
  {
    slug: "fluteon",
    title: "Fluteon",
    subtitle: "Full-Stack Women's Formal Wear E-Commerce Platform",
    outcome:
      "Engineered on MERN with 100+ listings, Super Coin rewards, AI Chat Assistant, Cloudinary optimization, and Brevo emails.",
    categories: ["MERN", "Web App"],
    tech: ["MERN", "Redux Toolkit", "Cloudinary", "Firebase", "Brevo"],
    year: "2025",
    role: "Lead Freelance Full Stack Developer",
    image: "/projects/fluteon.png",
    imageAlt: "Fluteon live e-commerce store screenshot showing Formal Pants catalog",
    liveUrl: "https://www.fluteon.com/",
    githubUrl: "",
    featured: true,
    problem:
      "Fluteon needed a scalable custom e-commerce storefront for women's formal wear (blazers, satin shirts, formal pants, skirts) with loyalty rewards, partner onboarding, real-time order updates, and automated customer emails.",
    solution:
      "I built Fluteon end-to-end on the MERN stack with Redux Toolkit, integrating a Super Coin rewards loop, order cancellation flows, AI Chat Assistant, Cloudinary automated image transformations, Brevo post-purchase emails, MFA security, and GitHub Actions CI/CD.",
    features: [
      "100+ product catalog across Blazers, Shirts, Skirts, Tops & Formal Pants with discount badges",
      "Super Coin rewards wallet, Become a Partner portal, and integrated AI Chat Assistant",
      "Role-based admin dashboard with full order tracking and Brevo automated email updates",
      "Cloudinary transformation resizing across 1,000+ images and Render + GitHub Actions CI/CD",
    ],
    techBreakdown: [
      { name: "MERN + Redux Toolkit", detail: "Predictable cart, category filters, and real-time order state" },
      { name: "Cloudinary + Firebase", detail: "Automated responsive product imagery and real-time sync" },
      { name: "Brevo Mailing", detail: "Automated post-purchase order confirmation and customer updates" },
      { name: "GitHub Actions + Render", detail: "Automated CI/CD pipeline cutting deployment time by 60%" },
    ],
    screenshots: [
      {
        src: "/projects/fluteon.png",
        caption: "Fluteon storefront catalog with category shortcuts, pricing badges, and WhatsApp support",
      },
    ],
    result:
      "Supported 1,000+ user interactions and a 50% traffic surge cleanly—improving customer retention by 20%, reducing load time by 35%, and boosting admin efficiency by 30%.",
    learned:
      "Automating media transformations via Cloudinary and post-purchase emails via Brevo removes huge operational bottlenecks as catalogs grow.",
  },
  {
    slug: "nhotels",
    title: "StayByHour (Natasha Hotels)",
    subtitle: "Hourly & Day-Use Hotel Booking Platform",
    outcome:
      "City-by-city hourly and full-day hotel search engine with time-slot selection, couple-friendly filters, and hotel partner onboarding.",
    categories: ["Web App", "Dashboard"],
    tech: ["React", "Vite", "Tailwind CSS", "Booking Search", "Partner Portal"],
    year: "2026",
    role: "Full Stack Developer",
    image: "/projects/nhotels.png",
    imageAlt: "StayByHour Natasha Hotels live booking website screenshot",
    liveUrl: "https://www.nhotels.in/",
    githubUrl: "",
    featured: true,
    problem:
      "Travelers needing short 3-to-12 hour transit or day-use stays are forced to pay full-night hotel tariffs on traditional OTA sites without flexible check-in time controls.",
    solution:
      "I built StayByHour (Natasha Hotels) with an intuitive dual-mode search bar (Hourly Stay vs Full-Day Stay), city quick-picks across major Indian metros, duration selectors (3, 6, 12 hours), transparent pricing, and a 'List Your Hotel' partner portal.",
    features: [
      "Dual-mode Hourly Stay & Full-Day Stay search with Date, Check-in Time, and 3/6/12-Hour duration",
      "Quick-select city chips for Mumbai, Delhi, Bangalore, Chennai, Hyderabad, Kolkata, Pune & Lucknow",
      "Couple-friendly filters, wallet cashback incentives, and guest reviews",
      "Dedicated 'List Your Hotel' partner onboarding and dark/light theme support",
    ],
    techBreakdown: [
      { name: "React + Vite", detail: "Snappy multi-filter hotel search and responsive booking cards" },
      { name: "Tailwind CSS", detail: "Clean hospitality palette with dark/light mode toggle" },
      { name: "Time-Slot Booking UX", detail: "Custom check-in time and 3/6/12-hour slot picker" },
      { name: "Partner Listing Flow", detail: "Dedicated hotel partner onboarding and offers management" },
    ],
    screenshots: [
      {
        src: "/projects/nhotels.png",
        caption: "StayByHour hourly & day-use hotel search interface across major Indian cities",
      },
    ],
    result:
      "Delivered a complete consumer booking and hotel onboarding frontend tailored to flexible hourly hospitality.",
    learned:
      "Reducing booking search to four clear inputs (City, Date, Time, Duration) makes hourly stays feel effortless on both mobile and desktop.",
  },
  {
    slug: "vuronix",
    title: "Vuronix",
    subtitle: "Digital & Growth Studio + Courses Platform",
    outcome:
      "Modern agency & academy site featuring floating capability cards, live SLA metrics, featured work, and professional courses.",
    categories: ["Landing Page", "Web App"],
    tech: ["React", "Vite", "Tailwind CSS", "Motion UI", "Course Showcase"],
    year: "2026",
    role: "Full Stack Developer",
    image: "/projects/vuronix.png",
    imageAlt: "Vuronix live website screenshot",
    liveUrl: "https://www.vuronix.com/",
    githubUrl: "",
    featured: true,
    problem:
      "Vuronix needed a unified digital presence that communicates both high-impact agency engineering (3D apps, WhatsApp AI chatbots, marketplace SLA ops) and professional training courses.",
    solution:
      "I designed and built a light-first architectural landing system with floating service callout cards, animated capability marquee, quantified trust metrics (25+ projects, 99.8% SLA, 24/7 AI), and dedicated routes for Services, Courses, Client Work, Team, and Blog.",
    features: [
      "Surround-hero floating capability cards linking directly to Web & 3D Apps, Brand Identity, AI & Marketplace Ops",
      "Quantified studio KPI bar (25+ Live Projects, 15+ Clients, 99.8% Dispatch SLA, 24/7 AI)",
      "Multi-page navigation covering Services, Courses, We Worked, Our Team, Blog, FAQ & Contact",
      "Dark/light theme toggle and strategy call conversion funnel",
    ],
    techBreakdown: [
      { name: "React + Vite", detail: "Fast SPA routing across Services, Courses, Blog, and Case Work" },
      { name: "Tailwind CSS", detail: "Subtle architectural grid with vivid indigo-to-emerald gradients" },
      { name: "Interactive Marquee", detail: "Horizontal capabilities ticker highlighting popular services" },
      { name: "Responsive Layout", detail: "Adaptive floating bento cards collapsing cleanly on mobile" },
    ],
    screenshots: [
      {
        src: "/projects/vuronix.png",
        caption: "Vuronix hero with floating service cards, SLA stats, and capability ticker",
      },
    ],
    result:
      "Positioned Vuronix as a full-spectrum digital studio and course platform with clear service-to-call conversion paths.",
    learned:
      "Using crisp quantified SLA numbers directly below hero CTAs gives prospective B2B clients immediate confidence.",
  },
  {
    slug: "greatpopularband",
    title: "Great Popular Band",
    subtitle: "Wedding Baraat & Royal Event Entertainment",
    outcome:
      "Heritage wedding entertainment showcase highlighting 35+ years, 5,000+ weddings, interactive slides, gallery, and packages.",
    categories: ["Landing Page"],
    tech: ["React", "Vite", "Tailwind CSS", "Interactive Carousel", "Gallery"],
    year: "2026",
    role: "Full Stack Developer",
    image: "/projects/greatpopularband.png",
    imageAlt: "Great Popular Band live website screenshot",
    liveUrl: "https://www.greatpopularband.com/",
    githubUrl: "",
    featured: true,
    problem:
      "A 35-year heritage wedding entertainment brand relied solely on word-of-mouth and directory listings without an elevated digital showcase for high-ticket royal baraat bookings.",
    solution:
      "I built a celebratory, royal-gold and maroon themed web experience showcasing Punjabi Dhol, DJ on Wheels, Vintage Cars, Royal Baggis, and Pyro Effects with interactive hero slides, celebration gallery, package tiers, and instant phone booking.",
    features: [
      "Multi-slide hero showcase highlighting Royal Baggi Entrances, Baraat Bands, and Vintage Cars",
      "Trust bar displaying 35+ Years of Excellence, 5,000+ Successful Weddings, and 4.9 Google Rating",
      "Dedicated Gallery, Packages, Services, and direct click-to-call header (+91 86309 20806)",
      "Mobile-friendly inquiry flow tailored to families booking wedding processions",
    ],
    techBreakdown: [
      { name: "React + Vite", detail: "Smooth carousel transitions and multi-section navigation" },
      { name: "Tailwind CSS", detail: "Custom royal gold, ivory, and deep maroon brand palette" },
      { name: "Media Gallery", detail: "Optimized celebration showcases and package comparison blocks" },
      { name: "Direct Call CTA", detail: "Persistent header phone action for high-intent family inquiries" },
    ],
    screenshots: [
      {
        src: "/projects/greatpopularband.png",
        caption: "Great Popular Band royal hero carousel with Google rating and legacy stats",
      },
    ],
    result:
      "Gave a 35-year offline heritage brand a polished digital flagship capable of converting premium wedding inquiries.",
    learned:
      "Matching typography, color warmth, and instant phone CTAs to the client's industry drives higher engagement than generic SaaS templates.",
  },
  {
    slug: "stockflow",
    title: "StockFlow",
    subtitle: "Unified Inventory, Sales, Purchase & Reporting Workspace",
    outcome:
      "Connected Sales, Purchase, Stock ledger, and financial Reports in one real-time business panel.",
    categories: ["Web App", "Dashboard"],
    tech: ["Next.js", "Tailwind CSS", "Zustand", "REST APIs"],
    year: "2026",
    role: "Full Stack Engineer & UI Designer",
    image: "/projects/stockflow.svg",
    imageAlt: "StockFlow inventory management dashboard interface",
    liveUrl: "",
    githubUrl: "https://github.com/",
    featured: false,
    problem:
      "Small and mid-sized distributors often track purchases in spreadsheets, invoices in separate billing tools, and warehouse counts manually—causing stockouts, duplicate reorders, and slow month-end reconciliation.",
    solution:
      "I architected StockFlow with a shared normalized Zustand store synced to modular Next.js App Router views. Every sales order or purchase receipt updates available stock, valuation metrics, and low-stock alerts automatically in real time without page reloads.",
    features: [
      "Connected Sales, Purchase, Stock Ledger, and Reports modules sharing one source of truth",
      "Instant SKU search, batch/warehouse filtering, and automated low-stock reorder thresholds",
      "Keyboard-friendly invoice & purchase order builder with GST/tax breakdown",
      "Exportable daily, weekly, and category-wise profit & stock movement reports",
    ],
    techBreakdown: [
      { name: "Next.js App Router", detail: "Fast route transitions, server-rendered shell, and clean URL state" },
      { name: "Zustand", detail: "Lightweight atomic state across Sales, Purchase, and Stock slices" },
      { name: "Tailwind CSS", detail: "Dense, scannable data tables with dark-first contrast tokens" },
      { name: "RESTful API Layer", detail: "Optimistic UI updates with rollback on validation errors" },
    ],
    screenshots: [
      {
        src: "/projects/stockflow.svg",
        caption: "Live stock KPIs, low-stock alerts, and connected sales-purchase flow",
      },
    ],
    result:
      "Cut manual stock reconciliation time by eliminating double data entry between billing and warehouse sheets, while keeping table interactions snappy under 16ms.",
    learned:
      "Designing business panels around keyboard navigation and predictable state slices matters far more to daily operators than flashy charts.",
  },
  {
    slug: "fleetpulse",
    title: "FleetPulse",
    subtitle: "Fleet Rental & Live GPS Dispatch Panel",
    outcome:
      "Real-time vehicle tracking, booking dispatch, and maintenance alerts for a transport operator.",
    categories: ["MERN", "Dashboard"],
    tech: ["MongoDB", "Express.js", "React", "Node.js", "Socket.io", "Leaflet"],
    year: "2026",
    role: "Full Stack Developer",
    image: "/projects/fleetpulse.svg",
    imageAlt: "FleetPulse live GPS map and fleet operations dashboard",
    liveUrl: "",
    githubUrl: "https://github.com/",
    featured: false,
    problem:
      "Transport managers had to call drivers individually for location updates, track rental contracts in disconnected files, and often missed scheduled vehicle servicing.",
    solution:
      "I built FleetPulse on the MERN stack with Socket.io WebSocket channels streaming vehicle coordinates onto an interactive Leaflet map alongside booking timelines, driver assignments, and trip status controls.",
    features: [
      "Live GPS telemetry streaming via Socket.io onto clustered Leaflet map markers",
      "Rental booking calendar with conflict detection and automated trip status transitions",
      "Driver roster, trip logs, fuel expense entries, and service due notifications",
      "Role-based access for dispatchers, fleet owners, and operations staff",
    ],
    techBreakdown: [
      { name: "React + Leaflet", detail: "Smooth map pan/zoom, custom vehicle pins, and route polylines" },
      { name: "Node.js + Express.js", detail: "REST APIs for bookings, vehicles, drivers, and billing records" },
      { name: "Socket.io", detail: "Low-latency bi-directional GPS coordinates and alert broadcasts" },
      { name: "MongoDB", detail: "Indexed trip histories and geospatial vehicle coordinate documents" },
    ],
    screenshots: [
      {
        src: "/projects/fleetpulse.svg",
        caption: "Live fleet dispatch map paired with active trip status and vehicle health",
      },
    ],
    result:
      "Replaced manual phone check-ins with a single live dispatch screen, giving operations teams instant visibility into active, idle, and maintenance-due vehicles.",
    learned:
      "Throttling WebSocket marker updates and memoizing map layers keeps Leaflet smooth at 60fps even with dozens of active moving vehicles.",
  },
];

export function getProjectBySlug(slug) {
  return PROJECTS.find((project) => project.slug === slug) || null;
}
