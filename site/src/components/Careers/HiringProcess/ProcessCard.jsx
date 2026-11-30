function ProcessCard({ icon: Icon, title, description, id }) {
  return (
    <div className="process-card">

      <div className="process-number">
        {id}
      </div>

      <div className="process-icon">
        <Icon />
      </div>

      <h3>{title}</h3>

      <p>{description}</p>

    </div>
  );
}

export default ProcessCard;