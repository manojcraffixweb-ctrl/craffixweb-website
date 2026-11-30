import "./DevelopmentApproach.css";
import { motion } from "framer-motion";

import Container from "../../common/Container/Container";
import SectionHeader from "../../common/SectionHeader/SectionHeader";

import approachData from "./approachData";

function DevelopmentApproach() {
  return (
    <section className="development-approach">

      <Container>

        <SectionHeader
          tag="OUR APPROACH"
          title="How We Deliver Successful Projects"
          description="Every project follows a structured methodology focused on quality, collaboration, innovation, and measurable business outcomes."
        />

        <div className="timeline">

          {approachData.map((step, index) => (

            <motion.div
              key={step.id}
              className={`timeline-item ${index % 2 !== 0 ? "right" : ""}`}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.12
              }}
            >

              <div className="timeline-content">

                <span className="step-number">
                  {String(step.id).padStart(2, "0")}
                </span>

                <h3>{step.title}</h3>

                <p>{step.description}</p>

              </div>

            </motion.div>

          ))}

          <div className="timeline-line"></div>

        </div>

      </Container>

    </section>
  );
}

export default DevelopmentApproach;