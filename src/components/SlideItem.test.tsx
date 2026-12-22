import { render, screen } from "@testing-library/react";
import SlideItem from "./SlideItem";

describe("SlideItem", () => {
  it("renders the title and image", () => {
    render(<SlideItem title="City" img="/city.jpg" />);
    expect(screen.getByRole("heading", { hidden: true })).toHaveTextContent("City");
    expect(screen.getByAltText("City")).toHaveAttribute("src", "/city.jpg");
  });

  it("renders a link with url", () => {
    const { container } = render(<SlideItem title="City" url="https://example.com" target="_blank" />);
    const link = container.querySelector("a")!;
    expect(link).toHaveAttribute("href", "https://example.com");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("does not link unsafe urls", () => {
    for (const url of ["javascript:alert(1)", " JaVa\tscript:alert(1)", "data:text/html,x"]) {
      const { container, unmount } = render(<SlideItem title="City" url={url} />);
      expect(container.querySelector("a")).toBeNull();
      unmount();
    }
  });

  it("keeps the title as alt text with titleHidden", () => {
    const { container } = render(<SlideItem title="City" img="/city.jpg" titleHidden />);
    expect(container.querySelector("h1")).toBeNull();
    expect(screen.getByAltText("City")).toBeInTheDocument();
  });
});
