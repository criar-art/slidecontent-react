import {
  Children,
  isValidElement,
  useEffect,
  useRef,
  useState,
  type PointerEvent,
  type ReactElement,
  type ReactNode,
  type SyntheticEvent,
} from "react";
import { SlideContext } from "./context";
import "./SlideContent.css";

export interface SlideContentAnimation {
  /** Interval between slides in ms (default 6000). */
  time?: number;
  /** Direction of the automatic animation (default "next"). */
  direction?: "next" | "prev";
  /** Turn off the automatic animation. */
  disabled?: boolean;
}

export interface SlideContentProps {
  children?: ReactNode;
  id?: string;
  /** Accessible name of the slider (aria-label). */
  name?: string;
  /** Extra class for the root element. */
  type?: string;
  className?: string;
  /** Show the previous/next buttons and the bullets ("true" also works). */
  nav?: boolean | "true" | "false";
  animation?: SlideContentAnimation;
  border?: boolean;
  squared?: boolean;
  labelPrev?: string;
  labelNext?: string;
  labelBullet?: string;
  /** Index of the visible slide, after each change. */
  onChange?: (index: number) => void;
}

const DEFAULT_TIME = 6000;
const SWIPE_DISTANCE = 50;

const isActived = (value: unknown) => value === true || value === "true";

function SlideContent({
  children,
  id,
  name,
  type,
  className,
  nav = false,
  animation,
  border = false,
  squared = false,
  labelPrev = "Previous slide",
  labelNext = "Next slide",
  labelBullet = "Go to slide",
  onChange,
}: SlideContentProps) {
  const slides = Children.toArray(children).filter(isValidElement) as ReactElement<{ actived?: unknown }>[];
  const count = slides.length;

  const [current, setCurrent] = useState(() => Math.max(0, slides.findIndex((slide) => isActived(slide.props.actived))));
  // Slides may be removed: keep the index in range
  const active = count ? Math.min(current, count - 1) : 0;

  const [restart, setRestart] = useState(0);
  const startX = useRef<number | null>(null);
  const dragged = useRef(false);

  const go = (index: number) => {
    if (!count) return;
    const next = ((index % count) + count) % count;
    setCurrent(next);
    onChange?.(next);
  };

  // A manual change restarts the countdown, so the slide does not jump right away
  const userGo = (index: number) => {
    go(index);
    setRestart((value) => value + 1);
  };

  const time = animation?.disabled ? 0 : animation?.time ?? DEFAULT_TIME;
  const step = animation?.direction === "prev" ? -1 : 1;

  // The interval calls the latest go/active without restarting on every change
  const tick = useRef(() => {});
  useEffect(() => {
    tick.current = () => go(active + step);
  });

  useEffect(() => {
    if (time <= 0) return;
    const timer = setInterval(() => tick.current(), time);
    return () => clearInterval(timer);
  }, [time, restart]);

  const onPointerDown = (event: PointerEvent) => {
    if (event.button !== 0) return;
    startX.current = event.clientX;
    dragged.current = false;
  };

  const onPointerMove = (event: PointerEvent) => {
    if (startX.current === null) return;
    const delta = event.clientX - startX.current;
    if (Math.abs(delta) >= SWIPE_DISTANCE) {
      userGo(active + (delta < 0 ? 1 : -1));
      // One slide per gesture: wait for the next pointerdown
      startX.current = null;
      dragged.current = true;
    }
  };

  const onPointerUp = () => {
    startX.current = null;
  };

  // A swipe must not also open the link of the slide under the pointer
  const onClickCapture = (event: SyntheticEvent) => {
    if (dragged.current) {
      event.preventDefault();
      event.stopPropagation();
      dragged.current = false;
    }
  };

  const classes = ["slide-content", type, className, border && "border", squared && "squared"].filter(Boolean).join(" ");

  return (
    <section
      id={id}
      className={classes}
      aria-label={name}
      aria-roledescription="carousel"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      onPointerLeave={onPointerUp}
      onClickCapture={onClickCapture}
      onDragStart={(event) => event.preventDefault()}
    >
      <div className="slide-contents">
        {slides.map((slide, index) => (
          <SlideContext.Provider key={slide.key ?? index} value={{ index, active: index === active }}>
            {slide}
          </SlideContext.Provider>
        ))}
      </div>
      {isActived(nav) && (
        <>
          <div className="slide-navigation">
            <button className="btn prev" type="button" aria-label={labelPrev} onClick={() => userGo(active - 1)}>
              <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
                <path fill="currentColor" d="M15.41 7.41 14 6l-6 6 6 6 1.41-1.41L10.83 12z" />
              </svg>
            </button>
            <button className="btn next" type="button" aria-label={labelNext} onClick={() => userGo(active + 1)}>
              <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
                <path fill="currentColor" d="M8.59 16.59 10 18l6-6-6-6-1.41 1.41L13.17 12z" />
              </svg>
            </button>
          </div>
          <div className="slide-bullets">
            {slides.map((_, index) => (
              <button
                key={index}
                type="button"
                className={`bullet${index === active ? " active" : ""}`}
                aria-label={`${labelBullet} ${index + 1}`}
                aria-current={index === active ? "true" : undefined}
                onClick={() => userGo(index)}
              />
            ))}
          </div>
        </>
      )}
    </section>
  );
}

export default SlideContent;
