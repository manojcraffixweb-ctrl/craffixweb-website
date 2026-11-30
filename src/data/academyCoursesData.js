import {
  FaLaptopCode,
  FaRobot,
  FaMicrochip,
  FaPalette,
  FaPython,
  FaChartBar,
} from "react-icons/fa";

import fullStackImg from "../assets/services/web-application.jpg";
import aiImg from "../assets/services/ai-solutions.jpg";
import iotImg from "../assets/images/blog/articles/ai-automation.png";
import uiuxImg from "../assets/services/uiux.jpg";
import pythonImg from "../assets/images/blog/articles/react-best-practices.png";
import dataScienceImg from "../assets/images/blog/categories/business.jpg";

export const academyCourses = [
  {
    id: "full-stack-development",
    title: "Full Stack Development",
    shortDescription:
      "Learn to build complete web applications using modern frontend and backend technologies.",
    icon: FaLaptopCode,
    image: fullStackImg,
    badge: "WEB & CLOUD",
    tags: ["React.js", "Node.js", "Express.js", "JavaScript", "HTML/CSS", "REST APIs", "Databases"],
    topics: [
      "HTML and CSS",
      "JavaScript",
      "React.js",
      "Node.js and Express.js",
      "Database fundamentals",
      "REST APIs",
      "Real-world projects",
    ],
    skills: [
      "Responsive Frontend Interface Engineering",
      "Server-side Architecture & RESTful API Development",
      "Database Schema Design & Query Management",
      "End-to-End Full Stack Application Integration",
      "Real-World Web Product Deployment",
    ],
  },
  {
    id: "ai-machine-learning",
    title: "Artificial Intelligence & Machine Learning",
    shortDescription:
      "Explore intelligent systems, machine learning concepts and practical AI applications.",
    icon: FaRobot,
    image: aiImg,
    badge: "AI & INTELLIGENCE",
    tags: ["Python", "Machine Learning", "AI Concepts", "Model Development", "Data Processing", "Neural Networks"],
    topics: [
      "Python Programming",
      "Machine Learning Fundamentals",
      "Data Processing",
      "AI Concepts",
      "Model Development",
      "Practical Projects",
    ],
    skills: [
      "Machine Learning Algorithm Implementation",
      "Data Cleaning & Feature Engineering Pipelines",
      "Model Training, Evaluation & Optimization",
      "Practical AI Solution Building",
      "Predictive Analytics & Intelligent Systems",
    ],
  },
  {
    id: "internet-of-things",
    title: "Internet of Things (IoT)",
    shortDescription:
      "Discover connected devices and intelligent systems through practical IoT development.",
    icon: FaMicrochip,
    image: iotImg,
    badge: "HARDWARE & SYSTEMS",
    tags: ["IoT Fundamentals", "Sensors", "Actuators", "Arduino", "ESP32", "Embedded Systems", "Protocols"],
    topics: [
      "IoT Fundamentals",
      "Sensors and Actuators",
      "Arduino / ESP32",
      "Embedded Systems",
      "Device Communication",
      "IoT Projects",
    ],
    skills: [
      "Sensor & Actuator Hardware Interfacing",
      "Microcontroller Programming (Arduino & ESP32)",
      "Embedded Systems Logic & Firmware",
      "Wireless Communication & IoT Data Protocols",
      "End-to-End Smart Device Automation",
    ],
  },
  {
    id: "ui-ux-design",
    title: "UI/UX Design",
    shortDescription:
      "Create beautiful, intuitive and user-friendly digital experiences through modern design practices.",
    icon: FaPalette,
    image: uiuxImg,
    badge: "DESIGN & EXPERIENCE",
    tags: ["Figma", "UI Design", "UX Research", "Wireframing", "Prototyping", "Design Systems"],
    topics: [
      "Design Fundamentals",
      "Figma",
      "Wireframing",
      "Prototyping",
      "User Research",
      "Responsive Interface Design",
    ],
    skills: [
      "User-Centric Research & Information Architecture",
      "High-Fidelity UI Design in Figma",
      "Interactive Prototyping & Micro-interactions",
      "Scalable Component Design Systems",
      "Cross-Platform Responsive Layout Design",
    ],
  },
  {
    id: "python-programming",
    title: "Python Programming",
    shortDescription:
      "Build a strong programming foundation and learn to develop practical applications using Python.",
    icon: FaPython,
    image: pythonImg,
    badge: "CORE PROGRAMMING",
    tags: ["Python Core", "OOP", "Data Structures", "Functions", "Algorithms", "Automation"],
    topics: [
      "Python Fundamentals",
      "Variables and Data Types",
      "Conditions and Loops",
      "Functions",
      "Object-Oriented Programming",
      "Practical Coding",
    ],
    skills: [
      "Algorithmic Thinking & Structured Problem Solving",
      "Clean Code Architecture with Object-Oriented Principles",
      "Modular Python Scripting & Automation",
      "Data Manipulation & File I/O Management",
      "Practical Software Application Building",
    ],
  },
  {
    id: "data-science-analytics",
    title: "Data Science & Analytics",
    shortDescription:
      "Learn how to transform raw data into meaningful insights using analytical tools and techniques.",
    icon: FaChartBar,
    image: dataScienceImg,
    badge: "DATA & ANALYTICS",
    tags: ["Data Analysis", "Python", "Data Cleaning", "Visualization", "Statistics", "Interpretation"],
    topics: [
      "Python for Data Analysis",
      "Data Cleaning",
      "Data Visualization",
      "Statistical Fundamentals",
      "Data Interpretation",
      "Practical Projects",
    ],
    skills: [
      "Exploratory Data Analysis (EDA) Techniques",
      "Data Cleaning, Wrangling & Transformation",
      "Statistical Analysis & Hypothesis Formulation",
      "Compelling Visual Storytelling & Dashboards",
      "Translating Complex Data into Business Decisions",
    ],
  },
];

export const academyWhyFeatures = [
  {
    id: 1,
    title: "Practical Learning",
    description: "Focus on understanding concepts through practical exercises and projects.",
    accent: "blue",
  },
  {
    id: 2,
    title: "Industry-Relevant Technologies",
    description: "Explore modern technologies used in software development.",
    accent: "cyan",
  },
  {
    id: 3,
    title: "Project-Based Experience",
    description: "Build practical projects to strengthen technical understanding.",
    accent: "purple",
  },
  {
    id: 4,
    title: "Learning Support",
    description: "Get guidance while progressing through your learning journey.",
    accent: "teal",
  },
];

export const learningHighlights = [
  {
    title: "Hands-on coding exercises",
    desc: "Write real code daily with guided lab exercises designed to build strong muscle memory.",
  },
  {
    title: "Real-world project exposure",
    desc: "Work on functional, deployable projects simulating authentic industry development tasks.",
  },
  {
    title: "Technology exploration",
    desc: "Dive into cutting-edge frameworks, libraries, APIs, and modern developer tooling.",
  },
  {
    title: "Practical problem-solving",
    desc: "Develop analytical and debugging mindsets that solve real architectural challenges.",
  },
  {
    title: "Skill development",
    desc: "Acquire practical software competence that empowers you to build impactful digital solutions.",
  },
];
