import "./PortfolioPreview.css";

function PortfolioCard({ project }) {
  return (
    <div className="portfolio-card">

      <div className="portfolio-status">
        {project.status}
      </div>

      <h3>{project.title}</h3>

      <h5>{project.category}</h5>

      <p>{project.description}</p>

      <div className="tech-stack">
        {project.technologies.map((tech) => (
          <span key={tech}>{tech}</span>
        ))}
      </div>

    </div>
  );
}

export default PortfolioCard;