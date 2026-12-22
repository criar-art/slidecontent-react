import { act, fireEvent, render, screen } from "@testing-library/react";
import { vi } from "vitest";
import SlideContent, { type SlideContentProps } from "./SlideContent";
import SlideItem from "./SlideItem";

const renderSlides = (props: Partial<SlideContentProps> = {}, activeB = false) =>
  render(
    <SlideContent name="Test" {...props}>
      <SlideItem title="A" img="/a.jpg" />
      <SlideItem title="B" img="/b.jpg" actived={activeB} />
      <SlideItem title="C" img="/c.jpg" />
    </SlideContent>,
  );

const activeTitle = (container: HTMLElement) => container.querySelector(".slide-item.actived h1")?.textContent;

afterEach(() => vi.useRealTimers());

describe("SlideContent", () => {
  it("starts on the first slide", () => {
    const { container } = renderSlides();
    expect(container.querySelectorAll(".slide-item.actived")).toHaveLength(1);
    expect(activeTitle(container)).toBe("A");
  });

  it("starts on the actived slide (boolean or string)", () => {
    expect(activeTitle(renderSlides({}, true).container)).toBe("B");
    const { container } = render(
      <SlideContent>
        <SlideItem title="A" />
        <SlideItem title="B" actived="true" />
      </SlideContent>,
    );
    expect(activeTitle(container)).toBe("B");
  });

  it("navigates with the buttons, wraps around and calls onChange", () => {
    const onChange = vi.fn();
    const { container } = renderSlides({ nav: true, onChange });
    fireEvent.click(screen.getByLabelText("Previous slide"));
    expect(activeTitle(container)).toBe("C");
    fireEvent.click(screen.getByLabelText("Next slide"));
    expect(activeTitle(container)).toBe("A");
    expect(onChange.mock.calls).toEqual([[2], [0]]);
  });

  it("goes to a slide by its bullet", () => {
    const { container } = renderSlides({ nav: "true" });
    fireEvent.click(screen.getByLabelText("Go to slide 3"));
    expect(activeTitle(container)).toBe("C");
    expect(screen.getByLabelText("Go to slide 3")).toHaveAttribute("aria-current", "true");
  });

  it("applies the classes and labels", () => {
    const { container } = renderSlides({ nav: true, border: true, squared: true, type: "infinite", labelPrev: "Anterior" });
    const section = container.querySelector(".slide-content")!;
    expect(section).toHaveClass("border", "squared", "infinite");
    expect(section).toHaveAttribute("aria-label", "Test");
    expect(screen.getByLabelText("Anterior")).toBeInTheDocument();
  });

  it("hides the navigation without nav", () => {
    const { container } = renderSlides({ nav: "false" });
    expect(container.querySelector(".btn")).toBeNull();
  });

  it("animates every 6 seconds by default and follows the direction", () => {
    vi.useFakeTimers();
    const forward = renderSlides();
    const reverse = renderSlides({ animation: { direction: "prev", time: 1000 } });
    act(() => vi.advanceTimersByTime(1000));
    expect(activeTitle(reverse.container)).toBe("C");
    expect(activeTitle(forward.container)).toBe("A");
    act(() => vi.advanceTimersByTime(5000));
    expect(activeTitle(forward.container)).toBe("B");
  });

  it("does not animate when disabled", () => {
    vi.useFakeTimers();
    const { container } = renderSlides({ animation: { disabled: true } });
    act(() => vi.advanceTimersByTime(20000));
    expect(activeTitle(container)).toBe("A");
  });

  it("changes one slide per swipe", () => {
    const { container } = renderSlides();
    const section = container.querySelector(".slide-content")!;
    fireEvent.pointerDown(section, { button: 0, clientX: 300 });
    fireEvent.pointerMove(section, { clientX: 200 });
    fireEvent.pointerMove(section, { clientX: 0 });
    fireEvent.pointerUp(section);
    expect(activeTitle(container)).toBe("B");
  });
});
