import "@testing-library/jest-dom";
import React from "react";
import { render, screen } from "@testing-library/react";
import DiscussCallout from "./index";
import { DISCUSS_FORUM_URL } from "../../constants/links";

describe("DiscussCallout component", () => {
  test("renders callout link without a nested <button> inside <a>", () => {
    const { container } = render(<DiscussCallout />);

    const link = screen.getByRole("link");
    expect(link).toHaveAttribute("href", DISCUSS_FORUM_URL);
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");

    expect(screen.queryByRole("button")).toBeNull();
    expect(container.querySelectorAll("a button")).toHaveLength(0);
    expect(container.querySelectorAll("a, button")).toHaveLength(1);
    expect(screen.getByAltText("Discussions Forum")).toBeInTheDocument();
  });
});
