import React from "react";
import { motion } from "framer-motion";

const LeadershipCard = ({ leader, index, onClick }) => {
  return (
    <motion.div
      className="leadership-card"
      onClick={onClick}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.5,
        delay: index * 0.15,
      }}
      whileHover={{
        y: -10,
        scale: 1.03,
      }}
    >
      {/* Connector Dot */}
      <div className="leader-dot"></div>

      {/* Avatar */}
      <div className="leader-image">
        <img src={leader.image} alt={leader.name} />
      </div>

      {/* Content */}
      <div className="leader-info">
        <h3>{leader.name}</h3>

        <span>{leader.designation}</span>

        <p>{leader.quote}</p>
      </div>
    </motion.div>
  );
};

export default LeadershipCard;