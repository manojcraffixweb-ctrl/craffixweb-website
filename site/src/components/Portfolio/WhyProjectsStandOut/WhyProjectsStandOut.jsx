import "./WhyProjectsStandOut.css";

import { motion } from "framer-motion";

import Container from "../../common/Container/Container";
import SectionHeader from "../../common/SectionHeader/SectionHeader";

import highlights from "./highlightsData";
import HighlightItem from "./HighlightItem";

function WhyProjectsStandOut() {

    return (

        <section className="projects-standout">

            <Container>

                <div className="standout-wrapper">

                    <motion.div
                        className="standout-left"
                        initial={{ opacity: 0, x: -60 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: .6 }}
                    >

                        <SectionHeader
                            tag="WHY CHOOSE US"
                            title="Projects Built for Performance, Growth & Long-Term Success"
                            description="We combine premium design, modern technologies, and business-focused engineering to create software that drives measurable results."
                        />

                        <div className="feature-list">

                            {highlights.map(item => (

                                <HighlightItem
                                    key={item.id}
                                    {...item}
                                />

                            ))}

                        </div>

                    </motion.div>

                    <motion.div
                        className="standout-right"
                        initial={{ opacity: 0, x: 60 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: .6 }}
                    >

                        <div className="dashboard-window">

                            <div className="window-header">

                                <span></span>
                                <span></span>
                                <span></span>

                            </div>

                            <div className="window-body">

                                <div className="metric-card">
                                    <h4>Projects</h4>
                                    <strong>120+</strong>
                                </div>

                                <div className="metric-card">
                                    <h4>Clients</h4>
                                    <strong>85+</strong>
                                </div>

                                <div className="metric-card">
                                    <h4>Success</h4>
                                    <strong>99%</strong>
                                </div>

                                <div className="metric-card">
                                    <h4>Support</h4>
                                    <strong>24/7</strong>
                                </div>

                            </div>

                        </div>

                    </motion.div>

                </div>

            </Container>

        </section>

    );

}

export default WhyProjectsStandOut;