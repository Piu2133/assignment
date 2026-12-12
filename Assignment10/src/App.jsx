import { useState } from "react";
import "./App.css";

function App() {
  const [apiKey, setApiKey] = useState("");
  const [search, setSearch] = useState("");
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [favorites, setFavorites] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("favorites")) || [];
    } catch {
      return [];
    }
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showFavorites, setShowFavorites] = useState(false);

  const searchMovies = async (currentPage = 1) => {
    if (!apiKey.trim()) {
      setError("Please enter your OMDb API key.");
      return;
    }

    if (!search.trim()) {
      setError("Please enter a movie name.");
      return;
    }

    setLoading(true);
    setError("");
    setSelectedMovie(null);
    setShowFavorites(false);

    try {
      const response = await fetch(
        `https://www.omdbapi.com/?apikey=${encodeURIComponent(apiKey.trim())}&s=${encodeURIComponent(search.trim())}&page=${currentPage}`
      );

      const data = await response.json();

      if (data.Response === "True") {
        setMovies(data.Search || []);
        setTotalResults(Number(data.totalResults) || 0);
        setPage(currentPage);
      } else {
        setMovies([]);
        setTotalResults(0);
        setError(data.Error || "No movies found.");
      }
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const getMovieDetails = async (id) => {
    if (!apiKey.trim()) return;

    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        `https://www.omdbapi.com/?apikey=${encodeURIComponent(apiKey.trim())}&i=${encodeURIComponent(id)}&plot=full`
      );

      const data = await response.json();

      if (data.Response === "True") {
        setSelectedMovie(data);
      } else {
        setError(data.Error || "Movie details not found.");
      }
    } catch {
      setError("Unable to load movie details.");
    } finally {
      setLoading(false);
    }
  };

  const toggleFavorite = (movie) => {
    const exists = favorites.some(
      (item) => item.imdbID === movie.imdbID
    );

    const updated = exists
      ? favorites.filter((item) => item.imdbID !== movie.imdbID)
      : [...favorites, movie];

    setFavorites(updated);
    localStorage.setItem("favorites", JSON.stringify(updated));
  };

  const isFavorite = (id) =>
    favorites.some((movie) => movie.imdbID === id);

  const displayedMovies = showFavorites ? favorites : movies;

  const totalPages = Math.ceil(totalResults / 10);

  return (
    <div className="app">
      <header className="header">
        <h1>🎬 Movie Search</h1>
        <p>Search your favourite movies</p>
      </header>

      <main className="container">
        <div className="api-box">
          <input
            type="password"
            placeholder="Enter your OMDb API Key"
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
          />
          <p>Get your free API key from www.omdbapi.com</p>
        </div>

        <form
          className="search-box"
          onSubmit={(e) => {
            e.preventDefault();
            searchMovies(1);
          }}
        >
          <input
            type="text"
            placeholder="Search movie name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button type="submit">Search</button>
        </form>

        <div className="tabs">
          <button
            onClick={() => {
              setShowFavorites(false);
              setSelectedMovie(null);
            }}
            className={!showFavorites ? "active" : ""}
          >
            All Movies
          </button>

          <button
            onClick={() => {
              setShowFavorites(true);
              setSelectedMovie(null);
            }}
            className={showFavorites ? "active" : ""}
          >
            ❤️ Favorites ({favorites.length})
          </button>
        </div>

        {error && <p className="error">{error}</p>}

        {loading && <h3 className="loading">Loading...</h3>}

        {selectedMovie && (
          <div className="details">
            <button
              className="back-btn"
              onClick={() => setSelectedMovie(null)}
            >
              ← Back to Movies
            </button>

            <div className="details-content">
              <img
                src={
                  selectedMovie.Poster !== "N/A"
                    ? selectedMovie.Poster
                    : "https://placehold.co/300x450?text=No+Poster"
                }
                alt={selectedMovie.Title}
              />

              <div>
                <h2>{selectedMovie.Title}</h2>
                <p><b>Year:</b> {selectedMovie.Year}</p>
                <p><b>Genre:</b> {selectedMovie.Genre}</p>
                <p><b>Director:</b> {selectedMovie.Director}</p>
                <p><b>Actors:</b> {selectedMovie.Actors}</p>
                <p><b>IMDb Rating:</b> ⭐ {selectedMovie.imdbRating}</p>
                <p><b>Runtime:</b> {selectedMovie.Runtime}</p>
                <p><b>Plot:</b> {selectedMovie.Plot}</p>

                <button
                  onClick={() => toggleFavorite(selectedMovie)}
                >
                  {isFavorite(selectedMovie.imdbID)
                    ? "❤️ Remove Favorite"
                    : "🤍 Add Favorite"}
                </button>
              </div>
            </div>
          </div>
        )}

        {!selectedMovie && (
          <>
            {displayedMovies.length > 0 ? (
              <div className="movie-grid">
                {displayedMovies.map((movie) => (
                  <div className="movie-card" key={movie.imdbID}>
                    <img
                      src={
                        movie.Poster !== "N/A"
                          ? movie.Poster
                          : "https://placehold.co/300x450?text=No+Poster"
                      }
                      alt={movie.Title}
                    />

                    <div className="movie-info">
                      <h3>{movie.Title}</h3>
                      <p>{movie.Year}</p>

                      <button
                        onClick={() => getMovieDetails(movie.imdbID)}
                      >
                        View Details
                      </button>

                      <button
                        className="favorite-btn"
                        onClick={() => toggleFavorite(movie)}
                      >
                        {isFavorite(movie.imdbID)
                          ? "❤️"
                          : "🤍"} Favorite
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              !loading && (
                <p className="empty">
                  {showFavorites
                    ? "No favorite movies added yet."
                    : "Search for a movie to get started!"}
                </p>
              )
            )}

            {!showFavorites && totalPages > 1 && (
              <div className="pagination">
                <button
                  disabled={page === 1 || loading}
                  onClick={() => searchMovies(page - 1)}
                >
                  Previous
                </button>

                <span>
                  Page {page} of {totalPages}
                </span>

                <button
                  disabled={page >= totalPages || loading}
                  onClick={() => searchMovies(page + 1)}
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}
      </main>

      <footer>
        <p>Movie Search Application | React + OMDb API</p>
      </footer>
    </div>
  );
}

export default App;