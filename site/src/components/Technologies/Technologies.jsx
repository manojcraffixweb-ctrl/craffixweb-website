import "./Technologies.css";

import Container from "../common/Container/Container";
import SectionHeader from "../common/SectionHeader/SectionHeader";

import technologies from "./technologiesData";

function Technologies() {

    const row1 = technologies.slice(0, 12);
    const row2 = technologies.slice(12, 24);
    const row3 = technologies.slice(24);

    const renderRow = (items, direction) => (
        <div className={`marquee ${direction}`}>
            <div className="marquee-track">

                {[...items, ...items].map((tech, index) => (

                    <div className="tech-pill" key={`${tech.id}-${index}`}>

                        <span
    className="tech-icon"
    style={{ color: tech.color }}
>
    <tech.icon />
</span>


                        <span className="tech-name">
                            {tech.name}
                        </span>

                    </div>

                ))}

            </div>
        </div>
    );

    return (

        <section className="technologies-section">

            <Container>

                <SectionHeader
                    tag="TECHNOLOGIES"
                    title="Modern Technologies We Use"
                    description="We build secure, scalable and future-ready software using today's leading technologies."
                />

                <div className="tech-marquee-wrapper">

                    {renderRow(row1, "left")}

                    {renderRow(row2, "right")}

                    {renderRow(row3, "left")}

                </div>

            </Container>

        </section>

    );

}

export default Technologies;