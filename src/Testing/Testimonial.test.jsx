import { render, screen } from "@testing-library/react";
import { describe, test, expect } from "vitest";
import Testimonials from "../pages/Testimonials";

describe("Testimonials Component", () => {
  test("renders heading", () => {
    render(<Testimonials />);

    expect(
      screen.getByText(/client testimonials/i)
    ).toBeInTheDocument();
  });

  test("renders all testimonial cards", () => {
    render(<Testimonials />);

    const cards = screen.getAllByTestId("testimonial-card");
    expect(cards).toHaveLength(9);
  });

  test("renders all names correctly", () => {
    render(<Testimonials />);

    const names = [
      "Priya Sharma",
      "Rahul Verma",
      "Sneha Reddy",
      "Arjun Patel",
      "Meera Nair",
      "Karan Gupta",
      "Ananya Rao",
      "Vikram Singh",
      "Neha Kapoor",
    ];

    names.forEach((name) => {
      expect(screen.getByText(name)).toBeInTheDocument();
    });
  });
});