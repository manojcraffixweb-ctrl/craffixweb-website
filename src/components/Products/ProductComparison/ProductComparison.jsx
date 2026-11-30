import { motion } from "framer-motion";
import { FaCheckCircle } from "react-icons/fa";
import Container from "../../common/Container/Container";
import comparisonData from "./comparisonData";
import "./ProductComparison.css";

function ProductComparison() {
  return (
    <section className="product-comparison" id="product-comparison">
      <Container>
        <motion.div
          className="products-sec-header"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="products-sec-eyebrow">COMPARE PRODUCTS</span>
          <h2 className="products-sec-title">
            Choose the Right Solution for Your Business
          </h2>
          <p className="products-sec-desc">
            Whether you need a ready-to-use platform or a completely custom
            solution, we have products designed to meet your business needs.
          </p>
        </motion.div>

        <motion.div
          className="comparison-table-wrapper"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        >
          <table className="comparison-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Best For</th>
                <th>Deployment</th>
                <th>Customization</th>
                <th>Support</th>
              </tr>
            </thead>

            <tbody>
              {comparisonData.map((item, idx) => (
                <tr
                  key={item.id}
                  className={idx % 2 === 1 ? "is-alt-row" : ""}
                >
                  <td data-label="Product" className="col-product">
                    <strong>{item.product}</strong>
                    <p>{item.description}</p>
                  </td>

                  <td data-label="Best For" className="col-best-for">
                    <span className="cmp-text">{item.bestFor}</span>
                  </td>

                  <td data-label="Deployment" className="col-deployment">
                    <span className="cmp-badge neutral">{item.deployment}</span>
                  </td>

                  <td data-label="Customization" className="col-custom">
                    <span
                      className={`cmp-badge level-${item.customization.toLowerCase()}`}
                    >
                      {item.customization}
                    </span>
                  </td>

                  <td data-label="Support" className="col-support">
                    <span className="cmp-support-pill">
                      <FaCheckCircle />
                      <span>{item.support}</span>
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      </Container>
    </section>
  );
}

export default ProductComparison;
