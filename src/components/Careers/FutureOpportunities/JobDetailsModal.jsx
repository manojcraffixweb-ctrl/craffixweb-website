import { useEffect } from "react";
import { motion } from "framer-motion";
import {
  FiX,
  FiMapPin,
  FiBriefcase,
  FiClock,
  FiCheckCircle,
  FiArrowRight,
} from "react-icons/fi";
import "./JobModals.css";

function JobDetailsModal({ job, onClose, onApply }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  if (!job) return null;
  const Icon = job.icon;

  return (
    <div
      className="job-modal-overlay"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="job-details-title"
    >
      <motion.div
        className="job-modal-card"
        initial={{ opacity: 0, scale: 0.96, y: 18 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="job-modal-close"
          onClick={onClose}
          aria-label="Close job details"
        >
          <FiX />
        </button>

        <div className="job-modal-header">
          <div className="job-modal-icon">
            <Icon />
          </div>
          <div>
            <span className="job-modal-dept">{job.department}</span>
            <h2 id="job-details-title">{job.title}</h2>
            <div className="job-modal-meta">
              <span>
                <FiBriefcase /> {job.employmentType}
              </span>
              <span>
                <FiMapPin /> {job.location}
              </span>
              <span>
                <FiClock /> {job.experience}
              </span>
            </div>
          </div>
        </div>

        <div className="job-modal-body">
          <div className="job-detail-block">
            <h4>Role Overview</h4>
            <p>{job.fullDescription}</p>
          </div>

          <div className="job-detail-block">
            <h4>Key Responsibilities</h4>
            <ul className="job-detail-list">
              {job.responsibilities.map((item) => (
                <li key={item}>
                  <FiCheckCircle />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="job-detail-block">
            <h4>Required Technical Skills</h4>
            <div className="job-skills-tags">
              {job.skills.map((skill) => (
                <span key={skill} className="job-skill-tag">
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="job-detail-grid">
            <div className="job-detail-block">
              <h4>Qualifications &amp; Experience</h4>
              <p>
                {job.qualifications} ({job.experience} experience recommended.)
              </p>
            </div>

            <div className="job-detail-block">
              <h4>Preferred Skills</h4>
              <div className="job-skills-tags">
                {job.preferredSkills.map((skill) => (
                  <span key={skill} className="job-skill-tag job-skill-tag--muted">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="job-detail-block job-instructions-box">
            <h4>Application Instructions</h4>
            <p>{job.applicationInstructions}</p>
          </div>
        </div>

        <div className="job-modal-footer">
          <button type="button" className="job-btn-secondary" onClick={onClose}>
            Close
          </button>
          <button
            type="button"
            className="job-btn-primary"
            onClick={() => onApply(job)}
          >
            <span>Apply Now</span>
            <FiArrowRight />
          </button>
        </div>
      </motion.div>
    </div>
  );
}

export default JobDetailsModal;
