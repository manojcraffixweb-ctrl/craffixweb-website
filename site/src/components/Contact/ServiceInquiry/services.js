import {
    FaLaptopCode,
    FaGlobe,
    FaMobileAlt,
    FaRobot,
    FaPaintBrush,
    FaBullhorn
} from "react-icons/fa";

const services = [

    {
        id: 1,
        icon: FaGlobe,

        title: "Website Development",

        shortDescription:
            "Professional business websites",

        description:
            "We create responsive, SEO-friendly, and high-performance websites that help businesses establish a strong online presence while delivering an exceptional user experience.",

        price: "₹25,000+",

        features: [
            "Responsive Design",
            "SEO Optimized",
            "Fast Performance",
            "CMS Integration"
        ]
    },

    {
        id: 2,
        icon: FaLaptopCode,

        title: "Web Applications",

        shortDescription:
            "Custom business applications",

        description:
            "We develop scalable MERN Stack web applications with secure architecture, role-based access, dashboards, APIs, and enterprise-level functionality.",

        price: "₹50,000+",

        features: [
            "MERN Stack",
            "REST APIs",
            "Authentication",
            "Admin Dashboard"
        ]
    },

    {
        id: 3,
        icon: FaMobileAlt,

        title: "Mobile Applications",

        shortDescription:
            "Android & iOS solutions",

        description:
            "Build modern cross-platform mobile applications with intuitive interfaces, excellent performance, and seamless user experiences.",

        price: "₹60,000+",

        features: [
            "Cross Platform",
            "Modern UI",
            "API Integration",
            "Push Notifications"
        ]
    },

    {
        id: 4,
        icon: FaRobot,

        title: "AI Solutions",

        shortDescription:
            "Automation & AI integration",

        description:
            "Leverage Artificial Intelligence to automate workflows, integrate AI assistants, build intelligent chatbots, and improve business productivity.",

        price: "₹75,000+",

        features: [
            "AI Chatbots",
            "Workflow Automation",
            "OpenAI Integration",
            "Custom AI Solutions"
        ]
    },

    {
        id: 5,
        icon: FaPaintBrush,

        title: "UI / UX Design",

        shortDescription:
            "Modern digital experiences",

        description:
            "Design visually appealing and user-friendly interfaces that improve engagement, enhance usability, and strengthen your brand identity.",

        price: "₹15,000+",

        features: [
            "Wireframing",
            "UI Design",
            "UX Research",
            "Prototyping"
        ]
    },

    {
        id: 6,
        icon: FaBullhorn,

        title: "Digital Branding",

        shortDescription:
            "Grow your digital presence",

        description:
            "Build a memorable brand with professional branding, digital marketing strategies, SEO optimization, and social media presence.",

        price: "Let's Discuss",

        features: [
            "Brand Identity",
            "SEO Services",
            "Social Media",
            "Marketing Strategy"
        ]
    }

];

export default services;