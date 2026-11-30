import "./Process.css";

function ProcessCard({ step }) {
  const Icon = step.icon;

  return (
    <div className="process-card">

      <div className="process-number">
        {step.id}
      </div>

      <div className="process-icon">
        <Icon />
      </div>

      <h3>{step.title}</h3>

      <p>{step.description}</p>

    </div>
  );
}

export default ProcessCard;