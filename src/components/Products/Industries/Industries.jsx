import { motion } from "framer-motion";
import Container from "../../common/Container/Container";
import industries from "./industriesData";
import IndustryCard from "./IndustryCard";
import "./Industries.css";

function Industries() {
  return (
    <section className="industries" id="industries">
      <Container>
        <motion.div
          className="products-sec-header"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="products-sec-eyebrow">INDUSTRIES</span>
          <h2 className="products-sec-title">Industries We Empower</h2>
          <p className="products-sec-desc">
            Our solutions are designed to adapt to businesses across multiple
            industries, helping organizations improve efficiency and accelerate
            digital transformation.
          </p>
        </motion.div>

        <div className="industries-grid">
          {industries.map((industry, index) => (
            <IndustryCard key={industry.id} index={index} {...industry} />
          ))}
        </div>
      </Container>
    </section>
  );
}

export default Industries;
