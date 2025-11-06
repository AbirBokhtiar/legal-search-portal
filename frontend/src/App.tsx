import React, { useState } from 'react';
import './App.css';

interface Document {
  id: string;
  title: string;
  summary: string;
  source: string;
}

function App() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Document[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      const response = await fetch('http://localhost:8000/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query })
      });

      if (!response.ok) {
        throw new Error(`Error: ${response.statusText}`);
      }

      const data = await response.json();
      setResults(data);
    } catch (err:unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("An unknown error occurred");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1 className="brand">Acme Legal Search</h1>
        <p className="tagline">Find legal documents, summaries and sources right away.</p>
      </header>

      <main>
        <form onSubmit={handleSearch} className="search-bar" role="search" aria-label="Search documents">
          <input
            className="search-input"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by document name, clause, or topic..."
            aria-label="Search query"
          />
          <button className="search-button" type="submit" disabled={isLoading}>
            {isLoading ? <span className="spinner" aria-hidden /> : 'Search'}
          </button>
        </form>

        {error && <div className="alert error">{error}</div>}
        {!isLoading && !error && results.length === 0 && query && (
          <div className="no-results">No documents found. Try broader terms.</div>
        )}

        <section className="results">
          {results.map(doc => (
            <article key={doc.id} className="document-card" aria-labelledby={`title-${doc.id}`}>
              <div className="card-header">
                <h3 id={`title-${doc.id}`}>{doc.title}</h3>
                <span className="source-badge">{doc.source}</span>
              </div>
              <p className="summary">{doc.summary}</p>
              <div className="card-footer">
                <button className="link-button" aria-label={`Open ${doc.title}`}><a href="https://www.law.cornell.edu/supct/cert/08-1423">Open</a></button>
              </div>
            </article>
          ))}
        </section>
      </main>

      <footer className="app-footer">
        <small>© AcmeAI2025 — Legal Search Portal</small>
      </footer>
    </div>
  );
}

export default App;