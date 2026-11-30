import websiteImage from "../assets/services/website-development.jpg";
import webAppImage from "../assets/services/web-application.jpg";
import mobileAppImage from "../assets/services/mobile-app.jpg";
import aiImage from "../assets/services/ai-solutions.jpg";
import uiuxImage from "../assets/services/uiux.jpg";
import brandingImage from "../assets/services/branding.jpg";

export const websiteDevelopment = {
  tag: "WEBSITE DEVELOPMENT",
  title: "Professional Websites That Build Trust and Generate Business",
  description:
    "We design and develop responsive, SEO-friendly, and high-performance websites that represent your brand and help convert visitors into customers.",
  image: websiteImage,
  features: [
    "Responsive Design",
    "SEO Optimized",
    "Corporate Websites",
    "Landing Pages",
    "CMS Integration",
    "Performance Optimized"
  ],
  technologies: ["React", "HTML5", "CSS3", "JavaScript", "Node.js", "MongoDB"]
};

export const webApplicationDevelopment = {
  tag: "WEB APPLICATION DEVELOPMENT",
  title: "Custom Business Applications Built for Growth",
  description:
    "From CRM and ERP systems to employee portals and management dashboards, we build secure, scalable web applications tailored to your business workflows.",
  image: webAppImage,
  features: [
    "Admin Dashboards",
    "CRM & ERP",
    "Authentication",
    "Role Management",
    "API Integration",
    "Cloud Deployment"
  ],
  technologies: ["React", "Redux", "Node.js", "Express", "MongoDB", "JWT"]
};

export const mobileAppDevelopment = {
  tag: "MOBILE APP DEVELOPMENT",
  title: "Modern Mobile Apps for Android & Cross-Platform",
  description:
    "We build fast, intuitive, and scalable mobile applications that provide excellent user experiences and connect seamlessly with your business systems.",
  image: mobileAppImage,
  features: [
    "Android Apps",
    "Cross Platform",
    "Push Notifications",
    "Secure Login",
    "API Integration",
    "Offline Support"
  ],
  technologies: ["React Native", "Firebase", "Node.js", "MongoDB"]
};

export const aiSolutions = {
  tag: "AI SOLUTIONS",
  title: "AI-Powered Business Automation",
  description:
    "Leverage AI to automate repetitive tasks, improve customer support, generate insights, and increase operational efficiency.",
  image: aiImage,
  features: [
    "AI Chatbots",
    "Workflow Automation",
    "Content Generation",
    "Document Processing",
    "AI Assistants",
    "Custom AI Solutions"
  ],
  technologies: ["OpenAI API", "Python", "Node.js", "React"]
};

export const uiuxDesign = {
  tag: "UI / UX DESIGN",
  title: "Design Experiences Your Users Will Love",
  description:
    "Our design process focuses on usability, accessibility, and clean interfaces that create memorable digital experiences.",
  image: uiuxImage,
  features: [
    "Wireframes",
    "Interactive Prototypes",
    "User Research",
    "Responsive Layouts",
    "Design Systems",
    "Accessibility"
  ],
  technologies: ["Figma", "Adobe XD", "Photoshop", "Illustrator"]
};

export const digitalBranding = {
  tag: "DIGITAL BRANDING",
  title: "Build a Strong and Memorable Brand",
  description:
    "We help businesses establish a consistent digital identity through branding, visual design, and marketing assets.",
  image: brandingImage,
  features: [
    "Logo Design",
    "Brand Identity",
    "Business Profiles",
    "Social Media Assets",
    "Marketing Materials",
    "Brand Guidelines"
  ],
  technologies: ["Illustrator", "Photoshop", "Canva", "Figma"]
};

export const comprehensiveServicesList = [
  {
    id: "website-development",
    name: "Website Development",
    detailId: "website-development",
    ...websiteDevelopment
  },
  {
    id: "web-application-development",
    name: "Web Application Development",
    detailId: "custom-software-development",
    ...webApplicationDevelopment
  },
  {
    id: "mobile-app-development",
    name: "Mobile App Development",
    detailId: "application-development",
    ...mobileAppDevelopment
  },
  {
    id: "ai-solutions",
    name: "AI Solutions",
    detailId: "custom-software-development",
    ...aiSolutions
  },
  {
    id: "ui-ux-design",
    name: "UI / UX Design",
    detailId: "graphic-design",
    ...uiuxDesign
  },
  {
    id: "digital-branding",
    name: "Digital Branding",
    detailId: "digital-marketing",
    ...digitalBranding
  }
];