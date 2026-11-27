import { configureStore } from "@reduxjs/toolkit";
import createSagaMiddleware from "redux-saga";
import favoritesReducer from "../features/favorites/favoritesSlice";
import moviesReducer from "../features/movies/movieSlice";
import { moviesSaga } from "../features/movies/moviesSaga";

const sagaMiddleware = createSagaMiddleware();

export const store = configureStore({
  reducer: {
    favorites: favoritesReducer,
    movies: moviesReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(sagaMiddleware),
});

sagaMiddleware.run(moviesSaga);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
