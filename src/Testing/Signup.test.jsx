import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { BrowserRouter } from "react-router-dom";
import { describe, test, expect, vi } from "vitest";
import Signup from "../pages/Signup";


test("shows validation errors on empty submit", async () => {
  render(
    <BrowserRouter>
      <Signup />
    </BrowserRouter>
  );

  const button = screen.getByRole("button", {
    name: /create account/i,
  });

  await userEvent.click(button);

  expect(
    screen.getByText(/name is required/i)
  ).toBeInTheDocument();

  expect(
    screen.getByText(/email is required/i)
  ).toBeInTheDocument();

  expect(
    screen.getByText(/phone number is required/i)
  ).toBeInTheDocument();
});