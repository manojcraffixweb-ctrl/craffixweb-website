import { motion } from "framer-motion";
import { FaCode, FaUsers, FaLaptopCode, FaHeadset } from "react-icons/fa";
import "./Stats.css";

const stats = [
  {
    icon: <FaCode />,
    number: "15+",
    title: "Projects Delivered",
  },
  {
    icon: <FaUsers />,
    number: "20+",
    title: "Team Members",
  },
  {
    icon: <FaLaptopCode />,
    number: "7+",
    title: "Digital Services",
  },
  {
    icon: <FaHeadset />,
    number: "24/7",
    title: "Support",
  },
];

function Stats() {
  return (
    <section className="stats-section">
      <div className="stats-grid">
        {stats.map((item, index) => (
          <motion.div
  key={index}
  className="stats-card"
  initial={{ opacity: 0, y: 30 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ delay: index * 0.1 }}
  viewport={{ once: true }}
>
  <div className="stats-icon">
    {item.icon}
  </div>

  <div className="stats-content">
    <h2>{item.number}</h2>
    <p>{item.title}</p>
  </div>
</motion.div>
        ))}
      </div>
    </section>
  );
}

export default Stats;