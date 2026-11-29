import { useState } from "react";
import { useAppDispatch } from "../store/hooks";
import { searchMoviesRequested } from "../features/movies/movieSlice";

export default function SearchBar() {
  const [query, setQuery] = useState<string>("");
  const dispatch = useAppDispatch();
  return (
    <div className="mb-6">
      <label
        htmlFor="movie-search"
        className="mb-1 block text-sm text-slate-300"
      >
        Search Movies
      </label>
      <input
        id="movie-search"
        type="text"
        value={query}
        placeholder="Try Ramayana..."
        onChange={(e) => {
          setQuery(e.target.value);
          dispatch(searchMoviesRequested(e.target.value));
        }}
        className="w-full rounded bg-slate-800 px-3 py-2 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-yellow-400"
      />
    </div>
  );
}
