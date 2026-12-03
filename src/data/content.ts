export interface NavItem {
  label: string;
  href: string;
}

export interface ProductItem {
  id: string;
  name: string;
  tagline: string;
  slogan: string;
  statement: string;
  vision: string;
  motto: string;
  status: "Flagship Live" | "In Development" | "Research & Lab";
  description: string;
  pillars: {
    word: string;
    description: string;
  }[];
  features: {
    title: string;
    description: string;
  }[];
  audience: string;
  ctaText: string;
  demoUrl?: string;
}

export interface TechItem {
  name: string;
  category: "Frontend & Mobile" | "Backend & Database" | "AI & Intelligent Workflows" | "Cloud & Automation";
  description: string;
  highlight?: boolean;
}

export const siteConfig = {
  name: "RK TECHNOCRAFT",
  legalName: "RK Technocraft",
  tagline: "INNOVATING PRODUCTS • BUILDING PROJECTS",
  heroHeadline: "Ideas Deserve More Than Just Ideas. They Deserve Engineering.",
  heroSubheadline:
    "We design, develop and engineer proprietary digital products and purposeful software projects built for real-world impact.",
  aboutHeadline: "Engineering Ideas Into Impact.",
  aboutSummary:
    "RK TECHNOCRAFT is a modern technology studio dedicated to building proprietary digital products and engineering original software projects from the ground up.",
  founder: {
    name: "Rahim Khan",
    role: "Founder",
    title: "A Message From the Founder",
    quote: "Engineering isn't merely writing lines of code; it is the discipline of turning ambitious thoughts into enduring, scalable reality.",
    socials: {
      linkedin: "https://www.linkedin.com/in/rahim-khan-a4386838b/",
      instagram: "https://www.instagram.com/mr_rahim_1111/"
    },
    note: [
      "When we founded RK TECHNOCRAFT, the vision was clear: to build an authentic engineering studio focused on creating meaningful digital products and ambitious technology projects from the ground up.",
      "In a technology landscape full of hype, lasting impact comes from dependable architectures, clean design, and purpose-built engineering. Through flagship projects like CampusGrow and our ongoing product labs, our standard remains uncompromising.",
      "We treat every line of code, every system design, and every product interaction as an engineering craft — turning bold ideas into live, scalable projects."
    ]
  },
  socials: {
    email: "support.rk.technocraft@gmail.com",
    linkedin: "https://www.linkedin.com/in/rk-technocraft-47a462450/",
    instagram: "https://www.instagram.com/rk_technocraft.official/"
  },
  contact: {
    heading: "Have an Idea or Question? Let's Connect.",
    subheading: "Want to learn more about CampusGrow, share feedback on our projects, or connect with our team? Reach out directly.",
    emailPlaceholder: "support.rk.technocraft@gmail.com",
    location: "Global Engineering & Technology Operations",
    topics: [
      "CampusGrow Platform",
      "Project Collaboration",
      "Product Feedback",
      "General Inquiry"
    ]
  }
};

export const navItems: NavItem[] = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Founder", href: "#founder" },
  { label: "Contact", href: "#contact" }
];

export const products: ProductItem[] = [
  {
    id: "campusgrow",
    name: "CampusGrow",
    tagline: "Your Personal Learning Companion for Your Engineering Journey.",
    slogan: "Grow Beyond the Classroom.",
    statement:
      "Engineering education should be more than attending lectures, memorizing concepts, and preparing for examinations. Students should have the opportunity to explore, experiment, build, and turn their ideas into reality.",
    vision:
      "To empower every engineering student to become a confident creator, independent learner, and problem solver — equipped with the practical skills to turn ideas into impact.",
    motto: "Learn beyond theory. Build beyond imagination. Grow beyond the classroom.",
    status: "Flagship Live",
    audience: "Engineering Students, Aspiring Developers & Academic Communities",
    description:
      "CampusGrow is a student-focused learning platform created to bridge the gap between theoretical education and practical technology skills. Our goal is to help engineering students learn beyond their academic curriculum, explore technologies, develop practical knowledge, and gain the confidence to create their own digital products. Whether a student is taking their first steps into programming or exploring full-stack development, CampusGrow aims to make the learning journey more approachable, structured, and engaging.",
    pillars: [
      {
        word: "Learn",
        description: "Build a stronger understanding of technology and programming."
      },
      {
        word: "Explore",
        description: "Discover technologies beyond the traditional classroom curriculum."
      },
      {
        word: "Build",
        description: "Develop the confidence to turn ideas into practical projects."
      },
      {
        word: "Grow",
        description: "Progress continuously as a learner and future technology creator."
      }
    ],
    features: [
      {
        title: "Curated Engineering Curriculum",
        description:
          "Structured learning paths designed by practitioners, breaking complex engineering subjects into progressive, digestible modules."
      },
      {
        title: "Practical Learning Milestones",
        description:
          "Hands-on project tracks that transition students from theoretical rote learning into tangible, GitHub-ready software artifacts."
      },
      {
        title: "Skill Mastery Tracking",
        description:
          "Intelligent competency analytics giving learners a clear visual benchmark of their technical proficiencies and career readiness."
      },
      {
        title: "Engineering Resource Hub",
        description:
          "Centralized repository of curated code repositories, cheat sheets, API references, and open-source contributions."
      }
    ],
    ctaText: "Explore CampusGrow",
    demoUrl: "https://campus-grow.vercel.app"
  }
];

export const technologies: TechItem[] = [
  {
    name: "Next.js",
    category: "Frontend & Mobile",
    description: "App Router, Server Components, and Turbopack for lightning-fast corporate platforms.",
    highlight: true
  },
  {
    name: "Tailwind CSS",
    category: "Frontend & Mobile",
    description: "Utility-first design engine delivering bespoke, sleek, responsive design systems.",
    highlight: true
  },
  {
    name: "Flutter",
    category: "Frontend & Mobile",
    description: "Cross-platform native mobile applications with single-codebase velocity and fluidity.",
    highlight: false
  },
  {
    name: "Node.js",
    category: "Backend & Database",
    description: "High-concurrency asynchronous runtime powering scalable APIs and microservices.",
    highlight: true
  },
  {
    name: "Supabase",
    category: "Backend & Database",
    description: "Open source Firebase alternative: Instant Auth, Realtime Postgres, and Edge Functions.",
    highlight: true
  },
  {
    name: "PostgreSQL",
    category: "Backend & Database",
    description: "Enterprise-grade relational database with ACID compliance and vector extension support.",
    highlight: true
  },
  {
    name: "APIs & Microservices",
    category: "Backend & Database",
    description: "RESTful endpoints, GraphQL schemas, and webhook bridges designed for interoperability.",
    highlight: false
  },
  {
    name: "LangChain",
    category: "AI & Intelligent Workflows",
    description: "Composing structured LLM prompts, chains, tool-calling agents, and memory stores.",
    highlight: true
  },
  {
    name: "RAG Systems",
    category: "AI & Intelligent Workflows",
    description: "Retrieval-Augmented Generation connecting LLMs with private proprietary databases.",
    highlight: true
  },
  {
    name: "n8n Automation",
    category: "AI & Intelligent Workflows",
    description: "Visual workflow orchestrator integrating webhooks, internal systems, and automated triggers.",
    highlight: true
  },
  {
    name: "DevOps & CI/CD",
    category: "Cloud & Automation",
    description: "GitHub Actions, automated test pipelines, containerization, and zero-downtime rollouts.",
    highlight: true
  }
];

export const whyUsPrinciples = [
  {
    number: "01",
    title: "Product-Focused Thinking",
    description:
      "We build and maintain our own proprietary projects from the ground up, focusing deeply on user retention, product lifecycle, and genuine real-world usefulness."
  },
  {
    number: "02",
    title: "Purpose-Driven Engineering",
    description:
      "We don't engineer complexity for the sake of it. Every architecture decision and technology choice is measured against usability, reliability, and long-term maintainability."
  },
  {
    number: "03",
    title: "Practical Innovation",
    description:
      "We avoid artificial intelligence theater and hype. We build tested software systems, intelligent workflows, and modern learning tools that solve actual problems."
  },
  {
    number: "04",
    title: "Scalable Architecture",
    description:
      "From database indexing to serverless edge routing, we architect our projects to grow smoothly without demanding complete rewrites."
  },
  {
    number: "05",
    title: "Continuous Iteration & Craftsmanship",
    description:
      "Software is a living craft. We champion disciplined code quality, automated safety checks, and continuous refinement across design and execution."
  }
];
