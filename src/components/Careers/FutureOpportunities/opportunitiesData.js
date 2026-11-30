import {
  FaCode,
  FaLayerGroup,
  FaBrain,
  FaRobot,
  FaPalette,
  FaMobileAlt,
  FaBullhorn,
} from "react-icons/fa";

const opportunities = [
  {
    id: "full-stack-developer",
    title: "Full Stack Developer",
    department: "Engineering",
    employmentType: "Full-Time",
    location: "Bengaluru / Hybrid",
    experience: "1–3 Years",
    icon: FaCode,
    shortDescription:
      "Design, build, and scale end-to-end web applications, REST/GraphQL APIs, and cloud-ready enterprise platforms.",
    fullDescription:
      "As a Full Stack Developer at CraffixWeb Technologies, you will architect and deliver high-performance web applications from database schema design to responsive frontend interfaces. You will collaborate closely with product leads and AI engineers to ship reliable software for global clients.",
    responsibilities: [
      "Architect and develop responsive frontend interfaces using React and modern CSS.",
      "Build secure, scalable backend services and RESTful APIs with Node.js and relational/NoSQL databases.",
      "Integrate third-party APIs, authentication flows, and cloud storage services.",
      "Write clean, maintainable code, perform peer code reviews, and optimize application performance.",
    ],
    skills: ["React.js", "Node.js", "TypeScript", "PostgreSQL / MongoDB", "REST APIs", "Git & Docker"],
    qualifications:
      "Bachelor's degree in Computer Science, Engineering, or equivalent practical experience in full-stack web development.",
    preferredSkills: ["Next.js", "AWS / Cloud Deployment", "CI/CD Pipelines", "Automated Testing"],
    applicationInstructions:
      "Submit your updated resume along with links to live web applications or GitHub repositories you have built.",
  },
  {
    id: "mern-stack-developer",
    title: "MERN Stack Developer",
    department: "Engineering",
    employmentType: "Full-Time",
    location: "Bengaluru / Remote",
    experience: "1–3 Years",
    icon: FaLayerGroup,
    shortDescription:
      "Develop fast, modular MongoDB, Express, React, and Node.js applications with clean state management and APIs.",
    fullDescription:
      "We are looking for a MERN Stack Developer who thrives on building modern JavaScript applications end to end. You will work on SaaS dashboards, enterprise portals, and customer-facing web platforms using the MongoDB, Express.js, React, and Node.js ecosystem.",
    responsibilities: [
      "Build reusable React components and responsive layouts with smooth user interactions.",
      "Develop Express.js middleware, authentication (JWT/OAuth), and MongoDB aggregation pipelines.",
      "Optimize API latency, database indexing, and frontend bundle performance.",
      "Collaborate with UI/UX designers to translate Figma prototypes into production code.",
    ],
    skills: ["MongoDB", "Express.js", "React.js", "Node.js", "JavaScript (ES6+)", "Tailwind / CSS3"],
    qualifications:
      "Proven experience building and deploying at least 2 production-grade MERN stack applications.",
    preferredSkills: ["Redux Toolkit / Zustand", "Redis Caching", "WebSockets", "TypeScript"],
    applicationInstructions:
      "Include your GitHub profile or deployed MERN project URLs in your application.",
  },
  {
    id: "prompt-engineer",
    title: "Prompt Engineer",
    department: "AI & Data",
    employmentType: "Full-Time",
    location: "Remote / Hybrid",
    experience: "1–2 Years",
    icon: FaBrain,
    shortDescription:
      "Craft, evaluate, and optimize structured prompts, RAG workflows, and LLM evaluation pipelines for AI products.",
    fullDescription:
      "As a Prompt Engineer, you will design reliable prompting strategies, few-shot templates, and structured output schemas that power CraffixWeb's AI assistants, automation workflows, and enterprise copilot tools.",
    responsibilities: [
      "Design, test, and iterate system prompts, chain-of-thought workflows, and tool-calling schemas.",
      "Build automated evaluation benchmarks to measure accuracy, hallucination rates, and latency.",
      "Collaborate with AI and Full Stack engineers to integrate prompts into RAG and agent pipelines.",
      "Document prompt patterns, safety guardrails, and domain-specific tuning guidelines.",
    ],
    skills: ["LLM Prompting", "OpenAI / Gemini APIs", "JSON Schema", "RAG Concepts", "Python / JS", "Evaluation Metrics"],
    qualifications:
      "Strong analytical writing, systematic testing mindset, and hands-on experience with commercial or open-weight LLMs.",
    preferredSkills: ["LangChain / LlamaIndex", "Vector Databases", "Fine-tuning Workflows", "A/B Testing"],
    applicationInstructions:
      "Share examples of complex prompt systems, AI workflows, or evaluation frameworks you have designed.",
  },
  {
    id: "ai-engineer",
    title: "AI Engineer",
    department: "AI & Data",
    employmentType: "Full-Time",
    location: "Bengaluru / Hybrid",
    experience: "2–4 Years",
    icon: FaRobot,
    shortDescription:
      "Build production AI agents, retrieval-augmented generation systems, and intelligent automation backends.",
    fullDescription:
      "Join CraffixWeb's AI engineering team to architect and deploy production AI systems—from document intelligence and semantic search to autonomous workflow agents integrated into enterprise software.",
    responsibilities: [
      "Design and deploy scalable LLM-powered services, RAG pipelines, and multi-step AI agents.",
      "Implement vector indexing, embedding pipelines, and hybrid search for enterprise knowledge bases.",
      "Monitor model performance, token efficiency, latency, and safety guardrails in production.",
      "Work with product teams to turn client business problems into measurable AI-driven features.",
    ],
    skills: ["Python", "FastAPI", "LLMs & RAG", "Vector DBs (Pinecone/pgvector)", "OpenAI / Gemini SDKs", "Docker"],
    qualifications:
      "B.Tech/B.E. or equivalent experience in software engineering with strong production AI/ML integration background.",
    preferredSkills: ["PyTorch", "LangGraph", "Streaming APIs", "MLOps & Observability"],
    applicationInstructions:
      "Attach your resume and link any AI repositories, demos, or technical write-ups.",
  },
  {
    id: "ui-ux-designer",
    title: "UI/UX Designer",
    department: "Design",
    employmentType: "Full-Time",
    location: "Bengaluru / Remote",
    experience: "1–3 Years",
    icon: FaPalette,
    shortDescription:
      "Craft intuitive user journeys, wireframes, design systems, and high-craft interfaces for web and mobile apps.",
    fullDescription:
      "As a UI/UX Designer at CraffixWeb, you will own the visual and interaction quality of client websites, SaaS dashboards, and mobile apps—turning complex workflows into clean, accessible, high-converting experiences.",
    responsibilities: [
      "Conduct user research, create information architecture, user flows, and interactive wireframes.",
      "Design high-fidelity UI mockups and scalable component design systems in Figma.",
      "Partner closely with frontend engineers during implementation to ensure pixel-accurate delivery.",
      "Iterate on designs using usability feedback, analytics, and accessibility best practices.",
    ],
    skills: ["Figma", "Design Systems", "Wireframing & Prototyping", "Responsive UI", "User Research", "Accessibility"],
    qualifications:
      "Strong portfolio demonstrating web/mobile product design, typography hierarchy, and problem-solving.",
    preferredSkills: ["Motion / Micro-interaction Design", "HTML/CSS Fundamentals", "Design Tokens", "SaaS UX"],
    applicationInstructions:
      "A portfolio link (Behance, Dribbble, Figma, or personal site) is strongly recommended with your application.",
  },
  {
    id: "mobile-app-developer",
    title: "Mobile App Developer",
    department: "Mobile",
    employmentType: "Full-Time",
    location: "Bengaluru / Hybrid",
    experience: "1–3 Years",
    icon: FaMobileAlt,
    shortDescription:
      "Build smooth, reliable cross-platform iOS and Android applications using React Native or Flutter.",
    fullDescription:
      "We are seeking a Mobile App Developer to build performant, user-friendly iOS and Android applications for startups and enterprise clients, integrating real-time APIs, push notifications, and offline-first capabilities.",
    responsibilities: [
      "Develop cross-platform mobile apps using React Native or Flutter with clean architecture.",
      "Integrate REST/GraphQL APIs, push notifications, deep linking, and secure local storage.",
      "Profile and optimize app startup time, animations (60fps), and memory usage.",
      "Manage App Store and Google Play Store build, signing, and release workflows.",
    ],
    skills: ["React Native / Flutter", "TypeScript / Dart", "REST APIs", "State Management", "Push Notifications", "Git"],
    qualifications:
      "Hands-on experience shipping at least one mobile application to Google Play Store or Apple App Store.",
    preferredSkills: ["Native Modules (Swift/Kotlin)", "Offline Sync", "Firebase", "CI/CD for Mobile"],
    applicationInstructions:
      "Include links to published apps or mobile project repositories in your application.",
  },
  {
    id: "digital-marketing-executive",
    title: "Digital Marketing Executive",
    department: "Marketing",
    employmentType: "Full-Time",
    location: "Bengaluru / Hybrid",
    experience: "1–2 Years",
    icon: FaBullhorn,
    shortDescription:
      "Drive organic growth, SEO, performance campaigns, and B2B brand visibility for CraffixWeb and clients.",
    fullDescription:
      "As a Digital Marketing Executive, you will plan and execute multi-channel growth campaigns—combining technical SEO, LinkedIn/social storytelling, and performance analytics to generate qualified leads and strengthen brand authority.",
    responsibilities: [
      "Execute SEO strategies, keyword research, and on-page optimization to grow organic traffic.",
      "Plan and manage LinkedIn, Instagram, and Google Ads campaigns focused on B2B lead generation.",
      "Collaborate with content and design teams to produce case studies, landing copy, and creatives.",
      "Track campaign KPIs, conversion funnels, and ROI using Google Analytics and Search Console.",
    ],
    skills: ["SEO & SEM", "Google Analytics", "Meta & LinkedIn Ads", "Content Strategy", "Copywriting", "Lead Generation"],
    qualifications:
      "Bachelor's degree in Marketing, Business, or related field with hands-on digital campaign experience.",
    preferredSkills: ["B2B SaaS Marketing", "Email Automation", "CRM Tools", "A/B Landing Page Testing"],
    applicationInstructions:
      "Share your resume and highlight measurable campaign results or growth metrics you have achieved.",
  },
];

export default opportunities;
