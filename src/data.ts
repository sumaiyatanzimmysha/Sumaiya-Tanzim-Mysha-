export const siteConfig = {
  name: "Sumaiya Tanzim Mysha",
  title: "Web Designer & Full-Stack Developer",
  email: "sumaiyatanzimmysha@gmail.com",
  socials: {
    linkedin: "https://www.linkedin.com/in/sumaiyatanzimmysha/",
    github: "https://github.com/sumaiyatanzimmysha"
  }
};

export const skills = {
  frontend: [
    "HTML", "CSS", "JavaScript", "React", "TypeScript", "Tailwind CSS", "Responsive Design", "Framer Motion"
  ],
  backend: [
    "Node.js", "Express", "Firebase", "Firestore", "Authentication", "Database Integration", "REST APIs"
  ],
  design: [
    "UI Design", "UX Design", "Wireframing", "Figma", "Responsive Layouts", "Design Systems", "Prototyping"
  ],
  development: [
    "Full-Stack Development", "Web Application Development", "CRUD Systems", "Booking Systems", "Dashboard Development", "Deployment & Hosting"
  ]
};

export type Project = {
  id: string;
  title: string;
  shortDescription: string;
  category: "Websites" | "Web Apps" | "UI/UX";
  technologies: string[];
  image: string;
  liveDemo?: string;
  sourceCode?: string;
  overview: string;
  problem: string;
  role: string;
  designApproach: string;
  devApproach: string;
  keyFeatures: string[];
  challenges: string;
  solution: string;
  screenshots: string[];
};

export const projects: Project[] = [
  {
    id: "premium-restaurant",
    title: "Gastronomie Web",
    shortDescription: "A premium restaurant website with menu, reservations, and admin dashboard.",
    category: "Websites",
    technologies: ["React", "Tailwind CSS", "Firebase", "Framer Motion"],
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=1200",
    liveDemo: "#",
    sourceCode: "#",
    overview: "A comprehensive digital presence for a high-end restaurant, featuring an interactive menu, online reservations, and a secure admin dashboard to manage bookings.",
    problem: "The client needed a modern website that reflected their fine-dining experience while also providing a seamless online booking system to reduce phone reservations.",
    role: "Lead UI/UX Designer & Full-Stack Developer",
    designApproach: "Focused on high-contrast, elegant typography and large, mouth-watering imagery to convey a premium feel. The booking flow was designed to be frictionless, taking less than 3 steps.",
    devApproach: "Built a fast, SEO-friendly React frontend. Integrated Firebase for real-time table availability and secure admin authentication for the management dashboard.",
    keyFeatures: [
      "Real-time reservation system",
      "Interactive, filterable digital menu",
      "Secure admin dashboard for managing bookings",
      "Responsive, mobile-first design"
    ],
    challenges: "Handling concurrent booking requests and ensuring the UI updated in real-time to prevent double-booking.",
    solution: "Implemented Firestore listeners to instantly reflect table availability across all active sessions, coupled with optimistic UI updates for a snappy user experience.",
    screenshots: [
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&q=80&w=1200"
    ]
  },
  {
    id: "booking-platform",
    title: "ReserveApp Pro",
    shortDescription: "A responsive booking web application with availability management.",
    category: "Web Apps",
    technologies: ["React", "TypeScript", "Node.js", "Express", "PostgreSQL"],
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=1200",
    liveDemo: "#",
    sourceCode: "#",
    overview: "A flexible scheduling and booking platform designed for service-based professionals to manage their calendars and client appointments.",
    problem: "Independent professionals often struggle with complex, bloated scheduling software that is hard to set up and confusing for clients.",
    role: "Full-Stack Developer",
    designApproach: "Created a minimalist, distraction-free interface focusing entirely on the calendar and available time slots. Utilized a calm color palette to reduce booking anxiety.",
    devApproach: "Developed a robust backend REST API to handle complex recurring scheduling logic and timezone conversions.",
    keyFeatures: [
      "Timezone-aware scheduling",
      "Automated email notifications",
      "Customizable service types and durations",
      "Client management dashboard"
    ],
    challenges: "Accurately handling timezone conversions between the professional and the client during the booking process.",
    solution: "Standardized all database timestamps to UTC and utilized robust client-side libraries to handle local timezone formatting purely on the presentation layer.",
    screenshots: [
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1200"
    ]
  },
  {
    id: "management-dashboard",
    title: "Nexus Dashboard",
    shortDescription: "A modern dashboard for managing website content and business data.",
    category: "Web Apps",
    technologies: ["React", "Tailwind CSS", "Recharts", "Firebase Auth"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1200",
    liveDemo: "#",
    sourceCode: "#",
    overview: "An internal management tool designed to aggregate business metrics, user data, and content into a single, cohesive interface.",
    problem: "The company was using fragmented spreadsheets and disparate tools, leading to data silos and slow reporting.",
    role: "Frontend Engineer & UI Designer",
    designApproach: "Prioritized data visualization and information architecture. Used a modular 'bento-box' layout for widgets to allow customizable dashboard views.",
    devApproach: "Focused on component reusability and performance. Implemented lazy loading for heavy chart components and utilized React Context for global state management.",
    keyFeatures: [
      "Interactive data visualizations",
      "Role-based access control",
      "Real-time data synchronization",
      "Exportable reports"
    ],
    challenges: "Rendering large datasets in charts without causing UI freezing or significant performance drops.",
    solution: "Implemented data pagination and virtualization techniques, and deferred chart rendering until the components were visible in the viewport.",
    screenshots: [
      "https://images.unsplash.com/photo-1543286386-2e659306cd6c?auto=format&fit=crop&q=80&w=1200"
    ]
  },
  {
    id: "cafe-brand",
    title: "Lumina Café",
    shortDescription: "A modern café website focused on branding and customer inquiries.",
    category: "Websites",
    technologies: ["HTML5", "CSS3", "JavaScript", "GSAP"],
    image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=1200",
    overview: "A highly visual, brand-focused website for a boutique café, designed to communicate their artisanal approach and unique atmosphere.",
    problem: "The café needed to translate their strong physical brand identity into a digital experience to attract a younger, design-conscious demographic.",
    role: "Web Designer & Frontend Developer",
    designApproach: "Employed a brutalist yet refined aesthetic with large typography, asymmetrical layouts, and high-quality photography. Used subtle scroll animations to create a dynamic feel.",
    devApproach: "Built with a lightweight stack to ensure lightning-fast load times. Utilized custom CSS animations and GSAP for complex scroll interactions.",
    keyFeatures: [
      "Immersive scroll-triggered animations",
      "Custom map integration for location",
      "Integrated contact and event inquiry forms",
      "CMS integration for menu updates"
    ],
    challenges: "Balancing complex animations with performance, particularly on mobile devices.",
    solution: "Optimized all assets, used CSS transforms instead of layout-altering properties for animations, and conditionally disabled heavy effects on low-power devices.",
    screenshots: [
      "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&q=80&w=1200"
    ]
  },
  {
    id: "finance-app-ui",
    title: "FinTech Mobile UI",
    shortDescription: "A comprehensive UI/UX design system for a modern financial application.",
    category: "UI/UX",
    technologies: ["Figma", "Prototyping", "Wireframing", "Design Systems"],
    image: "https://images.unsplash.com/photo-1616077168712-fc6c788db4af?auto=format&fit=crop&q=80&w=1200",
    overview: "A complete redesign of a mobile banking app, focusing on clarity, accessibility, and modern aesthetics.",
    problem: "The existing app was cluttered, making it difficult for users to find key features like transfers and statements.",
    role: "Lead UI/UX Designer",
    designApproach: "Conducted user research to identify pain points. Created a streamlined navigation system and a clean, high-contrast visual language.",
    devApproach: "Delivered a comprehensive Figma component library and interactive prototypes for developer handoff.",
    keyFeatures: [
      "Extensive Design System",
      "Interactive Prototypes",
      "User Flow Maps",
      "High-fidelity mockups"
    ],
    challenges: "Simplifying complex financial data into easily digestible visual components.",
    solution: "Used progressive disclosure to hide secondary information until needed, and designed clear data visualizations.",
    screenshots: [
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1200"
    ]
  }
];

export const services = [
  {
    title: "Website Design & Development",
    description: "Modern responsive websites for businesses, personal brands, restaurants, cafés, and startups."
  },
  {
    title: "Web Application Development",
    description: "Interactive full-stack applications with authentication, databases, dashboards, and business logic."
  },
  {
    title: "UI/UX Design",
    description: "Clean, intuitive interfaces designed around usability, accessibility, and responsive experiences."
  },
  {
    title: "Custom Business Systems",
    description: "Booking systems, management dashboards, admin panels, forms, databases, and other custom web solutions."
  }
];

export const processSteps = [
  {
    step: "01",
    title: "Discover",
    description: "Understand the idea, goals, users, and requirements."
  },
  {
    step: "02",
    title: "Design",
    description: "Create the structure, user experience, interface, and visual direction."
  },
  {
    step: "03",
    title: "Develop",
    description: "Build the responsive frontend, backend functionality, database, authentication, and integrations."
  },
  {
    step: "04",
    title: "Launch",
    description: "Test, optimize, deploy, and prepare the product for real users."
  }
];
