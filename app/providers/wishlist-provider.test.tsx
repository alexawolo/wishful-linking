import React from "react";
import { renderHook, act } from "@testing-library/react";
import toast from "react-hot-toast";
import * as helpers from "../lib/helpers";
import { useWishlist, WishlistProvider } from "./wishlist-provider";
import { Product } from "../types/products";

jest.mock("react-hot-toast", () => ({
  __esModule: true,
  default: jest.fn(),
}));

jest.mock("../lib/helpers", () => ({
  loadWishlist: jest.fn(() => []),
  saveWishlist: jest.fn(),
  addItem: jest.fn((prev, item) => [...prev, item]),
  removeItem: jest.fn((prev, id) => prev.filter((p: Product) => p.id !== id)),
}));

const mockProduct = { id: 1, name: "Diamond Ring" } as Product;

describe("WishlistProvider", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("renders without crashing and provides context", () => {
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <WishlistProvider>{children}</WishlistProvider>
    );

    const { result } = renderHook(() => useWishlist(), { wrapper });
    expect(result.current.wishlist).toEqual([]);
  });

  it("adds a product to the wishlist", () => {
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <WishlistProvider>{children}</WishlistProvider>
    );

    const { result } = renderHook(() => useWishlist(), { wrapper });

    act(() => {
      result.current.addToWishlist(mockProduct);
    });

    expect(helpers.addItem).toHaveBeenCalledWith([], mockProduct);
    expect(toast).toHaveBeenCalled();
  });

  it("removes a product from the wishlist", () => {
    (helpers.addItem as jest.Mock).mockReturnValue([mockProduct]);
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <WishlistProvider>{children}</WishlistProvider>
    );

    const { result } = renderHook(() => useWishlist(), { wrapper });

    act(() => {
      result.current.addToWishlist(mockProduct);
      result.current.removeFromWishlist(mockProduct.id);
    });

    expect(helpers.removeItem).toHaveBeenCalledWith(
      [mockProduct],
      mockProduct.id
    );
    expect(toast).toHaveBeenCalledWith(
      "Product removed from wishlist!",
      expect.any(Object)
    );
  });

  it("clears the wishlist", () => {
    (helpers.addItem as jest.Mock).mockReturnValue([mockProduct]);
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <WishlistProvider>{children}</WishlistProvider>
    );

    const { result } = renderHook(() => useWishlist(), { wrapper });

    act(() => {
      result.current.addToWishlist(mockProduct);
      result.current.clearWishlist();
    });

    expect(result.current.wishlist).toEqual([]);
    expect(toast).toHaveBeenCalledWith("Wishlist cleared!", expect.any(Object));
  });
});
