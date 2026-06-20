import { renderHook, act } from "@testing-library/react";
import { useContext } from "react";
import { describe, test, expect, vi } from "vitest";
import CartProvider, { CartContext } from "../context/CartContext";


const wrapper = ({ children }) => (
  <CartProvider>{children}</CartProvider>
);

describe("CartContext Testing", () => {

  test("Add product to cart", () => {
    const { result } = renderHook(
      () => useContext(CartContext),
      { wrapper }
    );

    const product = {
      id: 1,
      name: "Luxury Sofa",
      price: 49999,
    };

    act(() => {
      result.current.addToCart(product);
    });

    expect(result.current.cartItems.length).toBe(1);
    expect(result.current.cartItems[0].quantity).toBe(1);
  });

  test("Add same product twice increases quantity", () => {
    const { result } = renderHook(
      () => useContext(CartContext),
      { wrapper }
    );

    const product = {
      id: 1,
      name: "Luxury Sofa",
      price: 49999,
    };

    act(() => {
      result.current.addToCart(product);
      result.current.addToCart(product);
    });

    expect(result.current.cartItems.length).toBe(1);
    expect(result.current.cartItems[0].quantity).toBe(2);
  });

  test("Remove product from cart", () => {
    const { result } = renderHook(
      () => useContext(CartContext),
      { wrapper }
    );

    const product = {
      id: 1,
      name: "Luxury Sofa",
      price: 49999,
    };

    act(() => {
      result.current.addToCart(product);
    });

    act(() => {
      result.current.removeFromCart(1);
    });

    expect(result.current.cartItems.length).toBe(0);
  });

  test("Increase quantity", () => {
    const { result } = renderHook(
      () => useContext(CartContext),
      { wrapper }
    );

    const product = {
      id: 1,
      name: "Luxury Sofa",
      price: 49999,
    };

    act(() => {
      result.current.addToCart(product);
    });

    act(() => {
      result.current.increaseQuantity(1);
    });

    expect(result.current.cartItems[0].quantity).toBe(2);
  });

  test("Decrease quantity", () => {
    const { result } = renderHook(
      () => useContext(CartContext),
      { wrapper }
    );

    const product = {
      id: 1,
      name: "Luxury Sofa",
      price: 49999,
    };

    act(() => {
      result.current.addToCart(product);
      result.current.increaseQuantity(1);
    });

    act(() => {
      result.current.decreaseQuantity(1);
    });

    expect(result.current.cartItems[0].quantity).toBe(1);
  });

});