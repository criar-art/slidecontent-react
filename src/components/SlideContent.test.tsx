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

  it("stops at the ends without loop", () => {
    const { container } = renderSlides({ nav: true, loop: false });
    expect(screen.getByLabelText("Previous slide")).toBeDisabled();
    fireEvent.click(screen.getByLabelText("Next slide"));
    fireEvent.click(screen.getByLabelText("Next slide"));
    expect(activeTitle(container)).toBe("C");
    expect(screen.getByLabelText("Next slide")).toBeDisabled();
  });

  it("stops the animation at the end without loop", () => {
    vi.useFakeTimers();
    const { container } = renderSlides({ loop: false, animation: { time: 1000 } });
    for (let i = 0; i < 10; i++) act(() => vi.advanceTimersByTime(1000));
    expect(activeTitle(container)).toBe("C");
  });

  it("shows the bullets apart from the arrows", () => {
    const { container } = renderSlides({ bullets: true });
    expect(container.querySelector(".btn")).toBeNull();
    expect(container.querySelectorAll(".bullet")).toHaveLength(3);
  });

  it("does not call onChange for the current slide", () => {
    const onChange = vi.fn();
    renderSlides({ nav: true, onChange });
    fireEvent.click(screen.getByLabelText("Go to slide 1"));
    expect(onChange).not.toHaveBeenCalled();
  });

  it("sets the height and the variant", () => {
    const { container } = renderSlides({ height: 400, variant: "glass" });
    const section = container.querySelector(".slide-content") as HTMLElement;
    expect(section.style.getPropertyValue("--slidecontent-height")).toBe("400px");
    expect(section).toHaveClass("variant-glass");
  });

  it("changes slide with the arrow keys, unless keyboard is off", () => {
    const on = renderSlides();
    fireEvent.keyDown(on.container.querySelector(".slide-content")!, { key: "ArrowRight" });
    expect(activeTitle(on.container)).toBe("B");
    const off = renderSlides({ keyboard: false });
    fireEvent.keyDown(off.container.querySelector(".slide-content")!, { key: "ArrowRight" });
    expect(activeTitle(off.container)).toBe("A");
  });

  it("ignores swipes when swipe is off", () => {
    const { container } = renderSlides({ swipe: false });
    const section = container.querySelector(".slide-content")!;
    fireEvent.pointerDown(section, { button: 0, clientX: 300 });
    fireEvent.pointerMove(section, { clientX: 100 });
    expect(activeTitle(container)).toBe("A");
  });

  it("pauses the animation while hovered or focused", () => {
    vi.useFakeTimers();
    const { container } = renderSlides({ nav: true, animation: { time: 1000 } });
    const section = container.querySelector(".slide-content")!;
    fireEvent.pointerEnter(section, { pointerType: "mouse" });
    act(() => vi.advanceTimersByTime(3000));
    expect(activeTitle(container)).toBe("A");
    expect(container.querySelector(".slide-contents")).toHaveAttribute("aria-live", "polite");
    fireEvent.pointerLeave(section);
    act(() => vi.advanceTimersByTime(1000));
    expect(activeTitle(container)).toBe("B");
    expect(container.querySelector(".slide-contents")).toHaveAttribute("aria-live", "off");
    fireEvent.focus(screen.getByLabelText("Next slide"));
    act(() => vi.advanceTimersByTime(3000));
    expect(activeTitle(container)).toBe("B");
  });

  it("does not animate when the user prefers reduced motion", () => {
    vi.useFakeTimers();
    const original = window.matchMedia;
    window.matchMedia = vi.fn(() => ({ matches: true }) as MediaQueryList);
    try {
      const { container } = renderSlides({ animation: { time: 1000 } });
      act(() => vi.advanceTimersByTime(3000));
      expect(activeTitle(container)).toBe("A");
    } finally {
      window.matchMedia = original;
    }
  });
});
