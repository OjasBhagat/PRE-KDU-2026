import { useState } from "react";

function AddMovie({ onAdd }) {
  const [name, setName] = useState("");
  const [rating, setRating] = useState(3);
  const rate = [1,2,3,4,5];
  const handleAdd = () => {
    if (name.trim() === "") {
      alert("Movie name cannot be empty");
      return;
    }

    onAdd({
      id: Date.now(),
      name,
      rating,
      watched: false,
    });

    setName("");
    setRating(3);
  };

  return (
    <div className="space-y-4 mb-6">
      <div>
        <label className="block text-sm text-slate-600 mb-1">
          Movie Name
        </label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter movie name"
          className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-teal-500"
        />
      </div>

      <div>
        <label className="block text-sm text-slate-600 mb-1">
          Rating
        </label>
        <select
          value={rating}
          onChange={(e) => setRating(Number(e.target.value))}
          className="w-full border rounded-lg px-4 py-2"
        >
          {rate.map((r) => (
            <option key={r} value={r}>
              {r} Stars
            </option>
          ))}
        </select>
      </div>

      <button
        onClick={handleAdd}
        className="w-full bg-teal-600 hover:bg-teal-700 text-white py-3 rounded-lg font-medium transition"
      >
        Add to Watchlist
      </button>
    </div>
  );
}

export default AddMovie;
