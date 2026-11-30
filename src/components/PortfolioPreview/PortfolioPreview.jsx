import { motion } from "framer-motion";
import "./PortfolioPreview.css";

import Container from "../common/Container/Container";
import SectionHeader from "../common/SectionHeader/SectionHeader";

import portfolioData from "./portfolioData";
import PortfolioCard from "./PortfolioCard";

function PortfolioPreview() {
  return (
    <section className="portfolio-section">

      <Container>

        <SectionHeader
          tag="OUR WORK"
          title="Featured Projects"
          description="Explore some of the software solutions and digital products we've built using modern technologies."
        />

        <div className="portfolio-grid">

          {portfolioData.map((project, index) => (
            <motion.div className="portfolio-item"
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <PortfolioCard project={project} />
            </motion.div>
          ))}

        </div>

      </Container>

    </section>
  );
}

export default PortfolioPreview;