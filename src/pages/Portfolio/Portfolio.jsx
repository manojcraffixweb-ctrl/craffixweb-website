import PortfolioHero from "../../components/Portfolio/PortfolioHero/PortfolioHero";
import FeaturedProjects from "../../components/Portfolio/FeaturedProjects/FeaturedProjects";
import ProjectCategories from "../../components/Portfolio/ProjectCategories/ProjectCategories";
import DevelopmentApproach from "../../components/Portfolio/DevelopmentApproach/DevelopmentApproach";
import WhyProjectsStandOut from "../../components/Portfolio/WhyProjectsStandOut/WhyProjectsStandOut";
import PortfolioFAQ from "../../components/Portfolio/PortfolioFAQ/PortfolioFAQ";
import CTA from "../../components/CTA/CTA";

function Portfolio() {
  return (
    <>
      <PortfolioHero />
      <FeaturedProjects />
      <ProjectCategories />
      <DevelopmentApproach />
      <WhyProjectsStandOut />
      <PortfolioFAQ />
      <CTA />
    </>
  );
}

export default Portfolio;