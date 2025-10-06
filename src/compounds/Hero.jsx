// Designing the hero section with title, subtitle, and  props
export default function Hero(props) {
  return (
    <section className="hero">
      <div className="hero-inner">
        <h1>Find peer services across the AUC</h1>
        <p>Discover trusted Spelman & AUC providers.</p>
        {props.children}
      </div>
    </section>
  );
}
