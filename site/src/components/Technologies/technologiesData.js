import {
  FaReact,
  FaNodeJs,
  FaHtml5,
  FaCss3Alt,
  FaGitAlt,
  FaGithub,
  FaDocker,
  FaPython,
  FaAws,
  FaLinux,
  FaFigma,
  FaVuejs,
  FaAngular,
  FaRobot,
  FaBrain,
} from "react-icons/fa";

import {
  SiJavascript,
  SiTypescript,
  SiNextdotjs,
  SiExpress,
  SiNestjs,
  SiMongodb,
  SiRedux,
  SiFirebase,
  SiMysql,
  SiPostgresql,
  SiRedis,
  SiTailwindcss,
  SiBootstrap,
  SiFramer,
  SiGraphql,
  SiSocketdotio,
  SiNginx,
  SiKubernetes,
  SiGooglecloud,
  SiVercel,
  SiNetlify,
  SiPostman,
  SiPrisma,
  SiSupabase,
} from "react-icons/si";
const technologies = [
  // ===========================
  // Frontend
  // ===========================

  {
    id: 1,
    icon: FaReact,
    name: "React",
    category: "Frontend",
    color: "#61DAFB",
  },
  {
    id: 2,
    icon: SiNextdotjs,
    name: "Next.js",
    category: "Frontend",
    color: "#FFFFFF",
  },
  {
    id: 3,
    icon: SiJavascript,
    name: "JavaScript",
    category: "Programming",
    color: "#F7DF1E",
  },
  {
    id: 4,
    icon: SiTypescript,
    name: "TypeScript",
    category: "Programming",
    color: "#3178C6",
  },
  {
    id: 5,
    icon: SiRedux,
    name: "Redux",
    category: "Frontend",
    color: "#764ABC",
  },
  {
    id: 6,
    icon: FaHtml5,
    name: "HTML5",
    category: "Frontend",
    color: "#E34F26",
  },
  {
    id: 7,
    icon: FaCss3Alt,
    name: "CSS3",
    category: "Frontend",
    color: "#1572B6",
  },
  {
    id: 8,
    icon: SiTailwindcss,
    name: "Tailwind CSS",
    category: "Frontend",
    color: "#06B6D4",
  },
  {
    id: 9,
    icon: SiBootstrap,
    name: "Bootstrap",
    category: "Frontend",
    color: "#7952B3",
  },
  {
    id: 10,
    icon: SiFramer,
    name: "Framer Motion",
    category: "Animation",
    color: "#0055FF",
  },

  // ===========================
  // Backend
  // ===========================

  {
    id: 11,
    icon: FaNodeJs,
    name: "Node.js",
    category: "Backend",
    color: "#5FA04E",
  },
  {
    id: 12,
    icon: SiExpress,
    name: "Express.js",
    category: "Backend",
    color: "#FFFFFF",
  },
  {
    id: 13,
    icon: SiNestjs,
    name: "NestJS",
    category: "Backend",
    color: "#E0234E",
  },
  {
    id: 14,
    icon: FaPython,
    name: "Python",
    category: "Programming",
    color: "#3776AB",
  },
  {
    id: 15,
    icon: SiGraphql,
    name: "GraphQL",
    category: "API",
    color: "#E10098",
  },
  {
    id: 16,
    icon: SiSocketdotio,
    name: "Socket.io",
    category: "Realtime",
    color: "#FFFFFF",
  },

  // ===========================
  // Database
  // ===========================

  {
    id: 17,
    icon: SiMongodb,
    name: "MongoDB",
    category: "Database",
    color: "#47A248",
  },
  {
    id: 18,
    icon: SiMysql,
    name: "MySQL",
    category: "Database",
    color: "#4479A1",
  },
  {
    id: 19,
    icon: SiPostgresql,
    name: "PostgreSQL",
    category: "Database",
    color: "#336791",
  },
  {
    id: 20,
    icon: SiRedis,
    name: "Redis",
    category: "Database",
    color: "#DC382D",
  },
  {
    id: 21,
    icon: SiFirebase,
    name: "Firebase",
    category: "Cloud",
    color: "#FFCA28",
  },
  {
    id: 22,
    icon: SiPrisma,
    name: "Prisma",
    category: "ORM",
    color: "#2D3748",
  },
  {
    id: 23,
    icon: SiSupabase,
    name: "Supabase",
    category: "Backend",
    color: "#3ECF8E",
  },

  // ===========================
  // DevOps & Cloud
  // ===========================

  {
    id: 24,
    icon: FaDocker,
    name: "Docker",
    category: "DevOps",
    color: "#2496ED",
  },
  {
    id: 25,
    icon: SiKubernetes,
    name: "Kubernetes",
    category: "DevOps",
    color: "#326CE5",
  },
  {
    id: 26,
    icon: FaAws,
    name: "AWS",
    category: "Cloud",
    color: "#FF9900",
  },
  {
    id: 27,
    icon: SiGooglecloud,
    name: "Google Cloud",
    category: "Cloud",
    color: "#4285F4",
  },
  {
    id: 28,
    icon: SiNginx,
    name: "Nginx",
    category: "Server",
    color: "#009639",
  },
  {
    id: 29,
    icon: FaLinux,
    name: "Linux",
    category: "OS",
    color: "#FCC624",
  },
  {
    id: 30,
    icon: SiVercel,
    name: "Vercel",
    category: "Deployment",
    color: "#FFFFFF",
  },
  {
    id: 31,
    icon: SiNetlify,
    name: "Netlify",
    category: "Deployment",
    color: "#00C7B7",
  },

  // ===========================
  // AI
  // ===========================
// ===========================
// AI
// ===========================

{
  id: 32,
  icon: FaRobot,
  name: "OpenAI",
  category: "AI",
  color: "#10A37F",
},
{
  id: 33,
  icon: FaBrain,
  name: "Gemini",
  category: "AI",
  color: "#4285F4",
},
{
  id: 34,
  icon: FaRobot,
  name: "LangChain",
  category: "AI",
  color: "#00C389",
},

  // ===========================
  // Tools
  // ===========================

  {
    id: 35,
    icon: FaGitAlt,
    name: "Git",
    category: "Version Control",
    color: "#F05032",
  },
  {
    id: 36,
    icon: FaGithub,
    name: "GitHub",
    category: "Repository",
    color: "#FFFFFF",
  },
  {
    id: 37,
    icon: SiPostman,
    name: "Postman",
    category: "API Testing",
    color: "#FF6C37",
  },
  {
    id: 38,
    icon: FaFigma,
    name: "Figma",
    category: "Design",
    color: "#F24E1E",
  },
  {
    id: 39,
    icon: FaVuejs,
    name: "Vue.js",
    category: "Frontend",
    color: "#4FC08D",
  },
  {
    id: 40,
    icon: FaAngular,
    name: "Angular",
    category: "Frontend",
    color: "#DD0031",
  },
];

export default technologies;