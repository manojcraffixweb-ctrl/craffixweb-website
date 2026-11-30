import Hero from "../../components/Hero/Hero";
import Stats from "../../components/Stats/Stats";
import CompanyIntro from "../../components/CompanyIntro/CompanyIntro";
import Services from "../../components/Services/Services";
import WhyChooseUs from "../../components/WhyChoose/WhyChoose";
import Process from "../../components/Process/Process";
// import PortfolioPreview from "../../components/PortfolioPreview/PortfolioPreview";
import Technologies from "../../components/Technologies/Technologies";
import FAQ from "../../components/FAQ/FAQ";
import CTA from "../../components/CTA/CTA";

function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <CompanyIntro />
      <Services />
        <WhyChooseUs />
        <Process />
        {/* <PortfolioPreview /> */}
        <Technologies />
        <FAQ />
        <CTA />

    </>
  );
}

export default Home;