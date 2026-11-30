import { motion } from "framer-motion";
import { LuTarget, LuEye, LuLayers, LuShieldCheck } from "react-icons/lu";
import "./CompanyIntro.css";

const PILLARS = [
  {
    number: "01",
    title: "OUR MISSION",
    description:
      "Empower businesses through AI-driven software, modern web technologies, and digital innovation.",
    Icon: LuTarget,
  },
  {
    number: "02",
    title: "OUR VISION",
    description:
      "Become one of India's most trusted technology companies delivering world-class software products.",
    Icon: LuEye,
  },
  {
    number: "03",
    title: "OUR APPROACH",
    description:
      "Understand real business challenges, plan intelligent solutions, build scalable technology, and continuously improve through innovation.",
    Icon: LuLayers,
  },
  {
    number: "04",
    title: "OUR VALUES",
    description:
      "Innovation, Integrity, Excellence, Collaboration, Customer Commitment, and Continuous Learning.",
    Icon: LuShieldCheck,
  },
];

function CompanyIntro() {
  return (
    <section className="company-intro">
      <div className="company-ambient-glow" aria-hidden="true" />

      <div className="company-container">
        <motion.div
          className="company-left"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: "-60px" }}
        >
          <span className="section-tag">WHO WE ARE</span>

          <h2>
            Building Digital Products That Create Real Business Value
          </h2>

          <p>
            CraffixWeb Technologies is a software and AI solutions company
            focused on building scalable digital products, enterprise
            applications, intelligent automation, and innovative customer
            experiences.
          </p>

          <p>
            We don&apos;t just develop websites—we create technology that helps
            businesses grow faster, automate operations, and prepare for the
            future.
          </p>
        </motion.div>

        <motion.div
          className="company-right"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.1 }}
          viewport={{ once: true, margin: "-60px" }}
        >
          <div className="info-grid">
            {PILLARS.map(({ number, title, description, Icon }) => (
              <article className="info-card" key={number}>
                <div className="pillar-card-top">
                  <div className="pillar-icon-box" aria-hidden="true">
                    <Icon />
                  </div>
                  <span className="pillar-number">{number}</span>
                </div>

                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default CompanyIntro;
