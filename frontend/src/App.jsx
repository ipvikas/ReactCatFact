import { useEffect, useState } from "react";

export default function App() {
  const [fact, setFact] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function loadFact() {
    setLoading(true);
    setError("");

    try {
      const response = await fetch("https://catfact.ninja/fact");
      if (!response.ok) {
        throw new Error(`The Cat Fact API returned HTTP ${response.status}.`);
      }

      const data = await response.json();
      if (typeof data.fact !== "string" || !data.fact) {
        throw new Error("The Cat Fact API returned an invalid response.");
      }

      setFact(data.fact);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Could not load a cat fact.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void loadFact();
  }, []);

  return (
    <main className="page">
      <section className="cat-fact-card" aria-labelledby="page-title">
        <h1 id="page-title">Cat fact</h1>
        <p className="cat-fact" aria-live="polite">
          {loading && !fact ? "Loading a cat fact…" : fact || "No fact loaded yet."}
        </p>
        {error && <p className="error-message" role="alert">{error}</p>}
        <button className="fact-button" onClick={loadFact} disabled={loading}>
          {loading ? "Loading…" : "Get another cat fact"}
        </button>
      </section>
    </main>
  );
}
