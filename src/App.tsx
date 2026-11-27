import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "./store/hooks";
import { fetchMoviesRequested } from "./features/movies/movieSlice";
import { toggleFavorite } from "./features/favorites/favoritesSlice";
import MovieCard from "./components/MovieCard";

export default function App() {
  const dispatch = useAppDispatch();
  const { items, loading, error } = useAppSelector((state) => state.movies);
  const favorites = useAppSelector((state) => state.favorites.items);
  const favoriteIds = new Set(favorites.map((m) => m.id));

  useEffect(() => {
    dispatch(fetchMoviesRequested());
  }, [dispatch]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      <header className="border-b border-slate-800 px-6 py-4">
        <h1 className="text-2xl font-bold">Movie Hub</h1>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-6">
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
      </main>
    </div>
  );
}
