import { call, put, takeLatest } from "redux-saga/effects";
import { fetchPopularMovies } from "../../api/tmdb";
import {
  fetchMoviesRequested,
  fetchMoviesSuccess,
  fetchMoviesFailure,
} from "./movieSlice";
import type { Movie } from "../../types/movie";

// WORKER: does the actual work
function* fetchMoviesWorker() {
  try {
    const movies: Movie[] = yield call(fetchPopularMovies);
    yield put(fetchMoviesSuccess(movies));
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Something went wrong";
    yield put(fetchMoviesFailure(message));
  }
}

// WATCHER: listens for an action and starts the worker
export function* moviesSaga() {
  yield takeLatest(fetchMoviesRequested.type, fetchMoviesWorker);
}
