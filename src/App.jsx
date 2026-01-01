import { useState } from "react";
import AddMovie from "./components/AddMovie";
import MovieList from "./components/ListMovie";
import SearchBar from "./components/SearchBar";

function App() {
  const [movies, setMovies] = useState([]);
  const [search, setSearch] = useState("");

  const addMovie = (movie) => {
    setMovies([...movies, movie]);
  };

  const deleteMovie = (id) => {
    setMovies(movies.filter((m) => m.id !== id));
  };

  const toggleWatched = (id) => {
    setMovies(
      movies.map((m) =>
        m.id === id ? { ...m, watched: !m.watched } : m
      )
    );
  };

  const clearAll = () => setMovies([]);

  const filteredMovies = movies.filter((m) =>
    m.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 px-6">
      <div className="w-full max-w-3xl bg-white rounded-2xl shadow-md p-10">
        <h1 className="text-3xl font-semibold text-slate-800 text-center">
          Movie Watchlist
        </h1>
        <p className="text-center text-slate-500 text-sm mt-1 mb-8">
          track movies you want to watch !!
        </p>

        <AddMovie onAdd={addMovie} />
        <SearchBar search={search} setSearch={setSearch} />

        <div className="flex justify-between items-center text-sm text-slate-600 mt-6">
          <span>
            Movies in Watchlist:{" "}
            <span className="font-semibold text-slate-800">
              {movies.length}
            </span>
          </span>

          {movies.length > 0 && (
            <button
              onClick={clearAll}
              className="text-rose-500 hover:underline"
            >
              Clear All
            </button>
          )}
        </div>

        <MovieList
          movies={filteredMovies}
          totalMovies={movies.length}
          onDelete={deleteMovie}
          onToggle={toggleWatched}
        />
      </div>
    </div>
  );
}

export default App;
