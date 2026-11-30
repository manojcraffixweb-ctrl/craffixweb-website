import "./TechOrbit.css";

import {
  SiMongodb,
  SiJavascript,
  SiTypescript,
} from "react-icons/si";

import {
  FaReact,
  FaNodeJs,
  FaDocker,
  FaAws,
  FaGithub,
  FaRobot,
  FaGlobe,
  FaMobileAlt,
  FaCloud,
  FaLayerGroup,
} from "react-icons/fa";

const techs = [
  { icon: <FaReact />, color: "#61DAFB", label: "React" },
  { icon: <FaNodeJs />, color: "#68A063", label: "Node.js" },
  { icon: <SiMongodb />, color: "#47A248", label: "MongoDB" },
  { icon: <FaDocker />, color: "#2496ED", label: "Docker" },
  { icon: <FaAws />, color: "#FF9900", label: "AWS" },
  { icon: <FaRobot />, color: "#10A37F", label: "AI" },
  { icon: <FaGithub />, color: "#E2E8F0", label: "GitHub" },
  { icon: <SiJavascript />, color: "#F7DF1E", label: "JavaScript" },
  { icon: <SiTypescript />, color: "#3178C6", label: "TypeScript" },
];

const solutions = [
  { icon: <FaGlobe />, color: "#38BDF8", label: "Website Development" },
  { icon: <FaMobileAlt />, color: "#60A5FA", label: "Mobile Applications" },
  { icon: <FaRobot />, color: "#FBBF24", label: "AI Solutions" },
  { icon: <FaCloud />, color: "#E2E8F0", label: "Cloud Services" },
  { icon: <FaLayerGroup />, color: "#A78BFA", label: "Enterprise Software" },
];

function TechOrbit() {
  return (
    <div className="tech-orbit">
      <div className="orbit-wrapper">
        {/* Center Card */}
        <div className="center-card">
          <div className="center-card-top-glow" aria-hidden="true"></div>
          <span className="badge">CRAFFIXWEB</span>

          <h2>Digital Solutions</h2>

          <ul>
            {solutions.map((item) => (
              <li key={item.label}>
                <span className="solution-icon" style={{ color: item.color }}>
                  {item.icon}
                </span>
                <span>{item.label}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Orbit Icons */}
        {techs.map((tech, index) => {
          const delay = `${(index * 0.28).toFixed(2)}s`;
          const duration = `${(7.4 + (index % 3) * 0.6).toFixed(1)}s`;

          return (
            <div
              key={tech.label}
              className="orbit-item"
              style={{
                "--angle": `${index * (360 / techs.length)}deg`,
                "--color": tech.color,
                "--delay": delay,
                "--duration": duration,
              }}
            >
              <div className="orbit-icon" title={tech.label} aria-label={tech.label}>
                {tech.icon}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default TechOrbit;
