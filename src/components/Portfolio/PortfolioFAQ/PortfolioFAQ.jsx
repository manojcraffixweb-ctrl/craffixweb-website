import "./PortfolioFAQ.css";

import Container from "../../common/Container/Container";
import SectionHeader from "../../common/SectionHeader/SectionHeader";

import faqData from "./faqData";
import FAQItem from "./FAQItem";

function PortfolioFAQ() {
  return (
    <section className="portfolio-faq">

      <Container>

        <SectionHeader
          tag="PORTFOLIO FAQ"
          title="Frequently Asked Questions"
          description="Learn more about our project delivery process, customization options, and post-launch support."
        />

        <div className="portfolio-faq-wrapper">
          {faqData.map((item) => (
            <FAQItem key={item.id} {...item} />
          ))}
        </div>

      </Container>

    </section>
  );
}

export default PortfolioFAQ;