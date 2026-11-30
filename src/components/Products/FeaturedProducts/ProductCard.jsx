import { motion } from "framer-motion";
import { FaCheck } from "react-icons/fa";

function ProductCard({
  icon: Icon,
  title,
  status,
  description,
  features,
  index = 0,
}) {
  const statusSlug = status.toLowerCase().includes("flagship")
    ? "flagship"
    : status.toLowerCase().includes("coming")
    ? "upcoming"
    : "available";

  return (
    <motion.article
      className={`featured-product-card status-${statusSlug}`}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{
        duration: 0.45,
        delay: index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <div className="fp-card-top">
        <div className="fp-icon-box">
          <Icon />
        </div>
        <span className={`fp-status-pill ${statusSlug}`}>{status}</span>
      </div>

      <h3 className="fp-card-title">{title}</h3>
      <p className="fp-card-desc">{description}</p>

      <div className="fp-features-block">
        <span className="fp-features-label">Core Capabilities</span>
        <div className="fp-features-list">
          {features.map((feature) => (
            <span key={feature} className="fp-feature-chip">
              <FaCheck className="fp-chip-check" />
              {feature}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  );
}

export default ProductCard;
