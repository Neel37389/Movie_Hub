import { fetchMovieDetailsRequested } from "../features/movies/movieDetailsSlice";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";

export default function MovieDetailsPage() {
  const dispatch = useAppDispatch();
  const { movie, loading, error } = useAppSelector(
    (state) => state.movieDetails,
  );
  const { id } = useParams();
  useEffect(() => {
    if (!id) return;
    dispatch(fetchMovieDetailsRequested(Number(id)));
  }, [dispatch, id]);

  return (
    <main className="mx-auto max-w-6xl px-6 py-6">
      <Link
        to="/"
        className="mb-4 inline-block text-yellow-400 hover:underline"
      >
        ← Back to movies
      </Link>
      {loading && <p className="text-slate-400">Loading Movie...</p>}
      {error && (
        <p role="alert" className="text-red-400">
          {error}
        </p>
      )}
      {!loading && !error && !movie && (
        <p className="text-slate-400">Movie not found</p>
      )}
      {!loading && !error && movie && <h2>{movie.title}</h2>}
    </main>
  );
}
