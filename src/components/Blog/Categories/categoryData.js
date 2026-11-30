import aiImg from "../../../assets/images/blog/categories/ai.jpg";
import webImg from "../../../assets/images/blog/categories/web-development.jpg";
import marketingImg from "../../../assets/images/blog/categories/digital-marketing.jpg";
import uiuxImg from "../../../assets/images/blog/categories/ui-ux.jpg";
import businessImg from "../../../assets/images/blog/categories/business.jpg";
import caseStudyImg from "../../../assets/images/blog/categories/case-study.jpg";


import {
  FaLaptopCode,
  FaRobot,
  FaBullhorn,
  FaPalette,
  FaChartLine,
  FaBookOpen
} from "react-icons/fa";

const categories = [
  {
    id: 1,
    image: webImg,
    icon: FaLaptopCode,
    title: "Web Development",
    description:
      "React, MERN Stack, JavaScript, APIs, Performance & Best Practices",
    articles: 12
  },
  {
    id: 2,
    image: aiImg,
    icon: FaRobot,
    title: "Artificial Intelligence",
    description:
      "AI Automation, Chatbots, Productivity Tools & Business Intelligence",
    articles: 8
  },
  {
    id: 3,
    image: marketingImg,
    icon: FaBullhorn,
    title: "Digital Marketing",
    description:
      "SEO, Social Media, Branding & Online Business Growth",
    articles: 9
  },
  {
    id: 4,
    image: uiuxImg,
    icon: FaPalette,
    title: "UI / UX Design",
    description:
      "Design Systems, User Experience & Modern Interfaces",
    articles: 6
  },
  {
    id: 5,
    image: businessImg,
    icon: FaChartLine,
    title: "Business Growth",
    description:
      "Digital Transformation, Productivity & Startup Strategies",
    articles: 10
  },
  {
    id: 6,

    icon: FaBookOpen,
     image: caseStudyImg,
    title: "Case Studies",
    description:
      "Project Stories, Development Journey & Client Success",
    articles: 5
  }
];

export default categories;
