import "./HiringProcess.css";
import { motion } from "framer-motion";
import processData from "./processData";

function HiringProcess() {
  return (
    <section className="hiring-process">
      <div className="hp-container">
        <motion.div
          className="hp-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
        >
          <span className="hp-eyebrow">HIRING PROCESS</span>
          <h2>Your Journey Starts Here</h2>
          <p>
            A simple and transparent process to help you become part of
            CraffixWeb.
          </p>
        </motion.div>

        <div className="hp-timeline">
          <div className="hp-line-track" aria-hidden="true">
            <span className="hp-line-pulse"></span>
          </div>

          <div className="hp-steps-grid">
            {processData.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.article
                  key={item.id}
                  className="hp-step-card"
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: index * 0.1 }}
                >
                  <div className="hp-node-wrap">
                    <span className="hp-step-node">{item.step}</span>
                  </div>

                  <div className="hp-card-body">
                    <div className="hp-card-icon">
                      <Icon />
                    </div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default HiringProcess;
