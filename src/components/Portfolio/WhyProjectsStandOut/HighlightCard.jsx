function HighlightCard({ icon: Icon, title, description }) {
  return (
    <div className="highlight-card">

      <div className="highlight-icon">
        <Icon />
      </div>

      <h3>{title}</h3>

      <p>{description}</p>

    </div>
  );
}

export default HighlightCard;