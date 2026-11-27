import { describe, it, expect } from "vitest";
import reducer, { toggleFavorite } from "./favoritesSlice";
import type { Movie } from "../../types/movie";

const movie: Movie = {
  id: 1,
  title: "Test Movie",
  poster_path: null,
  release_date: "2024-01-01",
  vote_average: 8,
  overview: "A test movie.",
};

describe("favoritesSlice", () => {
  it("starts with an empty list", () => {
    const state = reducer(undefined, { type: "unknown" });
    expect(state.items).toEqual([]);
  });

  it("adds a movie when toggled and it isn't a favorite", () => {
    const state = reducer({ items: [] }, toggleFavorite(movie));
    expect(state.items).toHaveLength(1);
    expect(state.items[0].id).toBe(1);
  });
  it("removes a movie when toggled and it is already a favorite", () => {
    const state = reducer({ items: [movie] }, toggleFavorite(movie));
    // 3. expect the list to be empty
    expect(state.items).toHaveLength(0);
  });
});
