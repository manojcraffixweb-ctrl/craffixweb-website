import "./ServiceDetail.css";
import Container from "../../common/Container/Container";
import { FaCheckCircle } from "react-icons/fa";

function ServiceDetail({
    tag,
    title,
    description,
    features,
    technologies,
    reverse = false,
    image
}) {

    return (

        <section className="service-detail">

            <Container>

                <div className={`service-detail-grid ${reverse ? "reverse" : ""}`}>

                    <div className="service-image">

                        <img
                            src={image}
                            alt={title}
                        />

                    </div>

                    <div className="service-content">

                        <span>{tag}</span>

                        <h2>{title}</h2>

                        <p>{description}</p>

                        <div className="feature-list">

                            {features.map((feature, index) => (

                                <div
                                    className="feature-item"
                                    key={index}
                                >
                                    <FaCheckCircle />

                                    <span>{feature}</span>

                                </div>

                            ))}

                        </div>

                        <div className="technology-list">

                            {technologies.map((tech, index) => (

                                <span key={index}>
                                    {tech}
                                </span>

                            ))}

                        </div>

                    </div>

                </div>

            </Container>

        </section>

    );

}

export default ServiceDetail;