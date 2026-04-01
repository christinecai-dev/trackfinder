import { useEffect, useState } from "react";

function TrackCard({ title, artist, album, image, genre }) {
  return (
    <article
      style={{
        width: "100%",
        maxWidth: "200px",
        border: "1px solid rgba(148, 163, 184, 0.22)",
        borderRadius: "18px",
        overflow: "hidden",
        background: "rgba(255, 255, 255, 0.88)",
        boxShadow: "0 18px 42px rgba(15, 23, 42, 0.08)",
        backdropFilter: "blur(10px)",
      }}
    >
      <img
        src={image}
        alt={`${title} cover art`}
        style={{ width: "100%", aspectRatio: "1 / 1", objectFit: "cover" }}
      />
      <div style={{ padding: "14px" }}>
        <p
          style={{
            fontWeight: 700,
            fontSize: "0.98rem",
            color: "#0f172a",
            margin: "0 0 6px",
          }}
        >
          {title}
        </p>
        <p style={{ fontSize: "0.9rem", color: "#334155", margin: "0 0 4px" }}>
          {artist}
        </p>
        <p style={{ fontSize: "0.8rem", color: "#64748b", margin: "0 0 4px" }}>
          {album}
        </p>
        <p style={{ fontSize: "0.78rem", color: "#0284c7", margin: 0 }}>{genre}</p>
      </div>
    </article>
  );
}

export default function ItunesSearch() {
  const [searchTerm, setSearchTerm] = useState("");
  const [query, setQuery] = useState("");
  const [tracks, setTracks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!query.trim()) {
      return;
    }

    async function fetchTracks() {
      try {
        setLoading(true);
        setError("");

        const url = `https://itunes.apple.com/search?term=${encodeURIComponent(query)}&media=music&limit=12`;
        const response = await fetch(url);

        if (!response.ok) {
          throw new Error("Unable to fetch tracks right now.");
        }

        const data = await response.json();
        setTracks(data.results);
      } catch (err) {
        setTracks([]);
        setError(err.message || "Something went wrong.");
      } finally {
        setLoading(false);
      }
    }

    fetchTracks();
  }, [query]);

  function handleSearch(event) {
    event.preventDefault();

    const trimmedSearch = searchTerm.trim();

    if (!trimmedSearch) {
      setTracks([]);
      setError("Enter an artist, album, or song title.");
      return;
    }

    setQuery(trimmedSearch);
  }

  const hasResults = tracks.length > 0;

  return (
    <section
      style={{
        maxWidth: "1040px",
        margin: "0 auto",
        padding: "32px",
        borderRadius: "28px",
        background: "rgba(255, 255, 255, 0.78)",
        border: "1px solid rgba(148, 163, 184, 0.22)",
        boxShadow: "0 24px 80px rgba(15, 23, 42, 0.08)",
        backdropFilter: "blur(14px)",
      }}
    >
      <div style={{ marginBottom: "24px" }}>
        <p
          style={{
            display: "inline-block",
            margin: "0 0 12px",
            padding: "6px 10px",
            borderRadius: "999px",
            background: "#dbeafe",
            color: "#1d4ed8",
            fontSize: "0.78rem",
            fontWeight: 700,
            letterSpacing: "0.04em",
            textTransform: "uppercase",
          }}
        >
          TrackFinder
        </p>
        <h1
          style={{
            margin: "0 0 10px",
            fontSize: "clamp(2.2rem, 5vw, 3.8rem)",
            lineHeight: 1,
            color: "#0f172a",
          }}
        >
          Search music fast.
        </h1>
        <p style={{ margin: 0, maxWidth: "620px", color: "#475569", fontSize: "1rem" }}>
          Discover songs, artists, and albums through the iTunes Search API with a
          lightweight React interface built around effects and asynchronous data
          fetching.
        </p>
      </div>

      <form
        onSubmit={handleSearch}
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "12px",
          marginBottom: "20px",
        }}
      >
        <input
          type="text"
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
          placeholder="Try 'SZA', 'Coldplay', or 'Blinding Lights'"
          style={{
            flex: "1 1 320px",
            padding: "14px 16px",
            borderRadius: "14px",
            border: "1px solid #cbd5e1",
            background: "#ffffff",
            color: "#0f172a",
          }}
        />
        <button
          type="submit"
          disabled={loading}
          style={{
            padding: "14px 20px",
            borderRadius: "14px",
            border: "none",
            background: loading ? "#94a3b8" : "#0f172a",
            color: "#ffffff",
            fontWeight: 700,
            cursor: loading ? "not-allowed" : "pointer",
          }}
        >
          {loading ? "Searching..." : "Search"}
        </button>
      </form>

      {loading && <p style={{ margin: "0 0 18px", color: "#334155" }}>Loading tracks...</p>}
      {error && <p style={{ margin: "0 0 18px", color: "#b91c1c" }}>{error}</p>}
      {!loading && !error && hasResults && (
        <p style={{ margin: "0 0 18px", color: "#475569" }}>
          {tracks.length} result{tracks.length === 1 ? "" : "s"} for "{query}"
        </p>
      )}
      {!loading && !error && query && !hasResults && (
        <p style={{ margin: "0 0 18px", color: "#475569" }}>
          No matches found for "{query}".
        </p>
      )}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
          gap: "18px",
          justifyItems: "center",
        }}
      >
        {tracks.map((track) => (
          <TrackCard
            key={track.trackId}
            title={track.trackName}
            artist={track.artistName}
            album={track.collectionName}
            image={track.artworkUrl100}
            genre={track.primaryGenreName}
          />
        ))}
      </div>
    </section>
  );
}
