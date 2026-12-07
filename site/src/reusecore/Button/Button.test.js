import "@testing-library/jest-dom";
import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { ThemeProvider } from "styled-components";
import { lightTheme } from "../../index.style";
import Button from "./index";
import ResourcesSection from "../../Resources";

jest.mock("react-markdown", () => ({ children }) => <div>{children}</div>);
jest.mock("remark-gfm", () => () => {});

const App = require("../../App").default;

beforeEach(() => {
  window.matchMedia = (query) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => false,
  });
});

const renderWithTheme = (ui) =>
  render(<ThemeProvider theme={lightTheme}>{ui}</ThemeProvider>);

describe("Button component", () => {
  test("renders a single native <button> when url is not provided", () => {
    const handleClick = jest.fn();
    const { container } = renderWithTheme(
      <Button className="custom-btn" onClick={handleClick}>
        Access the Playground
      </Button>
    );

    const button = screen.getByRole("button", { name: "Access the Playground" });
    expect(button.tagName).toBe("BUTTON");
    expect(button).toHaveClass("appion__btn", "custom-btn");
    expect(container.querySelectorAll("a, button")).toHaveLength(1);
    expect(container.querySelector("a button")).toBeNull();

    fireEvent.click(button);
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  test("renders a single semantic <a> without nested <button> when url is provided", () => {
    const { container } = renderWithTheme(
      <Button className="link-btn" url="https://docs.meshery.io/guides/tutorials">
        Tutorials
      </Button>
    );

    const link = screen.getByRole("link", { name: "Tutorials" });
    expect(link.tagName).toBe("A");
    expect(link).toHaveAttribute("href", "https://docs.meshery.io/guides/tutorials");
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
    expect(link).toHaveClass("appion__btn", "link-btn");

    expect(screen.queryByRole("button")).toBeNull();
    expect(container.querySelector("a button")).toBeNull();
    expect(container.querySelectorAll("a, button")).toHaveLength(1);
  });

  test("renders ResourcesSection navigation CTAs without nested button inside anchor", () => {
    const { container } = renderWithTheme(<ResourcesSection />);

    expect(container.querySelectorAll("a button")).toHaveLength(0);
    expect(screen.getByRole("link", { name: "Tutorials" })).toHaveAttribute(
      "href",
      "https://docs.meshery.io/guides/tutorials"
    );
    expect(screen.getByRole("link", { name: "Learn More" })).toHaveAttribute(
      "href",
      "https://meshery.io/catalog"
    );
  });

  test("renders App navigation CTAs without nested buttons or role=button on links", () => {
    const { container } = render(<App />);

    expect(container.querySelectorAll("a button.appion__btn")).toHaveLength(0);
    const communityLink = screen.getByRole("link", {
      name: "Join Our Open Source Community",
    });
    expect(communityLink).toHaveAttribute("href", "https://slack.meshery.io/");
    expect(communityLink.querySelector("button")).toBeNull();

    fireEvent.click(screen.getByRole("button", { name: "Access the Playground" }));
    const launchLink = screen.getByRole("link", { name: "Launch ↗" });
    expect(launchLink).toHaveAttribute("href", "https://playground.meshery.io");
    expect(launchLink).not.toHaveAttribute("role", "button");
    expect(launchLink.querySelector("button")).toBeNull();
    expect(document.querySelectorAll("a button.appion__btn")).toHaveLength(0);
  });
});
