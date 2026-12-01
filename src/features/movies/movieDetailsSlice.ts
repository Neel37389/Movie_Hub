import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type {  MovieDetails } from "../../types/movie";

interface MovieState {
  movie: MovieDetails | null;
  loading: boolean;
  error: string | null;
}

const initialState: MovieState = {
  movie: null,
  loading: false,
  error: null,
};

const movieDetailsSlice = createSlice({
  name: "movieDetails",
  initialState,
  reducers: {
    fetchMovieDetailsRequested(state, action: PayloadAction<number>) {
      void action.payload;
      state.loading = true;
      state.error = null;
      state.movie = null;
    },
    fetchMovieDetailsSuccess(state, action: PayloadAction<MovieDetails>) {
      state.loading = false;
      state.movie = action.payload;
    },
    fetchMovieDetailsFailure(state, action: PayloadAction<string>) {
      state.loading = false;
      state.error = action.payload;
    },
  },
});

export const {
  fetchMovieDetailsSuccess,
  fetchMovieDetailsFailure,
  fetchMovieDetailsRequested,
} = movieDetailsSlice.actions;
export default movieDetailsSlice.reducer;
