import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { Movie } from "../../types/movie";

interface MovieState {
  items: Movie[];
  loading: boolean;
  error: string | null;
}

const initialState: MovieState = {
  items: [],
  loading: false,
  error: null,
};

const moviesSlice = createSlice({
  name: "movies",
  initialState,
  reducers: {
    fetchMoviesRequested(state) {
      state.loading = true;
      state.error = null;
    },
    fetchMoviesSuccess(state, action: PayloadAction<Movie[]>) {
      state.loading = false;
      state.items = action.payload;
    },
    fetchMoviesFailure(state, action: PayloadAction<string>) {
      state.loading = false;
      state.error = action.payload;
    },
  },
});

export const { fetchMoviesRequested, fetchMoviesSuccess, fetchMoviesFailure } =
  moviesSlice.actions;
export default moviesSlice.reducer;
