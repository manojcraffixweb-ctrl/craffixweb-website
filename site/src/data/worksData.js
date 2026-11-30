import {
  FaUsersCog,
  FaRobot,
  FaLaptopCode
} from "react-icons/fa";

import crewdeskImg from "../assets/images/blog/articles/crewdesk-case-study.png";
import webAppImg from "../assets/services/web-application.jpg";
import aiImg from "../assets/services/ai-solutions.jpg";

export const worksProducts = [
  {
    id: "crewdesk",
    name: "CrewDesk",
    tagline: "Enterprise Workspace Management Platform",
    category: "Enterprise Software",
    status: "Flagship Product",
    icon: FaUsersCog,
    image: crewdeskImg,
    shortDescription:
      "An enterprise workspace management platform designed to streamline employee management, projects, attendance, leave, tasks, meetings, reports, and collaboration within organizations.",
    overview:
      "CrewDesk is CraffixWeb's flagship enterprise workspace management system engineered to centralize core workforce operations. It provides growing organizations with an all-in-one interface for managing employee records, real-time attendance tracking, leave requests, structured project boards, meeting scheduling, and executive reporting dashboards.",
    problem:
      "Growing companies frequently face tool fragmentation. Relying on disconnected spreadsheets, chat channels, and disparate tools for attendance, leave management, and task delegation results in operational bottlenecks, miscommunication, and poor executive visibility.",
    mainFeatures: [
      "Employee Directory & Profile Management",
      "Automated Real-Time Attendance Tracking",
      "Leave Requests & Multi-Level Approvals",
      "Project & Milestone Management",
      "Interactive Task Boards with Prioritization",
      "Meeting Scheduling & Team Agendas",
      "Executive Productivity & Analytics Reports",
      "Granular Role-Based Access Control (RBAC)"
    ],
    capabilities: [
      "Centralized workforce records with role-tailored security",
      "Automated daily check-ins and overtime calculations",
      "Multi-stage approval pipelines for leaves and requests",
      "Structured sprint and milestone tracking for teams",
      "Real-time productivity summaries and exportable reports"
    ],
    technologies: [
      "React",
      "Redux",
      "Node.js",
      "Express.js",
      "MongoDB",
      "RESTful APIs",
      "JWT Authentication"
    ]
  },
  {
    id: "craffix-ai",
    name: "Craffix AI",
    tagline: "Intelligent Business Automation & AI Assistant",
    category: "AI & Automation",
    status: "Platform Solution",
    icon: FaRobot,
    image: aiImg,
    shortDescription:
      "An AI-powered platform that helps businesses automate repetitive work, generate content, assist employees, and improve productivity through intelligent workflows.",
    overview:
      "Craffix AI brings intelligent automation into daily enterprise operations. From conversational chatbots that resolve routine customer queries to automated document extraction and meeting summary generators, the platform unlocks practical AI capabilities for modern businesses.",
    problem:
      "Teams spend countless hours on manual data entry, standard customer inquiries, document summarization, and repetitive communications, diverting valuable focus away from high-impact business growth.",
    mainFeatures: [
      "AI Conversational Assistant & Chatbots",
      "Intelligent Business Workflow Automation",
      "Smart Content & Communication Drafting",
      "Document Extraction & Data Processing",
      "Custom Knowledge Base Integration",
      "Multi-Step Automated Triggers & Webhooks"
    ],
    capabilities: [
      "Context-aware customer support handling 24/7",
      "Instant summary generation for business records and meetings",
      "Data extraction from PDFs, invoices, and unstructured text",
      "Integration with webhooks and internal enterprise data"
    ],
    technologies: [
      "Python",
      "Node.js",
      "React",
      "OpenAI API",
      "RESTful Webhooks",
      "Vector Search"
    ]
  },
  {
    id: "custom-business-software",
    name: "Custom Business Software",
    tagline: "Tailor-Made CRM, ERP & Workflow Systems",
    category: "Business Solutions",
    status: "Available Solution",
    icon: FaLaptopCode,
    image: webAppImg,
    shortDescription:
      "Tailor-made software solutions developed specifically for your organization's workflow, helping you automate operations and improve efficiency.",
    overview:
      "CraffixWeb's custom business software delivers purpose-built enterprise platforms—including CRM, ERP, and HRMS systems—architected strictly around an organization's specific operational workflows, hierarchy, and business logic.",
    problem:
      "Generic commercial off-the-shelf software packages often force companies into rigid workflows that fail to reflect their organizational hierarchy, resulting in low team adoption, workarounds, and expensive recurring licenses.",
    mainFeatures: [
      "Custom CRM (Customer Relationship Management)",
      "Tailored ERP (Enterprise Resource Planning)",
      "Asset & Inventory Tracking Modules",
      "Multi-Tier Approval Chains & Pipelines",
      "Role-Based Dashboards for Admin, Manager & Staff",
      "Custom Legacy Data Connectors & APIs"
    ],
    capabilities: [
      "Pipeline stages customized to your exact operational procedures",
      "Granular data privacy and audit trail visibility",
      "Automated status transitions and milestone alerts",
      "Comprehensive exportable operational dashboards"
    ],
    technologies: [
      "React",
      "Express.js",
      "MongoDB",
      "Node.js",
      "REST APIs",
      "JWT"
    ]
  }
];
