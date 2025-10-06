// Designing the headere with logo, search box, and nav links
export default function Header(props) {
  return (
    <header className="header">
      <div
        className="brand"
        role="button"
        tabIndex={0}
        onClick={props.onLogoClick}
        onKeyDown={(e) => e.key === "Enter" && props.onLogoClick()}
      >
        <span className="brand-text">Spelman Services</span>
      </div>
      <div className="search">
        <input
          value={props.query}
          onChange={(e) => props.onQueryChange(e.target.value)}
          placeholder="Search providers, skills, or categories…"
          aria-label="Search providers"
        />
      </div>
      <nav className="nav">
        <a href="#services">Services</a>
        <a href="#providers">Providers</a>
        <a href="#about">About</a>
      </nav>
    </header>
  );
}
