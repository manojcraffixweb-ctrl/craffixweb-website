import ContactHero from "../../components/Contact/ContactHero/ContactHero";
import ContactInfo from "../../components/Contact/ContactInfo/ContactInfo";
import ServiceInquiry from "../../components/Contact/ServiceInquiry/ServiceInquiry";
import ContactFAQ from "../../components/Contact/ContactFAQ/ContactFAQ";

import CTA from "../../components/CTA/CTA";

function Contact() {
  return (
    <>
      <ContactHero />
      <ContactInfo />
      <ServiceInquiry />
      <ContactFAQ />
      <CTA />
    </>
  );
}

export default Contact;