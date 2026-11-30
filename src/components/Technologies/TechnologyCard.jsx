import "./Technologies.css";

function TechnologyCard({ tech }) {

    const Icon = tech.icon;

    return (

        <div className="technology-card">

            <div className="technology-icon">
                <Icon />
            </div>

            <h3>{tech.name}</h3>

            <span>{tech.category}</span>

        </div>

    );

}

export default TechnologyCard;