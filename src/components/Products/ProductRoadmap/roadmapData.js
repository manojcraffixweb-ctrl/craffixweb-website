import {
  FaCheckCircle,
  FaHammer,
  FaLightbulb
} from "react-icons/fa";

const roadmapData = [
  {
    id: 1,
    icon: FaCheckCircle,
    status: "Available",
    year: "2026",
    title: "CrewDesk",
    description:
      "A complete workspace management platform with employee management, projects, attendance, leave, meetings, reports, and role-based access."
  },
  {
    id: 2,
    icon: FaHammer,
    status: "In Development",
    year: "2026 - 2027",
    title: "Craffix AI",
    description:
      "An AI-powered productivity platform focused on intelligent assistants, workflow automation, document processing, and business insights."
  },
  {
    id: 3,
    icon: FaLightbulb,
    status: "Future Vision",
    year: "Beyond",
    title: "Business Product Ecosystem",
    description:
      "A growing suite of industry-specific software products, SaaS platforms, and AI solutions designed to support businesses across multiple sectors."
  }
];

export default roadmapData;