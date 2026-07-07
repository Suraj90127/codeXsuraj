export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  description: string;
  bullets: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  bullets: string[];
  tags: string[];
  demoUrl: string;
  githubUrl?: string;
  featured: boolean;
}

export interface AchievementItem {
  id: string;
  title: string;
  metric: string;
  description: string;
  iconName: string; // Lucide icon identifier
}

export interface SkillGroup {
  category: string;
  skills: { name: string; level: number; icon?: string }[];
}

export const PERSONAL_INFO = {
  name: "Suraj Gautam",
  role: "Full Stack Web & App AI Developer",
  email: "surajsingh26574@gmail.com",
  phone: "+91 7983247157",
  location: "Sector-2, Noida, India",
  portfolioUrl: "portfolio.bonehormart.com",
  summary: "Results-driven Full Stack Web & Mobile Developer with 3+ years of experience in building scalable, high-performance applications using HTML, CSS, JavaScript, React.js, Next.js, React Native, Android, Node.js, Express.js, MongoDB, and MySQL. Strong expertise in backend development, RESTful APIs, authentication, database design, cloud deployment, and performance optimization. Passionate about leveraging AI tools and modern AI frameworks to enhance development workflows, user experiences, and product innovation. Proven ability to collaborate with cross-functional teams and deliver secure, responsive, and production-ready digital solutions.",
  linkedinUrl: "https://linkedin.com", // standard placeholder
  twitterUrl: "https://twitter.com",
};

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: "speed",
    title: "Enhanced Application Speed",
    metric: "40%",
    description: "Increased web application speed using optimized coding, bundle-splitting, and caching techniques.",
    iconName: "Zap",
  },
  {
    id: "leadership",
    title: "Project Leadership Success",
    metric: "2 Weeks Early",
    description: "Led a team of 5 developers to deliver a complex client project ahead of schedule.",
    iconName: "Users",
  },
  {
    id: "deployments",
    title: "Responsive Deployments",
    metric: "10+ Sites",
    description: "Successfully deployed responsive websites within one year, enhancing client satisfaction index.",
    iconName: "Globe",
  },
  {
    id: "bugs",
    title: "Improved Code Quality",
    metric: "35% Less Bugs",
    description: "Reduced bug occurrences through effective state management, modular design, and rigid testing.",
    iconName: "ShieldAlert",
  },
  {
    id: "projects-count",
    title: "Total Completed Projects",
    metric: "40+ Projects",
    description: "Built and fine-tuned interactive apps, responsive landing pages, and complex admin portals.",
    iconName: "FolderHeart",
  }
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: "exp-1",
    role: "Full Stack Web & Mobile App Developer (MERN & React Native)",
    company: "Maxify Web Solutions Pvt. Ltd.",
    period: "03/2024 - Present",
    location: "Noida, Uttar Pradesh",
    description:
      "Building scalable web and mobile applications using MERN Stack, React Native, and modern cloud technologies for clients across multiple industries.",

    bullets: [
      "Developed and maintained full-stack web applications using React.js, Next.js, Node.js, Express.js, MongoDB, and MySQL.",
      "Built and deployed cross-platform mobile applications using React Native CLI and Expo with Firebase and REST API integrations.",
      "Designed secure and scalable backend architectures, authentication systems, admin dashboards, and real-time features.",
      "Integrated third-party services including payment gateways, Cloudinary, Firebase, and external APIs for business automation.",
      "Worked on healthcare, e-commerce, travel booking, logistics, AI-powered, and SaaS platforms with responsive and high-performance user experiences.",
      "Collaborated with designers, project managers, and cross-functional teams in Agile environments to deliver production-ready solutions on time."
    ]
  },

  {
    id: "exp-2",
    role: "Web Developer",
    company: "Maya Web Technology",
    period: "07/2023 - 12/2023",
    location: "Noida, India",
    description:
      "An elite IT Consultancy agency focused on high-traffic client projects.",

    bullets: [
      "Managed website development projects from initial wireframe design through completion, optimizing cross-browser and multi-platform compatibility.",
      "Worked closely with developers, project coordinators, and clients to align features with core business directives.",
      "Enhanced user experience by designing high-quality navigation systems, pagespeed optimization schemes, and precise graphics integration.",
      "Participated actively in daily stand-ups and agile sprint-planning meetings to manage priorities and resources.",
      "Managed a dedicated team of 5 developers, overseeing 15+ complex web projects simultaneously from initiation to launch.",
      "Redesigned the client customer portal from scratch, resulting in a 25% increase in weekly user engagement."
    ]
  },

  {
    id: "exp-3",
    role: "Web Developer Intern",
    company: "RS Technology",
    period: "01/2023 - 06/2023",
    location: "Noida, India",
    description:
      "A leading tech solutions provider specialized in advanced software prototypes.",

    bullets: [
      "Utilized HTML5, CSS3, JavaScript, React.js, and Next.js to build responsive and user-friendly web applications.",
      "Completed intensive training on advanced JavaScript concepts, asynchronous programming, APIs, and React architecture.",
      "Developed reusable components, custom hooks, and modern frontend patterns following industry best practices.",
      "Collaborated with senior developers on real-world projects and gained practical experience in Agile development workflows."
    ]
  }
];
export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Languages & Core Web",
    skills: [
      { name: "JavaScript", level: 90, icon: "Code2" },
      { name: "HTML5", level: 95, icon: "Html5" },
      { name: "CSS3", level: 90, icon: "Css3" },
      { name: "Responsive Web", level: 95, icon: "Expand" }
    ]
  },
  {
    category: "Frameworks & Libraries",
    skills: [
      { name: "React.js", level: 95, icon: "Atom" },
      { name: "Next.js", level: 85, icon: "Cpu" },
      { name: "Redux Toolkit / React Hooks", level: 90, icon: "Workflow" }
    ]
  },
  {
    category: "UI Styling Frameworks",
    skills: [
      { name: "Tailwind CSS", level: 95, icon: "Wind" },
      { name: "Material UI", level: 80, icon: "Palette" },
      { name: "Bootstrap", level: 85, icon: "Layers" }
    ]
  },
 {
    category: "Backend Engineering",
    skills: [
      { name: "Node.js", level: 95, icon: "Server" },
      { name: "Express.js", level: 95, icon: "Network" },
      { name: "REST APIs", level: 95, icon: "Network" },
      { name: "JWT Authentication", level: 92, icon: "Server" }
    ]
  },
  {
    category: "Databases & Cloud",
    skills: [
      { name: "MongoDB", level: 80, icon: "Database" },
      { name: "MySQL", level: 80, icon: "Database" },
      { name: "Firebase", level: 75, icon: "Cloud" },
      { name: "AWS", level: 70, icon: "Cloud" },
      { name: "Docker", level: 65, icon: "Server" }
    ]
  },
  {
    category: "Cloud & DevOps",
    skills: [
      { name: "AWS / VPS Deployment", level: 85, icon: "Server" },
      { name: "Cloudinary", level: 95, icon: "Network" },
      { name: "Git", level: 90, icon: "GitBranch" },
      { name: "GitHub", level: 95, icon: "Github" }
    ]
  },
  {
    category: "AI & Modern Tools",
    skills: [
      { name: "Claude AI", level: 90, icon: "Cpu" },
      { name: "ChatGPT", level: 95, icon: "Cpu" },
      { name: "AI-Assisted Development", level: 95, icon: "Workflow" },
      { name: "Prompt Engineering", level: 85, icon: "Code2" }
    ]
  }
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "proj-1",
    title: "E-Commerce Web Application",
    description: "A fully responsive e-commerce web platform engineered for high-speed catalog exploration and streamlined transactions.",
    bullets: [
      "Features highly optimized product grids supporting advanced search query filters and lazy-loading images.",
      "Exhibits complete mobile response layouts designed to ensure zero cart frictions across touchscreens.",
      "Integrates fully structured data feeds to enable quick page responses."
    ],
    tags: ["React.js", "Redux Toolkit", "Next.js", "Tailwind CSS", "Responsive Design"],
    demoUrl: "#",
    featured: true
  },
  {
    id: "proj-2",
    title: "Self-Planned Investor Portal",
    description: "A sophisticated investor interface created to showcase financial portfolios, properties, and project telemetry data cleanly.",
    bullets: [
      "Developed an intuitive dashboard ensuring easy property discovery and streamlined navigation layouts.",
      "Managed the full lifecycle of the product including system architecture, wireframing, and production deployment.",
      "Delivered a polished user-first layout utilizing subtle glassmorphism cues."
    ],
    tags: ["React.js", "Next.js", "State Management", "Tailwind CSS", "Vercel"],
    demoUrl: "#",
    featured: true
  },
  {
    id: "proj-3",
    title: "Project Management Consultancy (PMC)",
    description: "A powerful enterprise platform that delivers project consulting utilities with optimized load times and strict data privacy filters.",
    bullets: [
      "Secured 30% faster initial page load times by implementing custom client-side caching and script optimization.",
      "Engineered robust UI elements contributing to a recorded 99.99% system uptime status with robust access controls.",
      "Created highly immersive page scroll animations and sticky navigation panels for seamless desk-mobile transition."
    ],
    tags: ["React.js", "Next.js", "Express.js", "Optimized Cache", "Material UI"],
    demoUrl: "#",
    featured: true
  }
];
