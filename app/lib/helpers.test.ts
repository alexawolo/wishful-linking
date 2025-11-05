import type { Product } from "@/app/types/products";
import { addItem, loadWishlist, removeItem, saveWishlist } from "./helpers";

const diamondRing: Product = {
  id: 1,
  name: "Diamond Ring",
  price: 100,
  category: "Rings",
} as Product;

const rubyEarrings: Product = {
  id: 2,
  name: "Ruby Earrings",
  price: 200,
  category: "Earrings",
} as Product;

describe("Wishlist Helpers", () => {
  let mockStore: Record<string, string>;

  // mocking localStorage so it behaves predictably during tests
  beforeEach(() => {
    mockStore = {};
    global.Storage.prototype.getItem = jest.fn(
      (key: string) => mockStore[key] || null
    );
    global.Storage.prototype.setItem = jest.fn((key: string, value: string) => {
      mockStore[key] = value;
    });
    global.Storage.prototype.clear = jest.fn(() => {
      Object.keys(mockStore).forEach((key) => delete mockStore[key]);
    });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe("loadWishlist", () => {
    it("returns the wishlist when valid data exists in localStorage", () => {
      mockStore["wishlist"] = JSON.stringify([diamondRing]);
      const result = loadWishlist();
      expect(result).toEqual([diamondRing]);
    });

    it("returns an empty array if localStorage contains invalid JSON", () => {
      mockStore["wishlist"] = "{invalid-json}";
      const consoleSpy = jest
        .spyOn(console, "error")
        .mockImplementation(() => {});

      const result = loadWishlist();

      expect(result).toEqual([]);
      expect(consoleSpy).toHaveBeenCalled();
      consoleSpy.mockRestore();
    });

    it("returns an empty array if running on the server (window undefined)", () => {
      const originalWindow = global.window;
      // @ts-expect-error – simulate SSR environment
      delete global.window;
      const result = loadWishlist();
      expect(result).toEqual([]);
      global.window = originalWindow;
    });

    it("returns an empty array if the stored value is not an array", () => {
      mockStore["wishlist"] = JSON.stringify({ id: 1 });
      const result = loadWishlist();
      expect(result).toEqual([]);
    });
  });

  describe("saveWishlist", () => {
    it("saves the wishlist when data has changed", () => {
      const wishlist = [diamondRing];
      mockStore["wishlist"] = JSON.stringify([]);
      const setItemSpy = jest.spyOn(Storage.prototype, "setItem");

      saveWishlist(wishlist);

      expect(setItemSpy).toHaveBeenCalledWith(
        "wishlist",
        JSON.stringify(wishlist)
      );
    });

    it("does nothing if the wishlist data hasn't changed", () => {
      const wishlist = [diamondRing];
      const savedData = JSON.stringify(wishlist);
      mockStore["wishlist"] = savedData;
      const setItemSpy = jest.spyOn(Storage.prototype, "setItem");

      saveWishlist(wishlist);
      expect(setItemSpy).not.toHaveBeenCalled();
    });

    it("logs an error if saving fails (e.g. circular reference)", () => {
      const circular: Record<string, unknown> = {};
      circular.self = circular; // triggers stringify error - our helper should not crash the app, but instead log an error
      const consoleSpy = jest
        .spyOn(console, "error")
        .mockImplementation(() => {});

      saveWishlist([circular as unknown as Product]);
      expect(consoleSpy).toHaveBeenCalled();

      consoleSpy.mockRestore();
    });
  });

  describe("addItem", () => {
    it("adds a new product if it’s not already in the wishlist", () => {
      const result = addItem([diamondRing], rubyEarrings);
      expect(result).toHaveLength(2);
      expect(result[1]).toEqual(rubyEarrings);
    });

    it("ignores the product if it’s already in the wishlist", () => {
      const result = addItem([diamondRing], diamondRing);
      expect(result).toHaveLength(1);
      expect(result[0]).toEqual(diamondRing);
    });
  });

  describe("removeItem", () => {
    it("removes the correct product by its ID", () => {
      const result = removeItem([diamondRing, rubyEarrings], 1);
      expect(result).toHaveLength(1);
      expect(result[0]).toEqual(rubyEarrings);
    });

    it("does nothing if the given ID doesn’t match any product", () => {
      const result = removeItem([diamondRing], 999);
      expect(result).toHaveLength(1);
      expect(result[0]).toEqual(diamondRing);
    });
  });
});
