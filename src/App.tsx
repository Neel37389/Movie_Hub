import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "./store/hooks";
import { fetchMoviesRequested } from "./features/movies/movieSlice";
import { toggleFavorite } from "./features/favorites/favoritesSlice";
import MovieCard from "./components/MovieCard";
import SearchBar from "./components/SearchBar";
import { Route, Routes } from "react-router-dom";
import MovieDetailsPage from "./pages/MovieDetailsPage";

function HomePage() {
  const dispatch = useAppDispatch();
  const { items, loading, error, query } = useAppSelector(
    (state) => state.movies,
  );
  const favorites = useAppSelector((state) => state.favorites.items);
  const favoriteIds = new Set(favorites.map((m) => m.id));

  useEffect(() => {
    dispatch(fetchMoviesRequested());
  }, [dispatch]);
  return (
    <main className="mx-auto max-w-6xl px-6 py-6">
      <SearchBar />
      {loading && <p className="text-slate-400">Loading Movies...</p>}
      {error && (
        <p role="alert" className="text-red-400">
          {error}
        </p>
      )}
      {!loading && !error && items.length === 0 && (
        <p className="text-slate-400">No movies found for {query}</p>
      )}
      {!loading && !error && (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {items.map((movie) => (
            <MovieCard
              key={movie.id}
              movie={movie}
              isFavorite={favoriteIds.has(movie.id)}
              onToggle={(m) => dispatch(toggleFavorite(m))}
            />
          ))}
        </div>
      )}
    </main>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-slate-900 text-white">
      <header className="border-b border-slate-800 px-6 py-4">
        <h1 className="text-2xl font-bold">Movie Hub</h1>
      </header>

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/movie/:id" element={<MovieDetailsPage />} />
      </Routes>
    </div>
  );
}
