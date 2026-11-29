import { call, delay, put, takeLatest } from "redux-saga/effects";
import { fetchPopularMovies, searchMovies } from "../../api/tmdb";
import {
  fetchMoviesRequested,
  fetchMoviesSuccess,
  fetchMoviesFailure,
  searchMoviesRequested,
} from "./movieSlice";
import type { Movie } from "../../types/movie";
import type { PayloadAction } from "@reduxjs/toolkit";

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

function* searchMoviesWorker(action: PayloadAction<string>) {
  yield delay(500);
  const text = action.payload.trim();
  try {
    if (text === "") {
      yield call(fetchMoviesWorker);
    } else {
      const movies: Movie[] = yield call(searchMovies, text);
      yield put(fetchMoviesSuccess(movies));
    }
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Something went wrong";
    yield put(fetchMoviesFailure(message));
  }
}

// WATCHER: listens for an action and starts the worker
export function* moviesSaga() {
  yield takeLatest(fetchMoviesRequested.type, fetchMoviesWorker);
  yield takeLatest(searchMoviesRequested.type, searchMoviesWorker);
}
