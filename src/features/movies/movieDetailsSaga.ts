import { call, put, takeLatest } from "redux-saga/effects";
import { fetchMovieDetails } from "../../api/tmdb";
import {
  fetchMovieDetailsRequested,
  fetchMovieDetailsFailure,
  fetchMovieDetailsSuccess,
} from "./movieDetailsSlice";
import type { MovieDetails } from "../../types/movie";
import type { PayloadAction } from "@reduxjs/toolkit";

function* fetchMovieDetailsWorker(action: PayloadAction<number>) {
  try {
    const movie: MovieDetails = yield call(fetchMovieDetails, action.payload);
    yield put(fetchMovieDetailsSuccess(movie));
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Something went wrong";
    yield put(fetchMovieDetailsFailure(message));
  }
}

export function* movieDetailsSaga() {
  yield takeLatest(fetchMovieDetailsRequested.type, fetchMovieDetailsWorker);
}
