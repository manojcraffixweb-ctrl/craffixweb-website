import "./SectionHeader.css";

function SectionHeader({
    tag,
    title,
    description,
    center = true
}) {

    return (

        <div className={`section-header ${center ? "center" : ""}`}>

            <span>{tag}</span>

            <h2>{title}</h2>

            <p>{description}</p>

        </div>

    );

}

export default SectionHeader;