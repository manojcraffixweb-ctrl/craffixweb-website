import "./Categories.css";

import { motion } from "framer-motion";

import Container from "../../common/Container/Container";
import SectionHeader from "../../common/SectionHeader/SectionHeader";

import categories from "./categoryData";

function Categories() {

    return (

        <section className="blog-categories">

            <Container>

                <div className="categories-wrapper">

                    {/* ==============================
                        LEFT SIDE
                    ============================== */}

                    <motion.div
                        className="categories-left"
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: .6 }}
                    >

                        <SectionHeader
                            tag="CATEGORIES"
                            title="Browse Topics"
                            description="Explore articles covering software development, AI, digital marketing, cloud technologies, UI/UX, and business innovation."
                        />


                        <div className="category-list">

                            {categories.map((item) => {

                                const Icon = item.icon;

                                return (

                                    <div
                                        className="category-row"
                                        key={item.id}
                                    >

                                        <div className="category-info">


                                          <div className="category-image">

                                                <img
                                                     src={item.image}
                                                     alt={item.title}
                                                  />

                                            </div>

                                              <div className="category-icon">
                                                   <Icon/>
                                                 </div>




                                            <div className="category-text">

                                                <h3>
                                                    {item.title}
                                                </h3>

                                                <p>
                                                    {item.description}
                                                </p>

                                            </div>

                                        </div>


                                        <span className="article-count">

                                            {item.articles} Articles

                                        </span>

                                    </div>

                                );

                            })}

                        </div>

                    </motion.div>


                    {/* ==============================
                        RIGHT SIDE
                    ============================== */}

                    <motion.div
                        className="categories-right"
                        initial={{ opacity: 0, x: 40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: .6 }}
                    >

                        <div className="tech-board">

                            <div className="floating-card card1">
                                AI
                            </div>

                            <div className="floating-card card2">
                                React
                            </div>

                            <div className="floating-card card3">
                                Node.js
                            </div>

                            <div className="floating-card card4">
                                UI / UX
                            </div>


                            <div className="center-circle">

                                Knowledge
                                <br />
                                Hub

                            </div>

                        </div>

                    </motion.div>

                </div>

            </Container>

        </section>

    );

}

export default Categories;
