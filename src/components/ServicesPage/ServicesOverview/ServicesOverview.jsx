import "./ServicesOverview.css";
import Container from "../../common/Container/Container";
import SectionHeader from "../../common/SectionHeader/SectionHeader";
import servicesOverview from "./servicesOverviewData";
import { motion } from "framer-motion";

function ServicesOverview() {
  return (
    <section className="services-overview">

      <Container>

        <SectionHeader
          tag="WHAT WE OFFER"
          title="Comprehensive Digital Services"
          description="From websites to AI-powered business solutions, we provide end-to-end digital services tailored to your business goals."
        />

        <div className="services-grid">

          {servicesOverview.map((service, index) => {

            const Icon = service.icon;

            return (

              <motion.div
                key={service.id}
                className="service-card"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: .5, delay: index * .08 }}
              >

                <div className="service-icon">

                  <Icon />

                </div>

                <h3>{service.title}</h3>

                <p>{service.description}</p>

              </motion.div>

            );

          })}

        </div>

      </Container>

    </section>
  );
}

export default ServicesOverview;