import {
  FaUsersCog,
  FaRobot,
  FaLaptopCode
} from "react-icons/fa";

const products = [
  {
    id: 1,
    icon: FaUsersCog,
    title: "CrewDesk",
    status: "Flagship Product",

    description:
      "An enterprise workspace management platform designed to streamline employee management, projects, attendance, leave, tasks, meetings, reports, and collaboration within organizations.",

    features: [
      "Employee Management",
      "Attendance",
      "Leave Management",
      "Projects",
      "Tasks",
      "Meetings",
      "Reports",
      "Role Based Access"
    ]
  },

  {
    id: 2,
    icon: FaRobot,
    title: "Craffix AI",
    status: "Coming Soon",

    description:
      "An AI-powered platform that helps businesses automate repetitive work, generate content, assist employees, and improve productivity through intelligent workflows.",

    features: [
      "AI Assistant",
      "Business Automation",
      "Content Generation",
      "Workflow AI",
      "Document AI",
      "Knowledge Base"
    ]
  },

  {
    id: 3,
    icon: FaLaptopCode,
    title: "Custom Business Software",

    status: "Available",

    description:
      "Tailor-made software solutions developed specifically for your organization's workflow, helping you automate operations and improve efficiency.",

    features: [
      "CRM",
      "ERP",
      "Inventory",
      "HRMS",
      "Billing",
      "Portals"
    ]
  }

];

export default products;