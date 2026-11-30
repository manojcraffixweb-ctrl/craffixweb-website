import { motion } from "framer-motion";
import Container from "../../common/Container/Container";
import roadmapData from "./roadmapData";
import RoadmapItem from "./RoadmapItem";
import "./ProductRoadmap.css";

function ProductRoadmap() {
  return (
    <section className="product-roadmap" id="product-roadmap">
      <Container>
        <motion.div
          className="products-sec-header"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="products-sec-eyebrow">ROADMAP</span>
          <h2 className="products-sec-title">
            Building the Future of Business Software
          </h2>
          <p className="products-sec-desc">
            Our roadmap reflects our commitment to continuously expanding our
            software ecosystem with innovative products and AI-powered
            solutions.
          </p>
        </motion.div>

        <div className="roadmap-timeline">
          <div className="roadmap-rail" aria-hidden="true">
            <motion.div
              className="roadmap-rail-fill"
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>

          <div className="roadmap-list">
            {roadmapData.map((item, index) => (
              <RoadmapItem key={item.id} index={index} {...item} />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

export default ProductRoadmap;
