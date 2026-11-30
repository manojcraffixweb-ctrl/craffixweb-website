function OpportunityCard({ icon: Icon, title, type, description }) {
  return (
    <div className="opportunity-card">

      <div className="opportunity-icon">
        <Icon />
      </div>

      <span className="opportunity-status">
        {type}
      </span>

      <h3>{title}</h3>

      <p>{description}</p>

    </div>
  );
}

export default OpportunityCard;