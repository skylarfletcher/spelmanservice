// Designing the service card component to display service details
export default function ServiceCard(props) {
  return (
    <button
      className={`service-card ${props.active ? "service-card-active" : ""}`}
      onClick={props.onClick}
    >
      <div className="service-card-top">
        <h3>{props.title}</h3>
        <span className="badge">{props.count}</span>
      </div>
      <p className="muted small">{props.description}</p>
    </button>
  );
}


