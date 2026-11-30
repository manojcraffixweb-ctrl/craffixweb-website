import crewdeskImg from "../assets/images/blog/articles/crewdesk-case-study.png";
import corporatePortalsImg from "../assets/images/blog/articles/digital-transformation.png";
import aiAutomationImg from "../assets/images/blog/articles/ai-automation.png";
import webAppImg from "../assets/services/web-application.jpg";
import uiuxImg from "../assets/images/blog/articles/uiux-design.png";

export const caseStudies = [
  {
    id: "crewdesk",
    slug: "crewdesk",
    title: "CrewDesk",
    fullName: "CrewDesk: Enterprise Workspace Management Platform",
    tagline: "One Workspace. Better Team Coordination.",
    category: "Enterprise Solutions",
    subCategory: "Enterprise Workspace Management",
    domain: "Enterprise Software",
    featuredBadge: "Featured Project 01",
    isTrending: true,
    isFeaturedShowcase: true,
    showcaseHeading: "One Workspace. Better Team Coordination.",
    showcaseDescription:
      "CrewDesk is an enterprise workspace management platform designed to bring essential team operations into one organized digital environment.",
    description:
      "A centralized workspace management platform designed to organize enterprise activities, manage user roles and simplify internal team operations.",
    highlights: [
      "Centralized workspace management.",
      "Role-based access control.",
      "Organized user and team management.",
      "Structured application workflows.",
      "Responsive user interface."
    ],
    image: crewdeskImg,
    date: "2026",
    link: "/case-studies/crewdesk",

    // Quick Facts
    quickFacts: {
      projectType: "Full-Stack Web Application",
      industry: "Enterprise Management & Workforce Operations",
      platform: "Web & Responsive Cloud Platform",
      technologyStack: "React, Redux, Node.js, Express.js, MongoDB",
      projectCategory: "Enterprise Solutions"
    },

    // Metrics panel for hero
    metrics: [
      { label: "Architecture", value: "RESTful MERN" },
      { label: "Deployment", value: "Cloud Ready" },
      { label: "Security", value: "Granular RBAC" },
      { label: "Module Scope", value: "7 Core Modules" }
    ],

    // 9 Editorial Sections
    sections: {
      overview: {
        title: "Project Overview",
        summary:
          "CrewDesk is a comprehensive enterprise workspace management platform engineered by CraffixWeb to centralize core workforce operations. It provides growing organizations with an all-in-one digital environment for employee directories, automated attendance tracking, multi-level leave approvals, structured task boards, team meeting schedules, and administrative reporting dashboards.",
        insight:
          "Consolidating multiple disconnected operational tools into a single coherent interface eliminates context-switching and establishes a transparent single source of truth for organizational administration."
      },
      challenge: {
        title: "Business Challenge",
        content: [
          "Growing organizations frequently experience operational friction caused by software fragmentation. Team members and leadership depend on disconnected spreadsheets for attendance, separate chat channels for announcements, and disparate ticketing tools for task tracking.",
          "This fragmentation leads to administrative bottlenecks, delayed leave processing, communication gaps, and inconsistent reporting. Leadership teams lack real-time visibility into workforce distribution, project progression, and administrative compliance."
        ]
      },
      approach: {
        title: "Our Approach",
        content: [
          "CraffixWeb approached CrewDesk with a focus on workflow centralization and architectural modularity. We began by conducting exhaustive workflow mapping across standard administrative functions: attendance marking, leave approval chains, task assignment, and executive reporting.",
          "Our engineering team prioritized clear information architecture, ensuring that every user roleâ€”from regular team contributors to department managers and system administratorsâ€”has immediate access to their essential daily utilities without navigating through cluttered submenus."
        ]
      },
      architecture: {
        title: "Solution Architecture",
        content: [
          "CrewDesk is architected as a modular Single-Page Application (SPA) backed by a high-throughput Node.js/Express.js RESTful API layer and MongoDB document storage.",
          "Authentication is handled via cryptographically signed JWT tokens with strict token invalidation on session termination. Granular Role-Based Access Control (RBAC) middleware inspects every incoming route request, ensuring strict tenant isolation and role-specific data authorization at the database layer."
        ]
      },
      features: {
        title: "Key Features and Capabilities",
        list: [
          {
            name: "Centralized Employee Directory",
            desc: "Comprehensive profile management with role categorization, department tagging, and contact metadata."
          },
          {
            name: "Automated Attendance & Shift Tracking",
            desc: "Real-time daily check-in/check-out logs, shift calculations, and automated monthly summary generation."
          },
          {
            name: "Multi-Tier Leave Approvals",
            desc: "Structured leave application pipeline with automated manager notifications and multi-stage status tracking."
          },
          {
            name: "Interactive Task & Sprint Boards",
            desc: "Kanban-style project tracking with priority markers, milestone tagging, and assignee delegation."
          },
          {
            name: "Team Meeting Scheduling",
            desc: "Calendar integration for scheduling internal syncs, standups, and departmental reviews."
          },
          {
            name: "Executive Reporting Dashboards",
            desc: "Aggregated visual summaries of department productivity, leave balances, and operational milestones."
          }
        ]
      },
      technologies: {
        title: "Technologies Used",
        stack: [
          { name: "React.js", role: "Component-driven Single-Page Application frontend" },
          { name: "Redux & Redux Toolkit", role: "Predictable centralized client state management" },
          { name: "Node.js & Express.js", role: "High-throughput asynchronous REST API backend" },
          { name: "MongoDB", role: "Flexible, high-performance document database" },
          { name: "JWT Authentication", role: "Stateless secure token verification" },
          { name: "Role-Based Access Control", role: "Granular multi-tier authorization middleware" }
        ]
      },
      implementation: {
        title: "Implementation Highlights",
        highlights: [
          "Developed reusable, theme-consistent UI component library prioritizing high contrast and accessibility.",
          "Implemented state normalization in Redux to handle real-time task updates without UI lag or redundant network fetches.",
          "Designed comprehensive API middleware verifying request parameters, sanitize inputs, and guard administrative endpoints.",
          "Optimized database indexes on frequent search queries such as employee IDs, date ranges, and department filters."
        ]
      },
      outcomes: {
        title: "Project Outcomes",
        content: [
          "Successfully unified seven disparate operational workflows into one synchronized enterprise application.",
          "Established standardized approval chains for daily administrative operations, significantly reducing back-and-forth email trails.",
          "Equipped management with real-time operational visibility across workforce attendance and active project progress."
        ]
      },
      takeaways: {
        title: "Key Takeaways",
        content: [
          "Centralization succeeds when navigation remains intuitive. By designing role-oriented views, CrewDesk keeps complex enterprise software straightforward for daily use.",
          "Modular architecture allows the platform to seamlessly scale from small teams to multi-department enterprises without rewriting foundational workflows."
        ]
      }
    },
    technologies: [
      "React",
      "Redux",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Role-Based Access Control"
    ]
  },
  {
    id: "corporate-portals",
    slug: "corporate-portals",
    title: "Custom Corporate Portals",
    fullName: "Custom Corporate Portals & Workflow Automation",
    tagline: "Digital Platforms Designed Around Business Workflows.",
    category: "Business Management",
    subCategory: "Business Applications",
    domain: "Business Applications",
    featuredBadge: "Featured Project 03",
    isTrending: true,
    isFeaturedShowcase: true,
    showcaseHeading: "Digital Platforms Designed Around Business Workflows.",
    showcaseDescription:
      "CraffixWeb develops custom corporate portals that bring business information, user experiences and operational workflows together through structured digital applications.",
    description:
      "Custom-built corporate portals designed to organize business information, streamline workflows and provide structured digital experiences for different user roles.",
    highlights: [
      "Custom user interfaces.",
      "Role-oriented application structure.",
      "Business workflow organization.",
      "API-based integration architecture.",
      "Responsive design."
    ],
    image: corporatePortalsImg,
    date: "2026",
    link: "/case-studies/corporate-portals",

    // Quick Facts
    quickFacts: {
      projectType: "Enterprise Web Portal System",
      industry: "Corporate Operations & Business Services",
      platform: "Secure Multi-Role Web Application",
      technologyStack: "React, Node.js, MongoDB, REST APIs",
      projectCategory: "Business Management"
    },

    // Metrics panel for hero
    metrics: [
      { label: "Deployment", value: "Dedicated Hosting" },
      { label: "Architecture", value: "Service-Oriented" },
      { label: "Role Levels", value: "Multi-Tier" },
      { label: "Integration", value: "Custom REST APIs" }
    ],

    // 9 Editorial Sections
    sections: {
      overview: {
        title: "Project Overview",
        summary:
          "CraffixWeb engineers custom corporate portals tailored specifically to organizational workflows that standard off-the-shelf software cannot accommodate. These platforms integrate client onboarding, departmental document sharing, multi-tier approval chains, and executive business dashboards into unified, branded web applications.",
        insight:
          "Custom corporate software succeeds when it mirrors the natural operational hierarchy of an enterprise rather than forcing teams to adapt to rigid commercial software templates."
      },
      challenge: {
        title: "Business Challenge",
        content: [
          "Commercial enterprise software packages often impose rigid data structures and inflexible approval pipelines that fail to reflect a company's specific compliance mandates or organizational hierarchies.",
          "Consequently, business operations resort to manual spreadsheet tracking, unorganized email approvals, and disconnected file repositories, resulting in process latency and compromised audit trails."
        ]
      },
      approach: {
        title: "Our Approach",
        content: [
          "We begin each corporate portal project with an in-depth audit of existing business workflows: identifying decision bottlenecks, departmental handoffs, and regulatory requirements.",
          "From this discovery, we construct role-tailored dashboard views where each team member sees precisely the tasks, documents, and notifications necessary for their specific organizational responsibilities."
        ]
      },
      architecture: {
        title: "Solution Architecture",
        content: [
          "The portal architecture features a secure, component-based React web application communicating over authenticated HTTPS channels with a resilient Node.js API service.",
          "Business documents and structured organizational data are stored in MongoDB with schema-level validation, while multi-level approval workflows are orchestrated through programmatic state-machine logic."
        ]
      },
      features: {
        title: "Key Features and Capabilities",
        list: [
          {
            name: "Role-Oriented Dashboards",
            desc: "Customized dashboard interfaces tailored specifically for executives, managers, staff, and external clients."
          },
          {
            name: "Multi-Tier Approval Workflows",
            desc: "Sequential and parallel approval pipelines for operational requisitions, compliance reviews, and sign-offs."
          },
          {
            name: "Centralized Document Repository",
            desc: "Secure corporate document storage with version tracking, role-based access tags, and instant retrieval."
          },
          {
            name: "Interactive Data Visualizations",
            desc: "Visual charts and business performance dashboards displaying departmental metrics and turnaround milestones."
          },
          {
            name: "Comprehensive Audit Logs",
            desc: "Immutable activity logging tracking every document access, workflow approval, and user interaction."
          }
        ]
      },
      technologies: {
        title: "Technologies Used",
        stack: [
          { name: "React.js", role: "Modern, responsive corporate dashboard and data interfaces" },
          { name: "Node.js & Express.js", role: "Secure business logic service and approval pipeline engine" },
          { name: "MongoDB", role: "Document database supporting dynamic organizational data structures" },
          { name: "REST APIs", role: "Standardized service endpoints connecting internal and external data" }
        ]
      },
      implementation: {
        title: "Implementation Highlights",
        highlights: [
          "Architected granular authorization guards preventing unauthorized data exposure between corporate divisions.",
          "Developed reusable data table components with column filtering, sorting, and export capabilities for business reporting.",
          "Designed responsive layout patterns allowing executives to review and authorize workflows from mobile devices.",
          "Implemented comprehensive input validation ensuring enterprise data integrity and compliance."
        ]
      },
      outcomes: {
        title: "Project Outcomes",
        content: [
          "Eliminated manual spreadsheet tracking by consolidating business approvals into a unified corporate portal.",
          "Accelerated cross-departmental approval turnaround times through automated workflow notifications and clear status queues.",
          "Provided executive leadership with verifiable, real-time insight into organizational operations and compliance readiness."
        ]
      },
      takeaways: {
        title: "Key Takeaways",
        content: [
          "Enterprise platforms gain high user adoption when they respect existing business workflows while removing manual friction.",
          "Investing in tailor-made portal architecture creates long-term operational leverage that standard generic software cannot provide."
        ]
      }
    },
    technologies: ["React", "Node.js", "MongoDB", "REST APIs"]
  },
  {
    id: "ai-automation-suite",
    slug: "ai-automation-suite",
    title: "AI & Intelligent Automation Suite",
    fullName: "Enterprise AI & Intelligent Automation Suite",
    tagline: "Intelligent Workflows for Repetitive Business Operations.",
    category: "AI & Automation",
    subCategory: "Automation Solutions",
    domain: "Workflow Automation",
    featuredBadge: "Case Study 04",
    isTrending: false,
    isFeaturedShowcase: false,
    description:
      "Custom machine learning integration and process automation pipelines reducing manual repetitive tasks across customer inquiries and document verification.",
    image: aiAutomationImg,
    date: "2026",
    link: "/case-studies/ai-automation-suite",

    quickFacts: {
      projectType: "Intelligent Workflow Automation",
      industry: "Business Process Automation & AI",
      platform: "API & Cloud Integration Suite",
      technologyStack: "Python, React, Node.js, FastAPI, Vector Search",
      projectCategory: "AI & Automation"
    },
    metrics: [
      { label: "Core Focus", value: "Process Automation" },
      { label: "Architecture", value: "Microservices" },
      { label: "Data Security", value: "Isolated Cloud" },
      { label: "API Standards", value: "OpenAPI / REST" }
    ],
    sections: {
      overview: {
        title: "Project Overview",
        summary:
          "An enterprise automation system developed by CraffixWeb connecting internal corporate databases with modern AI models to automate inquiry triage, document parsing, and instant customer responses.",
        insight:
          "Targeted automation on high-volume, repetitive data handoffs frees skilled engineering and support personnel for strategic initiatives."
      },
      challenge: {
        title: "Business Challenge",
        content: [
          "Manual document categorization and ticket triage consume substantial staff hours, leading to response delays and data entry errors during peak operational periods."
        ]
      },
      approach: {
        title: "Our Approach",
        content: [
          "Implemented modular natural language extraction pipelines that safely parse incoming records, classify urgency, and route actionable summaries directly to departmental queues."
        ]
      },
      architecture: {
        title: "Solution Architecture",
        content: [
          "A lightweight Python/FastAPI backend coupled with an administrative React management interface. Communication occurs over secure asynchronous event queues to guarantee reliable job execution."
        ]
      },
      features: {
        title: "Key Features and Capabilities",
        list: [
          { name: "Document Parsing", desc: "Automated extraction of structured key-value pairs from PDFs and forms." },
          { name: "Automated Ticket Triage", desc: "Intelligent urgency detection and departmental routing." },
          { name: "Audit & Safety Controls", desc: "Complete human-in-the-loop review capabilities for high-stakes items." }
        ]
      },
      technologies: {
        title: "Technologies Used",
        stack: [
          { name: "Python & FastAPI", role: "High-performance asynchronous data parsing engine" },
          { name: "React.js", role: "Operator monitoring and review dashboard" },
          { name: "Vector Search", role: "Semantic matching and knowledge base retrieval" }
        ]
      },
      implementation: {
        title: "Implementation Highlights",
        highlights: [
          "Configured secure local model inference to prevent proprietary data leakage.",
          "Designed comprehensive fallback rules ensuring unparsed records cleanly divert to human review."
        ]
      },
      outcomes: {
        title: "Project Outcomes",
        content: [
          "Significantly decreased initial triage wait times for incoming enterprise service requests.",
          "Maintained verified data consistency across connected corporate databases."
        ]
      },
      takeaways: {
        title: "Key Takeaways",
        content: [
          "Effective AI integration requires deterministic validation guardrails and clear human escalation pathways."
        ]
      }
    },
    technologies: ["Python", "React", "Node.js", "FastAPI", "Vector Search"]
  },
  {
    id: "cloud-saas-platform",
    slug: "cloud-saas-platform",
    title: "NextGen Cloud SaaS Architecture",
    fullName: "Multi-Tenant Cloud SaaS Web Architecture",
    tagline: "High-Availability Multi-Tenant Cloud Architecture.",
    category: "Web Applications",
    subCategory: "Cloud & Web Applications",
    domain: "Web Applications",
    featuredBadge: "Case Study 05",
    isTrending: false,
    isFeaturedShowcase: false,
    description:
      "Modern web architecture engineered for high concurrency, low latency, and zero-downtime releases across multi-region cloud infrastructures.",
    image: webAppImg,
    date: "2026",
    link: "/case-studies/cloud-saas-platform",
    quickFacts: {
      projectType: "Multi-Tenant SaaS Architecture",
      industry: "Cloud Computing & Software Platforms",
      platform: "Distributed Cloud Web Application",
      technologyStack: "React, TypeScript, Node.js, Docker, AWS",
      projectCategory: "Web Applications"
    },
    metrics: [
      { label: "Deployment", value: "Docker / AWS" },
      { label: "Availability", value: "Multi-Region" },
      { label: "Tenancy", value: "Isolated DB" },
      { label: "Language", value: "TypeScript" }
    ],
    sections: {
      overview: {
        title: "Project Overview",
        summary:
          "A multi-tenant cloud architecture engineered by CraffixWeb supporting scalable Single-Page Applications with containerized microservices and automated deployment pipelines.",
        insight:
          "Modular multi-tenant design ensures that application updates can deploy continuously without disrupting active user sessions."
      },
      challenge: {
        title: "Business Challenge",
        content: [
          "Monolithic architectures often suffer from cascading failures, complicated deployment cycles, and high infrastructure costs under variable web traffic."
        ]
      },
      approach: {
        title: "Our Approach",
        content: [
          "Migrated monolithic endpoints into isolated, containerized services with automated health checks, load balancing, and dedicated tenant data partitions."
        ]
      },
      architecture: {
        title: "Solution Architecture",
        content: [
          "Containerized Docker services managed by automated CI/CD runners, delivering static assets via global CDN edge caches while routing dynamic API requests through reverse proxies."
        ]
      },
      features: {
        title: "Key Features and Capabilities",
        list: [
          { name: "Containerized Microservices", desc: "Isolated services that scale independently based on demand." },
          { name: "Zero-Downtime Deployments", desc: "Rolling release pipelines ensuring continuous application uptime." },
          { name: "Centralized Monitoring", desc: "Real-time performance metrics and centralized error tracing." }
        ]
      },
      technologies: {
        title: "Technologies Used",
        stack: [
          { name: "React & TypeScript", role: "Type-safe modular frontend application" },
          { name: "Docker", role: "Containerized reproducible deployment environments" },
          { name: "AWS Services", role: "Cloud hosting, container execution, and CDN edge delivery" }
        ]
      },
      implementation: {
        title: "Implementation Highlights",
        highlights: [
          "Implemented strict TypeScript schemas shared across frontend and backend services.",
          "Constructed automated build pipelines validating test suites prior to deployment."
        ]
      },
      outcomes: {
        title: "Project Outcomes",
        content: [
          "Established an infrastructure capable of supporting seamless rolling software releases.",
          "Improved application response times through optimized edge caching and database indexing."
        ]
      },
      takeaways: {
        title: "Key Takeaways",
        content: [
          "Type-safety across client and server boundaries prevents integration errors before code reaches production."
        ]
      }
    },
    technologies: ["React", "TypeScript", "Node.js", "Docker", "AWS"]
  },
  {
    id: "fintech-portal-ux",
    slug: "fintech-portal-ux",
    title: "Financial Workflow & Analytics System",
    fullName: "Financial Operations & Ledger Workflow System",
    tagline: "Precision Ledger Workflows and Real-Time Financial Visualizations.",
    category: "Workflow Systems",
    subCategory: "Workflow Systems",
    domain: "Financial Technology",
    featuredBadge: "Case Study 06",
    isTrending: false,
    isFeaturedShowcase: false,
    description:
      "Structured accounting workflow system with real-time analytics dashboards, role-based transaction authorizations, and exportable financial audits.",
    image: uiuxImg,
    date: "2026",
    link: "/case-studies/fintech-portal-ux",
    quickFacts: {
      projectType: "Financial Workflow Application",
      industry: "Financial Operations & Accounting",
      platform: "Secure Web Application",
      technologyStack: "React, Redux Toolkit, Chart.js, Express.js, MongoDB",
      projectCategory: "Workflow Systems"
    },
    metrics: [
      { label: "Ledger Engine", value: "Double-Entry" },
      { label: "Security", value: "Encrypted Auth" },
      { label: "Reporting", value: "Interactive Charts" },
      { label: "Compliance", value: "Audit-Ready" }
    ],
    sections: {
      overview: {
        title: "Project Overview",
        summary:
          "A structured financial ledger and transaction authorization system designed by CraffixWeb providing accounting teams with reliable reconciliation queues and interactive visual reporting.",
        insight:
          "Financial software requires uncompromising data fidelity, immutable audit trails, and clear visual summaries for executive decision-makers."
      },
      challenge: {
        title: "Business Challenge",
        content: [
          "Managing high-frequency financial reconciliations through generic spreadsheets creates risk of ledger discrepancies, slow authorization turnaround, and incomplete audit documentation."
        ]
      },
      approach: {
        title: "Our Approach",
        content: [
          "Constructed a structured double-entry ledger workflow application with strict verification rules and role-based sign-off checkpoints."
        ]
      },
      architecture: {
        title: "Solution Architecture",
        content: [
          "A secure React dashboard paired with an Express.js API enforcing atomic database transactions to guarantee ledger consistency."
        ]
      },
      features: {
        title: "Key Features and Capabilities",
        list: [
          { name: "Transaction Reconciliation", desc: "Automated validation of incoming ledger records against internal accounts." },
          { name: "Interactive Visual Analytics", desc: "Comprehensive charts tracking cash flows and departmental expenses." },
          { name: "Exportable Audit Trails", desc: "Detailed activity logs ready for compliance and financial reviews." }
        ]
      },
      technologies: {
        title: "Technologies Used",
        stack: [
          { name: "React.js", role: "High-density data tables and accessible dashboard interfaces" },
          { name: "Chart.js", role: "Interactive financial visual analytics" },
          { name: "MongoDB", role: "Atomic transaction-supported document storage" }
        ]
      },
      implementation: {
        title: "Implementation Highlights",
        highlights: [
          "Implemented database transactions guaranteeing complete atomic commits on dual-entry ledger adjustments.",
          "Optimized data table pagination and virtualized lists for smooth scrolling over large record sets."
        ]
      },
      outcomes: {
        title: "Project Outcomes",
        content: [
          "Streamlined financial statement preparation through automated ledger balance checks.",
          "Enhanced operational security with verified transaction approval hierarchies."
        ]
      },
      takeaways: {
        title: "Key Takeaways",
        content: [
          "Designing financial systems around rigorous auditability ensures regulatory readiness and long-term data confidence."
        ]
      }
    },
    technologies: ["React", "Redux Toolkit", "Chart.js", "Express.js", "MongoDB"]
  }
];

export const caseStudyCategories = [
  "All Projects",
  "Web Applications",
  "E-Commerce",
  "Enterprise Solutions",
  "AI & Automation",
  "Business Management",
  "Workflow Systems"
];
