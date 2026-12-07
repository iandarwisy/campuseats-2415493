import { describe, it, expect } from "vitest";
import { toggleFavouriteId } from "../features.js";

describe("toggleFavouriteId", () => {
  it("adds an item id when not yet in favourites", () => {
    const original = ["item-1"];
    const result = toggleFavouriteId(original, "item-2");
    expect(result).toEqual(["item-1", "item-2"]);
    expect(original).toEqual(["item-1"]); // does not mutate original array
  });

  it("removes an item id when already in favourites", () => {
    const result = toggleFavouriteId(["item-1", "item-2"], "item-1");
    expect(result).toEqual(["item-2"]);
  });

  it("returns to the original list when toggled twice", () => {
    const start = ["item-1"];
    const afterAdd = toggleFavouriteId(start, "item-2");
    const afterRemove = toggleFavouriteId(afterAdd, "item-2");
    expect(afterRemove).toEqual(start);
  });

  it("ignores an empty item id", () => {
    expect(toggleFavouriteId(["item-1"], "")).toEqual(["item-1"]);
  });
});
