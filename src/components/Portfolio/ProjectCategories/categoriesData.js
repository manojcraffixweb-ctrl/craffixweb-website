import {
  FaLaptopCode,
  FaGlobe,
  FaMobileAlt,
  FaRobot,
  FaShoppingCart,
  FaBuilding
} from "react-icons/fa";

const categories = [
  {
    id: 1,
    icon: FaLaptopCode,
    title: "Enterprise Software",
    projects: "CRM, ERP, HRMS, Office Management Systems"
  },
  {
    id: 2,
    icon: FaGlobe,
    title: "Business Websites",
    projects: "Corporate Websites, Landing Pages, Portfolios"
  },
  {
    id: 3,
    icon: FaShoppingCart,
    title: "eCommerce",
    projects: "Online Stores, Inventory & Billing Solutions"
  },
  {
    id: 4,
    icon: FaMobileAlt,
    title: "Mobile Apps",
    projects: "Android & Cross Platform Applications"
  },
  {
    id: 5,
    icon: FaRobot,
    title: "AI Solutions",
    projects: "Chatbots, AI Assistants & Automation"
  },
  {
    id: 6,
    icon: FaBuilding,
    title: "Custom Business Software",
    projects: "Tailor-made Applications for Organizations"
  }
];

export default categories;