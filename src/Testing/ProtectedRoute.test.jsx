import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { test, expect, beforeEach } from "vitest";
import ProtectedRoute from "../components/ProtectedRoute";

beforeEach(() => {
  localStorage.clear();
});

test("renders protected content when user is logged in", () => {
  localStorage.setItem("isLoggedIn", "true");

  render(
    <MemoryRouter>
      <ProtectedRoute>
        <h1>Dashboard</h1>
      </ProtectedRoute>
    </MemoryRouter>
  );

  expect(screen.getByText("Dashboard")).toBeInTheDocument();
});

test("redirects when user is not logged in", () => {
  render(
    <MemoryRouter>
      <ProtectedRoute>
        <h1>Dashboard</h1>
      </ProtectedRoute>
    </MemoryRouter>
  );

  // better than queryByText check:
  expect(screen.queryByText("Dashboard")).not.toBeInTheDocument();
});