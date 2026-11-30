import { motion } from "framer-motion";

function ProcessCard({
    number,
    icon: Icon,
    title,
    description,
    index
}) {

    const isLeft = index % 2 === 0;

    return (

        <motion.div
            className={`timeline-item ${isLeft ? "left" : "right"}`}
            initial={{
                opacity: 0,
                x: isLeft ? -80 : 80,
            }}
            whileInView={{
                opacity: 1,
                x: 0,
            }}
            viewport={{ once: true }}
            transition={{
                duration: .6,
                delay: index * .12,
            }}
        >

            <div className="timeline-dot"></div>

            <div className="timeline-card">

                <div className="timeline-header">

                    <div className="timeline-icon">

                        <Icon />

                    </div>

                    <span className="timeline-number">

                        {number}

                    </span>

                </div>

                <h3>

                    {title}

                </h3>

                <p>

                    {description}

                </p>

            </div>

        </motion.div>

    );

}

export default ProcessCard;