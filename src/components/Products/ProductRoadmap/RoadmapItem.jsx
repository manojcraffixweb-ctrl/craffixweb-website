import { motion } from "framer-motion";

function RoadmapItem({ icon: Icon, status, year, title, description, index = 0 }) {
  const statusSlug = status.toLowerCase().includes("available")
    ? "available"
    : status.toLowerCase().includes("development")
    ? "progress"
    : "vision";

  return (
    <motion.article
      className={`roadmap-item status-${statusSlug}`}
      initial={{ opacity: 0, x: -16 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{
        duration: 0.45,
        delay: index * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <div className="roadmap-node-col" aria-hidden="true">
        <div className="roadmap-icon">
          <Icon />
        </div>
      </div>

      <div className="roadmap-content">
        <div className="roadmap-meta-row">
          <span className={`roadmap-status ${statusSlug}`}>{status}</span>
          <span className="roadmap-year">{year}</span>
        </div>

        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </motion.article>
  );
}

export default RoadmapItem;
