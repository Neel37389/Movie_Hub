import { configureStore } from "@reduxjs/toolkit";
import createSagaMiddleware from "redux-saga";
import favoritesReducer from "../features/favorites/favoritesSlice";
import moviesReducer from "../features/movies/movieSlice";
import movieDetailsReducer from "../features/movies/movieDetailsSlice";
import rootSaga from "./rootSaga";

const sagaMiddleware = createSagaMiddleware();

export const store = configureStore({
  reducer: {
    favorites: favoritesReducer,
    movies: moviesReducer,
    movieDetails: movieDetailsReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(sagaMiddleware),
});

sagaMiddleware.run(rootSaga);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
