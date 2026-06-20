import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, test, expect, vi, beforeEach } from "vitest";
import Login from "../pages/Login";

const mockedNavigate = vi.fn();

vi.mock("react-router-dom", async () => {
  const actual = await vi.importActual("react-router-dom");

  return {
    ...actual,
    useNavigate: () => mockedNavigate,
    Link: ({ children, to }) => <a href={to}>{children}</a>,
  };
});

describe("Login Component", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localStorage.clear();
  });

  test("renders login form", () => {
    render(<Login />);

    expect(screen.getByText("Welcome Back")).toBeInTheDocument();

    expect(
      screen.getByPlaceholderText("Enter your email")
    ).toBeInTheDocument();

    expect(
      screen.getByPlaceholderText("Enter your password")
    ).toBeInTheDocument();

    expect(
      screen.getByRole("button", { name: /login/i })
    ).toBeInTheDocument();
  });

  test("shows validation errors when fields are empty", async () => {
    const user = userEvent.setup();

    render(<Login />);

    await user.click(
      screen.getByRole("button", { name: /login/i })
    );

    expect(
      await screen.findByText("Email is required")
    ).toBeInTheDocument();

    expect(
      await screen.findByText("Password is required")
    ).toBeInTheDocument();
  });

  test("shows password length validation error", async () => {
    const user = userEvent.setup();

    render(<Login />);

    await user.type(
      screen.getByPlaceholderText("Enter your email"),
      "test@test.com"
    );

    await user.type(
      screen.getByPlaceholderText("Enter your password"),
      "123"
    );

    await user.click(
      screen.getByRole("button", { name: /login/i })
    );

    expect(
      await screen.findByText(
        "Password must be at least 8 characters"
      )
    ).toBeInTheDocument();
  });

  test("navigates on successful login", async () => {
    const user = userEvent.setup();

    const alertMock = vi
      .spyOn(window, "alert")
      .mockImplementation(() => {});

    localStorage.setItem(
      "user",
      JSON.stringify({
        email: "test@test.com",
        password: "12345678",
      })
    );

    render(<Login />);

    await user.type(
      screen.getByPlaceholderText("Enter your email"),
      "test@test.com"
    );

    await user.type(
      screen.getByPlaceholderText("Enter your password"),
      "12345678"
    );

    await user.click(
      screen.getByRole("button", { name: /login/i })
    );

    expect(mockedNavigate).toHaveBeenCalledWith("/home");

    alertMock.mockRestore();
  });

  test("shows alert for invalid credentials", async () => {
    const user = userEvent.setup();

    const alertMock = vi
      .spyOn(window, "alert")
      .mockImplementation(() => {});

    localStorage.setItem(
      "user",
      JSON.stringify({
        email: "test@test.com",
        password: "12345678",
      })
    );

    render(<Login />);

    await user.type(
      screen.getByPlaceholderText("Enter your email"),
      "wrong@test.com"
    );

    await user.type(
      screen.getByPlaceholderText("Enter your password"),
      "12345678"
    );

    await user.click(
      screen.getByRole("button", { name: /login/i })
    );

    expect(alertMock).toHaveBeenCalledWith(
      "Invalid Email or Password"
    );

    expect(mockedNavigate).not.toHaveBeenCalled();

    alertMock.mockRestore();
  });
});