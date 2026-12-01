import type { Movie } from "../types/movie";
import { Link } from "react-router-dom";

const IMG_URL = "https://image.tmdb.org/t/p/w300";

interface Props {
  movie: Movie;
  isFavorite: boolean;
  onToggle: (movie: Movie) => void;
}

export default function MovieCard({ movie, isFavorite, onToggle }: Props) {
  const year = movie.release_date?.slice(0, 4);

  return (
    <article className="flex flex-col overflow-hidden rounded-lg bg-slate-800 shadow">
      <Link to={`/movie/${movie.id}`}>
        {movie.poster_path ? (
          <img
            src={`${IMG_URL}${movie.poster_path}`}
            alt={`${movie.title} poster`}
            className="aspect-[2/3] w-full object-cover"
            loading="lazy"
          />
        ) : (
          <div className="flex aspect-[2/3] w-full items-center justify-center bg-slate-700 text-sm text-slate-300">
            No image
          </div>
        )}
      </Link>
      <div className="flex flex-1 flex-col gap-2 p-3">
        <Link to={`/movie/${movie.id}`}>
          <h2 className="line-clamp-2 text-sm font-semibold text-white">
            {movie.title}
          </h2>
        </Link>
        <p className="text-xs text-slate-400">
          {" "}
          {year} - ⭐ {movie.vote_average.toFixed(1)}
        </p>
        <button
          type="button"
          onClick={() => onToggle(movie)}
          aria-pressed={isFavorite}
          className={`mt-auto rounded px-3 py-1.5 text-sm font-medium transition ${
            isFavorite
              ? "bg-yellow-400 text-slate-900"
              : "bg-slate-700 text-white hover:bg-slate-600"
          }`}
        >
          {isFavorite ? "★ Favorited" : "☆ Favorite"}
        </button>
      </div>
    </article>
  );
}
