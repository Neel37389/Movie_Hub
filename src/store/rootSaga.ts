import { all } from "redux-saga/effects";
import { moviesSaga } from "../features/movies/moviesSaga";
import { movieDetailsSaga } from "../features/movies/movieDetailsSaga";

export default function* rootSaga() {
  yield all([moviesSaga(), movieDetailsSaga()]);
}
