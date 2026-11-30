import { motion } from "framer-motion";
import "./WhyChoose.css";

import data from "./whyChooseData";
import WhyChooseCard from "./WhyChooseCard";

function WhyChoose() {
  return (
    <section className="why-section">
      <div className="why-section-inner">
        <motion.div
          className="why-section-heading"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
        >
          <span className="why-section-label">WHY CHOOSE US</span>

          <h2>
            Your Technology Partner
            <br />
            <span className="why-heading-gradient">For Long-Term Growth</span>
          </h2>

          <p>
            We don&apos;t just build software—we create digital solutions that
            help businesses improve efficiency, strengthen their brand, and grow
            with confidence.
          </p>
        </motion.div>

        <div className="why-bento-grid">
          {data.map((item, index) => (
            <motion.div
              key={item.id}
              className={`why-bento-slot slot-${item.variant}`}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
            >
              <WhyChooseCard item={item} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhyChoose;
