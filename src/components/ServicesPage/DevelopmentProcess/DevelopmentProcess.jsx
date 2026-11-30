import { motion } from "framer-motion";
import Container from "../../common/Container/Container";
import processData from "./processData";
import "./DevelopmentProcess.css";

function DevelopmentProcess() {
  return (
    <section className="development-process" id="development-process">
      <Container>
        {/* Section Heading */}
        <motion.div
          className="process-header"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="process-eyebrow">OUR PROCESS</span>
          <h2 className="process-heading">Our Proven Development Process</h2>
          <p className="process-description">
            Every successful project follows a transparent and structured
            workflow, from discovery to deployment.
          </p>
        </motion.div>

        {/* 6-Stage Timeline */}
        <div className="process-timeline-wrapper">
          {/* Desktop Continuous Horizontal Line (runs through indicator nodes) */}
          <div className="process-timeline-rail" aria-hidden="true">
            <motion.div
              className="process-timeline-fill"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>

          <div className="process-stages-grid">
            {processData.map((step, index) => {
              const IconComponent = step.icon;
              const stageNum = String(index + 1).padStart(2, "0");

              return (
                <motion.article
                  key={step.id}
                  className="process-stage-item"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{
                    duration: 0.45,
                    delay: index * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {/* Timeline Indicator Node */}
                  <div className="process-node-anchor" aria-hidden="true">
                    <span
                      className="process-node"
                      style={{ "--node-delay": `${index * 0.45}s` }}
                    >
                      <span className="process-node-pulse" />
                      <span className="process-node-core" />
                    </span>
                    <span className="process-node-stem" />
                  </div>

                  {/* Stage Card */}
                  <div className="process-stage-card">
                    <div className="process-card-top">
                      <span className="process-step-num">{stageNum}</span>
                      <div className="process-icon-box">
                        <IconComponent />
                      </div>
                    </div>

                    <h3 className="process-stage-title">{step.title}</h3>
                    <p className="process-stage-desc">{step.description}</p>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}

export default DevelopmentProcess;
