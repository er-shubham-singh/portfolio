export const PROFILE = {
  name: "Shubham Singh",
  shortName: "Shubham",
  role: "Full Stack Developer & Co-Founder @ CoreCodeX",
  stackSummary: "Next.js, React, Node.js, MongoDB",
  title: "Full Stack Developer · Co-Founder at CoreCodeX (corecodex.co.in)",
  location: "Dehradun, India",
  availability: "Open for freelance & agency projects",
  availabilityNote: "Dehradun, India · Available worldwide",
  pitch:
    "I build fast, premium web apps, business panels, and growth systems that your team actually enjoys using.",
  email: "shubham.singh7985@gmail.com",
  phoneDisplay: "+91 9559506650",
  whatsappNumber: "919559506650",
  whatsappMessage:
    "Hi Shubham, I saw your portfolio and would like to discuss a project.",
  // Update with your exact profile handles
  github: "https://github.com/",
  linkedin: "https://linkedin.com/",
  corecodexUrl: "https://www.corecodex.co.in/",
  resumeUrl: "/resume.pdf",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://shubhamsingh.dev",
  stats: [
    { value: 30, suffix: "+", label: "Brands Scaled" },
    { value: 16, suffix: "+", label: "CoreCodeX Services" },
    { value: 2, suffix: "+", label: "Years Experience" },
  ],
  about: {
    heading: "Engineering products & growth systems that scale.",
    paragraphs: [
      "I'm Shubham Singh, a Full Stack Developer based in Dehradun, India, and Co-Founder & Technical Lead at CoreCodeX (corecodex.co.in) — a creative and digital growth studio with 30+ scaled brands.",
      "Across CoreCodeX, BullRise Pvt. Ltd. (where I conceptualized PaxTechs), and Novanectar Services, I specialize in full stack Next.js and MERN web apps, custom e-commerce admin panels, 3D interactive web experiences, WhatsApp AI automation, and marketplace scaling.",
      "Working with me gives you direct founder-level accountability: clear async updates, transparent scoping, clean maintainable code, and measurable business ROI.",
    ],
    highlights: [
      {
        title: "Direct founder access",
        detail: "Work directly with the engineer architecting and shipping your product.",
      },
      {
        title: "Full-stack + growth ROI",
        detail: "From clean code and 95+ Web Vitals to AI bots and marketplace ops.",
      },
      {
        title: "Fast, transparent delivery",
        detail: "Scoped milestones, staging previews, and reliable post-launch support.",
      },
    ],
    experience: [
      {
        role: "Co-Founder & Technical Lead",
        company: "CoreCodeX",
        companyUrl: "https://www.corecodex.co.in/",
        period: "2025 – Present",
        location: "Vadodara & Uttarakhand, India",
        current: true,
        summary:
          "Leading web/app engineering, 3D interactive tours, WhatsApp AI chatbots, and end-to-end digital growth systems across 30+ scaled brands (4.9/5.0 rated).",
        highlights: [
          "16+ services spanning Web/3D, AI automation & marketplaces",
          "Custom e-commerce stores, admin panels & scope estimators",
        ],
      },
      {
        role: "Full Stack Developer",
        company: "BullRise Pvt. Ltd.",
        companyUrl: "https://www.paxtechs.com/",
        period: "Mar 2026 – Present",
        location: "Dehradun, Uttarakhand",
        current: true,
        summary:
          "Developing client-facing React, Node.js, Express, and MongoDB applications and conceptualized PaxTechs (paxtechs.com) for custom software, SaaS, and AI delivery.",
        highlights: [
          "Scalable RESTful APIs & reusable frontend libraries",
          "Built PaxTechs client division from ground up",
        ],
      },
      {
        role: "Full Stack Developer",
        company: "Novanectar Services Pvt. Ltd.",
        period: "Aug 2025 – Feb 2026",
        location: "India",
        current: false,
        summary:
          "Delivered multi-client MERN/React applications, optimized backend services, integrated analytics dashboards, and validated APIs with Jest and Postman.",
        highlights: [
          "Sales, user activity & product analytics dashboards",
          "Jest unit tests & Postman API verification",
        ],
      },
      {
        role: "Full Stack Developer Intern",
        company: "Novanectar Services Pvt. Ltd.",
        period: "Jan 2025 – Apr 2025",
        location: "India",
        current: false,
        summary:
          "Collaborated on 3+ client projects with >90% code review rating and led a jewelry e-commerce platform boosting conversion by 30%.",
        highlights: [
          "Secure checkout, cart & MongoDB Atlas models",
          "Reusable UI components (-40% dev effort)",
        ],
      },
    ],
  },
};

export const NAV_LINKS = [
  { label: "Work", href: "/work", id: "work" },
  { label: "Services", href: "/services", id: "services" },
  { label: "Process", href: "/process", id: "process" },
  { label: "About", href: "/about", id: "about" },
  { label: "Contact", href: "/contact", id: "contact" },
];
