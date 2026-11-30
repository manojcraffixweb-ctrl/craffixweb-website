import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiX, FiPhone, FiMail, FiLinkedin } from "react-icons/fi";
import "./LeadershipModal.css";

const LeadershipModal = ({ leader, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "auto";
    };
  }, [onClose]);

  return (
    <AnimatePresence>
      <motion.div
        className="leadership-modal-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="leadership-modal premium-modal"
          initial={{ opacity: 0, scale: 0.9, y: 40 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 40 }}
          transition={{ duration: 0.35 }}
          onClick={(e) => e.stopPropagation()}
        >
          <button className="modal-close" onClick={onClose}>
            <FiX />
          </button>

          <div className="modal-layout">

            {/* LEFT PANEL */}

            <div className="modal-left">

    <div className="modal-profile">
        <img src={leader.image} alt={leader.name} />
    </div>

    <div className="profile-content">

        <h2>{leader.name}</h2>

        <span className="designation">
            {leader.designation}
        </span>

        <div className="contact-list">

            <div className="contact-item">
                <FiPhone />
                <p>{leader.phone}</p>
            </div>

            <div className="contact-item">
                <FiMail />
                <p>{leader.email}</p>
            </div>

            <div className="contact-item">
                <FiLinkedin />
                <a
                    href={leader.linkedin}
                    target="_blank"
                    rel="noreferrer"
                >
                    LinkedIn Profile
                </a>
            </div>

        </div>

    </div>

</div>

            {/* RIGHT PANEL */}

            <div className="modal-right">

              <h3>About</h3>

              <p>{leader.about}</p>

              <div className="vision-box">

                <h4>Vision</h4>

                <p>
                  "{leader.quote}"
                </p>

              </div>

            </div>

          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default LeadershipModal;