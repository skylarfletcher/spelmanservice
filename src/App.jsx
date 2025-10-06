// Skylar Fletcher, 10/05/2925 

import { useState } from "react";

// Import the components that were modified to 
import Header from "./compounds/Header.jsx";
import Hero from "./compounds/Hero.jsx";
import ServiceCard from "./compounds/ServiceCard.jsx";
import ProviderCard from "./compounds/ProviderCard.jsx";
import ContactForm from "./compounds/ContactForm.jsx";
import Footer from "./compounds/Footer.jsx";
import "./styles.css";

// Data for the categories provide, specifically for the service cards and filtering
import { SERVICES, PROVIDERS } from "./compounds/data.jsx";

function App() {

    // QUerying and filtering state
  const [query, setQuery] = useState(""); // Which the user type in the search box 
  const [activeCategory, setActiveCategory] = useState("all"); // WHich categoru is selected 
  const [selectedProvider, setSelectedProvider] = useState(null); // Provider to contact 

  // A text search is conducted to easily match the query
  const searchText = query.trim().toLowerCase();

 
  // Filter the providers based on the active category and search text
  const filteredProviders = [];
  for (const p of PROVIDERS) {
    //Check the category 
    const categoryOk = activeCategory === "all" || p.category === activeCategory;

    // Check the text search (name, service, bio)
    let textOk = true;
    if (searchText !== "") {
      const inName = p.name.toLowerCase().includes(searchText);
      const inService = p.service.toLowerCase().includes(searchText);
      const inBio = p.bio.toLowerCase().includes(searchText);
      textOk = inName || inService || inBio;
    }
    // If both match, include this provider

    if (categoryOk && textOk) {
      filteredProviders.push(p);
    }
  }

  //Build to count for each catgory badge 

  const counts = { all: PROVIDERS.length }; // Count all the provudors and the number of providers in the categories 
  for (const s of SERVICES) {
    let n = 0;
    for (const p of PROVIDERS) {
      if (p.category === s.id) {
        n = n + 1;
      }
    }
    counts[s.id] = n;
  }

  // Reset to "all" + clear search/selection
  function goHome() {
    setActiveCategory("all");
    setQuery("");
    setSelectedProvider(null);
  }

  return (
    // return the UI structure
    <div className="app-shell">
      {/* Header: simple search + logo resets */}
      <Header query={query} onQueryChange={setQuery} onLogoClick={goHome} />

      {/* Hero: one All button */}
      <Hero>
        <div className="hero-actions">
          <button
            className={"pill" + (activeCategory === "all" ? " pill-active" : "")}
            onClick={goHome}
          >
            All Providers ({counts.all})
          </button>
        </div>
      </Hero>

      {/* Categories */}
      <main className="container">
        <section id="services" className="services-grid">
          {SERVICES.map(function (s) {
            const isActive = activeCategory === s.id;
            return (
              <ServiceCard
                key={s.id}
                title={s.name}
                description={s.description}
                count={counts[s.id]}
                active={isActive}
                onClick={function () {
                  setActiveCategory(s.id);
                  setSelectedProvider(null);
                }}
              />
            );
          })}
        </section>

        {/* Provider list */}
        <section id="providers" className="providers-grid">
          {filteredProviders.length === 0 ? (
            <p className="muted">No matches found. Try another search or category.</p>
          ) : (
            filteredProviders.map(function (p) {
              return (
                <ProviderCard
                  key={p.id}
                  provider={p}
                  onContact={function (prov) {
                    setSelectedProvider(prov);
                  }}
                />
              );
            })
          )}
        </section>

        {/* Simple contact area (beginner-friendly; no modal) */}
        {selectedProvider && (
          <section className="modal" style={{ marginBottom: 24 }}>
            <ContactForm
              provider={selectedProvider}
              onClose={function () {
                setSelectedProvider(null);
              }}
            />
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default App;