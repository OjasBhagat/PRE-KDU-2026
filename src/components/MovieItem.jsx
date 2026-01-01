function MovieItem({ movie, onDelete, onToggle }) {
  return (
    <li className="flex justify-between items-center border rounded-xl px-5 py-4">
      <div>
        <p
          className={`font-medium ${
            movie.watched
              ? "line-through text-slate-400"
              : "text-slate-800"
          }`}
        >
          {movie.name}
        </p>
        <p className="text-sm text-amber-500">
          {"★".repeat(movie.rating)}
          {"☆".repeat(5 - movie.rating)}
        </p>
      </div>

      <div className="flex gap-2">
        <button
          onClick={() => onToggle(movie.id)}
          className="text-xs px-3 py-1 rounded-lg border hover:bg-slate-100"
        >
          {movie.watched ? "Unwatch" : "Watched"}
        </button>

        <button
          onClick={() => onDelete(movie.id)}
          className="bg-red-400 text-white px-3 py-1 rounded-lg hover:bg-red-600"
        >
          Delete
        </button>
      </div>
    </li>
  );
}

export default MovieItem;
