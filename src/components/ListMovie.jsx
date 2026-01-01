import MovieItem from "./MovieItem";

function MovieList({ movies, totalMovies, onDelete, onToggle }) {
  if (totalMovies === 0) {
    return (
      <p className="text-center text-slate-500 mt-6">
        Your watchlist is empty.
      </p>
    );
  }

  if (movies.length === 0) {
    return (
      <p className="text-center text-slate-500 mt-6">
        No movies found.
      </p>
    );
  }

  return (
    <ul className="mt-6 space-y-3">
      {movies.map((movie) => (
        <MovieItem
          key={movie.id}
          movie={movie}
          onDelete={onDelete}
          onToggle={onToggle}
        />
      ))}
    </ul>
  );
}

export default MovieList;
