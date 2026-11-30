import { motion } from "framer-motion";
import Container from "../../common/Container/Container";
import products from "./productsData";
import ProductCard from "./ProductCard";
import "./FeaturedProducts.css";

function FeaturedProducts() {
  return (
    <section className="featured-products" id="featured-products">
      <Container>
        <motion.div
          className="products-sec-header"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="products-sec-eyebrow">FEATURED PRODUCTS</span>
          <h2 className="products-sec-title">Powerful Software Solutions</h2>
          <p className="products-sec-desc">
            Our products are designed to solve real business challenges through
            modern technology and user-focused experiences.
          </p>
        </motion.div>

        <div className="featured-products-grid">
          {products.map((product, index) => (
            <ProductCard key={product.id} index={index} {...product} />
          ))}
        </div>
      </Container>
    </section>
  );
}

export default FeaturedProducts;
