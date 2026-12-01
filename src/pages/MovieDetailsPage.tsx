import { fetchMovieDetailsRequested } from "../features/movies/movieDetailsSlice";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";

const IMG_URL = "https://image.tmdb.org/t/p/w500";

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
      {!loading && !error && movie && (
        <div className="flex flex-col gap-6 md:flex-row">
          {movie.poster_path ? (
            <img
              src={`${IMG_URL}${movie.poster_path}`}
              alt={`${movie.title} poster`}
              className="aspect-[2/3] w-full rounded-lg object-cover md:w-72 md:shrink-0"
              loading="lazy"
            />
          ) : (
            <div className="flex aspect-[2/3] w-full items-center justify-center rounded-lg bg-slate-700 text-sm text-slate-300 md:w-72 md:shrink-0">
              No image
            </div>
          )}
          <div className="flex flex-col gap-3">
            <h2 className="text-3xl font-bold">
              {movie.title}{" "}
              <span className="text-sm text-slate-400">
                {movie.release_date?.slice(0, 4)}
              </span>
            </h2>
            {movie.tagline && (
              <p className="italic text-slate-400">{movie.tagline}</p>
            )}
            <p className="text-yellow-400">
              ⭐ {movie.vote_average.toFixed(1)}
              {movie.runtime && <span> · {movie.runtime} min</span>}
            </p>
            <div className="flex flex-wrap gap-2">
              {movie.genres.map((g) => (
                <span
                  key={g.id}
                  className="rounded-full bg-slate-700 px-3 py-1 text-sm"
                >
                  {g.name}
                </span>
              ))}
            </div>
            <h3 className="mt-2 text-xl font-semibold">Overview</h3>
            <p className="leading-relaxed text-slate-200">
              {movie.overview || "No overview available"}
            </p>
          </div>
        </div>
      )}
    </main>
  );
}
