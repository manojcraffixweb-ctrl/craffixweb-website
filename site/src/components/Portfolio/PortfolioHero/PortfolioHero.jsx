import "./PortfolioHero.css";
import Container from "../../common/Container/Container";
import { useNavigate } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";
import { HiOutlineGlobeAlt } from "react-icons/hi";
import { MdDashboardCustomize } from "react-icons/md";
import { BsPhone } from "react-icons/bs";

function PortfolioHero() {
  const navigate = useNavigate();

  return (
    <section className="portfolio-hero">
      <Container>
        <div className="portfolio-hero-wrapper">
          <div className="portfolio-hero-content">
            <span className="hero-tag">OUR PORTFOLIO</span>

            <h1>
              Turning Ideas Into
              <br />
              Powerful Digital Products
            </h1>

            <p>
              Explore a selection of projects delivered by CraffixWeb
              Technologies. From enterprise applications to modern business
              websites, our work reflects innovation, scalability and
              exceptional user experience.
            </p>

            <div className="hero-buttons">
              <button
                className="primary-btn"
                onClick={() => navigate("/portfolio")}
              >
                View Portfolio
                <FaArrowRight />
              </button>

              <button
                className="secondary-btn"
                onClick={() => navigate("/contact")}
              >
                Start Your Project
              </button>
            </div>
          </div>

          <div className="portfolio-showcase">
            <div
              className="portfolio-card card-one"
              onClick={() => navigate("/services")}
              style={{ cursor: "pointer" }}
            >
              <HiOutlineGlobeAlt />

              <h4>Business Website</h4>

              <span>Responsive Web Solution</span>
            </div>

            <div
              className="portfolio-card card-two"
              onClick={() => navigate("/products/crewdesk")}
              style={{ cursor: "pointer" }}
            >
              <MdDashboardCustomize />

              <h4>CrewDesk</h4>

              <span>Workspace Management</span>
            </div>

            <div
              className="portfolio-card card-three"
              onClick={() => navigate("/services")}
              style={{ cursor: "pointer" }}
            >
              <BsPhone />

              <h4>Mobile App</h4>

              <span>Cross Platform</span>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default PortfolioHero;