import { renderHook, waitFor } from "@testing-library/react";
import { supabase } from "@/app/lib/supabase-client";
import { useGetProducts } from "./use-get-products";

jest.mock("@/app/lib/supabase-client", () => ({
  supabase: {
    from: jest.fn(),
  },
}));

describe("useGetProducts", () => {
  const mockSelect = jest.fn();
  const mockAlert = jest.fn();

  beforeAll(() => {
    window.alert = mockAlert;
  });

  beforeEach(() => {
    jest.clearAllMocks();
    (supabase.from as jest.Mock).mockReturnValue({
      select: mockSelect,
    });
  });

  it("should initialize with empty products and loading true", () => {
    const { result } = renderHook(() => useGetProducts());
    expect(result.current.products).toEqual([]);
    expect(result.current.loading).toBe(true);
  });

  it("should fetch products successfully", async () => {
    const mockProducts = [
      { id: 1, name: "Diamond Ring", category: "Rings" },
      { id: 2, name: "Gold Bracelet", category: "Bracelets" },
    ];

    mockSelect.mockResolvedValueOnce({ data: mockProducts, error: null });

    const { result } = renderHook(() => useGetProducts());

    await waitFor(() => expect(result.current.loading).toBe(false));

    expect(supabase.from).toHaveBeenCalledWith("products");
    expect(mockSelect).toHaveBeenCalledWith("*");
    expect(result.current.products).toEqual(mockProducts);
  });

  it("should handle Supabase error gracefully", async () => {
    const mockError = new Error("Supabase fetch failed");
    console.error = jest.fn();

    mockSelect.mockResolvedValueOnce({ data: null, error: mockError });

    const { result } = renderHook(() => useGetProducts());

    await waitFor(() => expect(result.current.loading).toBe(false));

    expect(console.error).toHaveBeenCalledWith(mockError);
    expect(mockAlert).toHaveBeenCalledWith("Failed to fetch products");
    expect(result.current.products).toEqual([]);
  });

  it("should filter products by category correctly", async () => {
    const mockProducts = [
      { id: 1, name: "Ruby Necklace", category: "Necklaces" },
      { id: 2, name: "Diamond Ring", category: "Rings" },
    ];

    mockSelect.mockResolvedValueOnce({ data: mockProducts, error: null });

    const { result } = renderHook(() => useGetProducts());

    await waitFor(() => expect(result.current.loading).toBe(false));

    const filtered = result.current.getFilteredProducts("Rings");
    expect(filtered).toEqual([
      { id: 2, name: "Diamond Ring", category: "Rings" },
    ]);

    const all = result.current.getFilteredProducts(null);
    expect(all).toEqual(mockProducts);
  });

  it("should not update products if fetched data is identical", async () => {
    const mockProducts = [
      { id: 1, name: "Emerald Earrings", category: "Earrings" },
    ];
    mockSelect.mockResolvedValueOnce({ data: mockProducts, error: null });

    const { result, rerender } = renderHook(() => useGetProducts());

    await waitFor(() => expect(result.current.loading).toBe(false));

    const firstProducts = result.current.products;

    mockSelect.mockResolvedValueOnce({ data: mockProducts, error: null });
    rerender();

    await waitFor(() => expect(result.current.loading).toBe(false));

    expect(result.current.products).toBe(firstProducts);
  });
});
