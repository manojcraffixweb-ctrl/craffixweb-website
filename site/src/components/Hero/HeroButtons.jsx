import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";

function HeroButtons() {
  return (
    <div className="hero-buttons">
      <Link to="/contact" className="primary-btn">
        <span>Start Your Project</span>
        <FiArrowRight />
      </Link>

      <Link to="/products" className="secondary-btn">
        Explore Products
      </Link>
    </div>
  );
}

export default HeroButtons;
