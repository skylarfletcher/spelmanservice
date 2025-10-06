// Designing the provider card component to display provider details
function ProviderCard(props) {
  const p = props.provider;
  return (
    <article className="card">
      <img className="card-img" src={p.image} alt={p.name} />
      <div className="card-body">
        <h3 className="card-title">{p.name}</h3>
        <p className="card-sub">{p.service}</p>
        <p className="card-bio">{p.bio}</p>
        <div className="card-row">
          <span className="price">{p.price}</span>
          <button className="btn" onClick={() => props.onContact(p)}>Contact</button>
        </div>
      </div>
    </article>
  )
};

export default ProviderCard;