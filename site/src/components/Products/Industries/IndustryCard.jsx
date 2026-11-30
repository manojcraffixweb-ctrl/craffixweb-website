import { motion } from "framer-motion";

function IndustryCard({ icon: Icon, title, description, index = 0 }) {
  return (
    <motion.article
      className="industry-card"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{
        duration: 0.42,
        delay: index * 0.05,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <div className="industry-icon">
        <Icon />
      </div>

      <h3>{title}</h3>
      <p>{description}</p>
    </motion.article>
  );
}

export default IndustryCard;
