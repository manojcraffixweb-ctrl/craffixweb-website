import { motion } from "framer-motion";
import "./Process.css";

import Container from "../common/Container/Container";
import SectionHeader from "../common/SectionHeader/SectionHeader";

import processData from "./processData";
import ProcessCard from "./ProcessCard";

function Process() {
  return (
    <section className="process-section">

      <Container>

        <SectionHeader
          tag="OUR PROCESS"
          title="A Simple & Transparent Development Process"
          description="We follow a structured workflow to ensure every project is delivered with quality, transparency, and on-time execution."
        />

        <div className="process-flow">

  <div className="process-row process-row-top">
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    >
      <ProcessCard step={processData[0]} />
    </motion.div>
  </div>

  <div className="process-row process-row-middle">

    <motion.div
      initial={{ opacity: 0, x: -40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: .1 }}
    >
      <ProcessCard step={processData[1]} />
    </motion.div>

    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: .2 }}
      className="process-center"
    >
      <ProcessCard step={processData[3]} />
    </motion.div>

    <motion.div
      initial={{ opacity: 0, x: 40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: .3 }}
    >
      <ProcessCard step={processData[2]} />
    </motion.div>

  </div>

  <div className="process-row process-row-bottom">

    <motion.div
      initial={{ opacity: 0, x: -40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: .4 }}
    >
      <ProcessCard step={processData[4]} />
    </motion.div>

    <motion.div
      initial={{ opacity: 0, x: 40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: .5 }}
    >
      <ProcessCard step={processData[5]} />
    </motion.div>

  </div>

</div>

      </Container>

    </section>
  );
}

export default Process;