import { motion } from "framer-motion";
import Container from "../../common/Container/Container";
import industries from "../../Products/Industries/industriesData";
import "./WorksIndustries.css";

function WorksIndustries() {
  return (
    <section className="works-industries" id="industries-we-empower">
      <div className="wi-ambient-glow wi-glow-1" aria-hidden="true" />
      <div className="wi-ambient-glow wi-glow-2" aria-hidden="true" />

      <Container>
        <motion.div
          className="wi-header"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="wi-eyebrow">
            <span className="wi-eyebrow-dot" aria-hidden="true" />
            INDUSTRIES WE EMPOWER
          </span>

          <h2 className="wi-heading">
            Technology Solutions for{" "}
            <span className="wi-heading-accent">Every Industry.</span>
          </h2>

          <p className="wi-description">
            We build intelligent digital solutions tailored to the unique needs
            of businesses across industries, helping organizations streamline
            operations and accelerate growth.
          </p>
        </motion.div>

        <div className="wi-grid">
          {industries.map((industry, index) => {
            const IconComponent = industry.icon;
            const sectorNum = String(index + 1).padStart(2, "0");

            return (
              <motion.article
                key={industry.id}
                className="wi-card"
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{
                  duration: 0.44,
                  delay: index * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <span className="wi-card-border" aria-hidden="true" />

                <div className="wi-card-inner">
                  <div className="wi-card-top">
                    <div className="wi-icon-box">
                      <IconComponent />
                    </div>
                    <span className="wi-sector-num">{sectorNum}</span>
                  </div>

                  <h3 className="wi-card-title">{industry.title}</h3>
                  <p className="wi-card-desc">{industry.description}</p>

                  <div className="wi-card-accent-line" aria-hidden="true" />
                </div>
              </motion.article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

export default WorksIndustries;
