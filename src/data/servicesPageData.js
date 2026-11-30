import {
  FaGlobe,
  FaLaptopCode,
  FaCogs,
  FaBullhorn,
  FaChartBar,
  FaPalette,
  FaVideo,
  FaPenNib
} from "react-icons/fa";

export const servicesData = [
  {
    id: "website-development",
    title: "Website Development",
    shortTitle: "Websites",
    icon: FaGlobe,
    description:
      "We create modern, responsive and visually engaging websites that help businesses establish a strong digital presence and deliver excellent user experiences.",
    showcase: [
      "Business Websites",
      "Corporate Websites",
      "Responsive Web Design",
      "Website Development",
      "Website Maintenance"
    ],
    overview:
      "Our website development team designs and builds high-performing, accessible, and search-optimized digital web experiences. Whether you need a corporate presence or a bespoke interactive website, we tailor every layout for performance, security, and conversion.",
    challenges: [
      "Low search visibility and outdated mobile experience",
      "High bounce rates caused by slow loading times",
      "Inconsistent branding across devices and viewports",
      "Difficulty updating content without technical overhead"
    ],
    whatWeProvide: [
      "Custom responsive design engineered with modern frameworks",
      "Mobile-first architecture ensuring seamless experience across screens",
      "Search Engine Optimization (SEO) best practices embedded into the code",
      "Fast page load optimization and cross-browser reliability",
      "Structured website maintenance and performance monitoring"
    ],
    capabilities: [
      "Single-page and multi-page web architecture",
      "Interactive component design and UI animations",
      "Content structure and conversion optimization",
      "Accessibility and core web vitals optimization"
    ],
    technologies: ["React", "HTML5", "CSS3", "JavaScript", "Node.js", "SEO Tools"],
    relatedServices: [
      { id: "application-development", title: "Application Development" },
      { id: "graphic-design", title: "Graphic Design" },
      { id: "digital-marketing", title: "Digital Marketing" }
    ]
  },
  {
    id: "application-development",
    title: "Application Development",
    shortTitle: "Apps",
    icon: FaLaptopCode,
    description:
      "We develop application experiences that help businesses streamline operations, connect with customers and support their digital requirements.",
    showcase: [
      "Web Applications",
      "Mobile Applications",
      "Application UI Development",
      "Application Development"
    ],
    overview:
      "From scalable cloud-based web portals to cross-platform mobile apps, we develop robust application experiences that solve real operational friction and engage users effortlessly.",
    challenges: [
      "Legacy desktop software that cannot be accessed on the go",
      "Disconnected user experiences between web and mobile devices",
      "Inefficient manual processes that slow team productivity",
      "Complex workflows requiring intuitive role-tailored interfaces"
    ],
    whatWeProvide: [
      "Single-page web applications built on scalable React architecture",
      "Cross-platform mobile apps for Android and multi-device use",
      "Modern application UI development focused on user ergonomics",
      "Secure user authentication and role-based permissions",
      "Smooth API integration connecting frontend interfaces to enterprise systems"
    ],
    capabilities: [
      "State-driven reactive user interfaces",
      "Real-time data synchronization and notifications",
      "Offline caching and resilient client data management",
      "Clean API client development and error handling"
    ],
    technologies: ["React", "React Native", "Redux", "Node.js", "REST APIs", "JWT"],
    relatedServices: [
      { id: "custom-software-development", title: "Custom Software Development" },
      { id: "website-development", title: "Website Development" },
      { id: "data-analytics", title: "Data Analytics" }
    ]
  },
  {
    id: "custom-software-development",
    title: "Custom Software Development",
    shortTitle: "Custom Software",
    icon: FaCogs,
    description:
      "We build software solutions tailored to specific business requirements, helping organizations improve workflows and address operational challenges.",
    showcase: [
      "Business Software",
      "Workflow Solutions",
      "Custom Application Development",
      "Software Solutions"
    ],
    overview:
      "Standard commercial software rarely fits complex business procedures. CraffixWeb engineers bespoke software solutions that match your exact operational hierarchies, data security needs, and process automation rules.",
    challenges: [
      "Rigid off-the-shelf software imposing incompatible workflows",
      "High ongoing SaaS licensing costs for underutilized features",
      "Data locked in isolated spreadsheets and non-communicating tools",
      "Lack of custom audit logs, hierarchy approvals, and reporting"
    ],
    whatWeProvide: [
      "Tailor-made CRM, ERP, and HRMS business systems",
      "Custom workflow automation pipelines reducing manual repetition",
      "Secure multi-tiered role-based access control (RBAC)",
      "Automated document processing and business reporting",
      "Long-term support, iterative enhancements, and maintenance"
    ],
    capabilities: [
      "Modular enterprise software architecture",
      "Custom data modeling and relational business logic",
      "Scalable RESTful API development and webhooks",
      "Comprehensive data backup and integrity safeguards"
    ],
    technologies: ["React", "Node.js", "Express.js", "MongoDB", "REST APIs", "JWT"],
    relatedServices: [
      { id: "application-development", title: "Application Development" },
      { id: "data-analytics", title: "Data Analytics" },
      { id: "website-development", title: "Website Development" }
    ]
  },
  {
    id: "digital-marketing",
    title: "Digital Marketing",
    shortTitle: "Marketing",
    icon: FaBullhorn,
    description:
      "We help businesses strengthen their online presence through digital marketing strategies and engaging digital communication.",
    showcase: [
      "Digital Marketing",
      "Online Brand Promotion",
      "Digital Campaigns"
    ],
    overview:
      "We craft targeted digital marketing and promotion initiatives that communicate your company's core value proposition, increase brand discoverability, and attract qualified inquiries.",
    challenges: [
      "Low visibility across major search engines and social platforms",
      "Difficulty reaching the exact demographic or B2B audience",
      "Inconsistent promotional messaging that fails to build trust",
      "Poor tracking of online campaign performance and conversions"
    ],
    whatWeProvide: [
      "Search Engine Optimization (SEO) strategies for organic visibility",
      "Structured digital promotional campaigns and landing page alignment",
      "Strategic online brand communication and audience outreach",
      "Conversion rate optimization and customer journey refinement",
      "Performance reporting and actionable digital growth insights"
    ],
    capabilities: [
      "Audience persona identification and targeting",
      "Campaign copy and asset coordination",
      "Search engine keyword visibility planning",
      "Multi-channel promotional scheduling"
    ],
    technologies: ["SEO Tools", "Google Search Console", "Google Analytics", "Campaign Tools"],
    relatedServices: [
      { id: "content-creation", title: "Content Creation" },
      { id: "graphic-design", title: "Graphic Design" },
      { id: "website-development", title: "Website Development" }
    ]
  },
  {
    id: "data-analytics",
    title: "Data Analytics",
    shortTitle: "Analytics",
    icon: FaChartBar,
    description:
      "We help transform business data into meaningful insights through data analysis, visualization and reporting.",
    showcase: [
      "Data Analysis",
      "Data Visualization",
      "Business Insights",
      "Reporting"
    ],
    overview:
      "Turn your operational metrics and customer transactions into clear, actionable intelligence. We design intuitive analytics dashboards and reports that empower leadership to make informed decisions with speed and clarity.",
    challenges: [
      "Scattered operational metrics trapped in disconnected spreadsheets",
      "Time-consuming manual compilation of weekly and monthly reports",
      "Lack of real-time visibility into operational key performance indicators",
      "Difficulty communicating complex numbers to team members"
    ],
    whatWeProvide: [
      "Interactive data visualization dashboards built with modern charting",
      "Automated operational reporting and exportable data summaries",
      "Key performance indicator (KPI) tracking customized to your business",
      "Trend analysis and historical performance comparisons",
      "Structured data aggregation pipelines"
    ],
    capabilities: [
      "Dynamic interactive charts and filtering",
      "Role-tailored KPI views for managers and executives",
      "Data hygiene and aggregation logic",
      "Exportable summary formats"
    ],
    technologies: ["React Charting", "Data Visualization", "Node.js", "MongoDB Aggregation", "REST APIs"],
    relatedServices: [
      { id: "custom-software-development", title: "Custom Software Development" },
      { id: "application-development", title: "Application Development" }
    ]
  },
  {
    id: "graphic-design",
    title: "Graphic Design",
    shortTitle: "Graphic Design",
    icon: FaPalette,
    description:
      "We create professional visual designs that communicate brand identity, ideas and business messages effectively.",
    showcase: [
      "Creative Graphics",
      "Branding Materials",
      "Digital Designs",
      "Marketing Creatives"
    ],
    overview:
      "Visual communication defines the first impression of any business. CraffixWeb delivers cohesive graphic design assets—from logos and brand identity packages to digital marketing creatives—that reflect professionalism and credibility.",
    challenges: [
      "Fragmented visual identity creating confusion across platforms",
      "Unpolished marketing graphics that diminish brand perceived value",
      "Lack of reusable brand assets, guidelines, and font palettes",
      "Need for high-resolution digital collateral for promotional campaigns"
    ],
    whatWeProvide: [
      "Brand identity systems, logos, and color palettes",
      "Digital marketing creatives and social media design packages",
      "Marketing collateral, brochures, flyers, and digital presentations",
      "Vector illustrations, icons, and branded digital assets",
      "Consistent visual guidelines for cross-channel deployment"
    ],
    capabilities: [
      "Vector illustration and layout design",
      "Typography selection and visual hierarchy",
      "High-resolution digital and print-ready formats",
      "Design system creation and brand styleguides"
    ],
    technologies: ["Figma", "Adobe Illustrator", "Photoshop", "Digital Design Tools"],
    relatedServices: [
      { id: "video-editing", title: "Video Editing" },
      { id: "content-creation", title: "Content Creation" },
      { id: "website-development", title: "Website Development" }
    ]
  },
  {
    id: "video-editing",
    title: "Video Editing",
    shortTitle: "Video Editing",
    icon: FaVideo,
    description:
      "We create polished visual content through professional video editing and creative storytelling.",
    showcase: [
      "Video Editing",
      "Promotional Videos",
      "Digital Video Content"
    ],
    overview:
      "Capture attention and convey your products with dynamic video editing. We transform raw footage into structured, engaging promotional and informational video content tailored for online platforms.",
    challenges: [
      "Audiences favor video over text, but creating polished videos is challenging",
      "Poor audio balancing, shaky pacing, and unrefined transitions",
      "Need for platform-optimized aspect ratios and concise messaging",
      "Difficulty showcasing complex software or service features concisely"
    ],
    whatWeProvide: [
      "Professional promotional and commercial video post-production",
      "Product showcase and software walkthrough editing",
      "Dynamic typography, lower thirds, and animated title sequences",
      "Soundtrack balancing, audio cleanup, and speech enhancement",
      "Multi-platform format optimization (16:9, 9:16, 1:1)"
    ],
    capabilities: [
      "Visual pacing and narrative storytelling",
      "Color grading and visual consistency",
      "Motion graphics and animated text overlays",
      "Platform-specific rendering and compression"
    ],
    technologies: ["Video Post-Production", "Motion Graphics", "Audio Mastering", "Digital Formats"],
    relatedServices: [
      { id: "graphic-design", title: "Graphic Design" },
      { id: "content-creation", title: "Content Creation" },
      { id: "digital-marketing", title: "Digital Marketing" }
    ]
  },
  {
    id: "content-creation",
    title: "Content Creation",
    shortTitle: "Content",
    icon: FaPenNib,
    description:
      "We develop engaging content that helps businesses communicate their ideas, products and services effectively.",
    showcase: [
      "Digital Content",
      "Marketing Content",
      "Creative Communication"
    ],
    overview:
      "Clear, persuasive business communication connects you with customers. We craft well-researched, articulate digital content that explains complex technical offerings simply and inspires confidence in prospective clients.",
    challenges: [
      "Technical jargon confusing non-technical decision-makers",
      "Vague value propositions that fail to explain why clients should choose you",
      "Inconsistent tone of voice across web pages, articles, and pitches",
      "Lack of time or resources to produce regular content"
    ],
    whatWeProvide: [
      "Website copywriting that converts visitors into inquiries",
      "Technical product and feature documentation written in accessible prose",
      "Digital marketing and campaign copy tailored to audience segments",
      "Article writing and case study narratives highlighting business impact",
      "Structured messaging frameworks and brand tone-of-voice alignment"
    ],
    capabilities: [
      "Simplification of complex technical systems into compelling value",
      "SEO-friendly copy integrated with organic keyword intent",
      "Structured information architecture and readability optimization",
      "Tone-of-voice adaptation for B2B and consumer audiences"
    ],
    technologies: ["Content Strategy", "SEO Copywriting", "Technical Writing", "Brand Messaging"],
    relatedServices: [
      { id: "digital-marketing", title: "Digital Marketing" },
      { id: "graphic-design", title: "Graphic Design" },
      { id: "website-development", title: "Website Development" }
    ]
  }
];
