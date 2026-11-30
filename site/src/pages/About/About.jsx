import AboutHero from "../../components/About/AboutHero/AboutHero";
import WhoWeAre from "../../components/About/WhoWeAre/WhoWeAre";
import MissionVision from "../../components/About/MissionVision/MissionVision";
import Leadership from "../../components/About/Leadership/Leadership";
import CoreValues from "../../components/About/CoreValues/CoreValues";
import Journey from "../../components/About/Journey/Journey";
import WhyChooseBusiness from "../../components/About/WhyChooseBusiness/WhyChooseBusiness";
import CTA from "../../components/CTA/CTA";

function About() {
  return (
    <>
      <AboutHero />
      <WhoWeAre />
        <MissionVision />
        <Leadership/>
        <CoreValues />
        <Journey />
        <WhyChooseBusiness />
      <CTA />
    </>
  );
}

export default About;