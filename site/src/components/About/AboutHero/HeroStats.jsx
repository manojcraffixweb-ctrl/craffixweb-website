import { FaTrophy, FaLayerGroup, FaHeadset } from "react-icons/fa";
import "./HeroStats.css";

const stats = [
  {
    id: 1,
    icon: <FaTrophy />,
    value: "15+",
    label: "Projects Delivered",
  },
  {
    id: 2,
    icon: <FaLayerGroup />,
    value: "20+",
    label: "Modern Technologies",
  },
  {
    id: 3,
    icon: <FaHeadset />,
    value: "24/7",
    label: "Support & Maintenance",
  },
];

function HeroStats() {
  return (
    <div className="hero-stats">
      {stats.map((item) => (
        <div className="hero-stat-card" key={item.id}>
          <div className="hero-stat-icon">{item.icon}</div>

          <div className="hero-stat-content">
            <h3>{item.value}</h3>
            <span>{item.label}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

export default HeroStats;
