import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import Products from "../pages/Products";
import { describe, test, expect, vi, beforeEach } from "vitest";
import { CartContext } from "../context/CartContext";
import { MemoryRouter } from "react-router-dom";


test("renders products and adds to cart", () => {
  const mockAddToCart = vi.fn();

  render(
    <CartContext.Provider value={{ addToCart: mockAddToCart }}>
      <MemoryRouter>
        <Products />
      </MemoryRouter>
    </CartContext.Provider>
  );

  // Check if a product name is displayed
  expect(screen.getByText("Luxury Sofa")).toBeInTheDocument();

  // Click "Add to Cart" for the first product
  fireEvent.click(screen.getAllByText("Add to Cart")[0]);

  // Verify addToCart was called with the correct product
  expect(mockAddToCart).toHaveBeenCalledWith(
    expect.objectContaining({ name: "Luxury Sofa" })
  );
});

test("renders product details link", () => {
  const mockAddToCart = vi.fn();

  render(
    <CartContext.Provider value={{ addToCart: mockAddToCart }}>
      <MemoryRouter>
        <Products />
      </MemoryRouter>
    </CartContext.Provider>
  );

  // Ensure "View Details" link exists for a product
  const detailsLink = screen.getAllByText("View Details")[0];
  expect(detailsLink).toHaveAttribute("href", "/products/1");
});
