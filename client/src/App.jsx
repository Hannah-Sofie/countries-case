import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchCountries = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch("http://localhost:3001/api/countries");

      if (!response.ok) {
        throw new Error("Kunne ikke hente land");
      }

      const data = await response.json();
      setCountries(data.countries);
    } catch (error) {
      setError("Noe gikk galt ved henting av land.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCountries();
  }, []);

  return (
    <main className="app">
      <h1>Land i verden</h1>
      <p>10 tilfeldige land hentet fra API-et</p>

      <button onClick={fetchCountries} disabled={loading}>
        {loading ? "Henter..." : "Hent nye land"}
      </button>

      {error && <p className="error">{error}</p>}

      <section className="countries-grid">
        {countries.map((country) => (
          <article key={country.id} className="country-card">
            <img
              src={country.flag}
              alt={`Flagget til ${country.name}`}
              className="flag"
            />
            <h2>{country.name}</h2>
            <p>
              <strong>Hovedstad:</strong> {country.capital}
            </p>
            <p>
              <strong>Kontinent:</strong> {country.continent}
            </p>
            <p>
              <strong>Befolkning:</strong>{" "}
              {country.population.toLocaleString("no-NO")}
            </p>
          </article>
        ))}
      </section>
    </main>
  );
}

export default App;
