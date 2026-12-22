import {
  Children,
  isValidElement,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
  type FocusEvent,
  type KeyboardEvent,
  type PointerEvent,
  type ReactElement,
  type ReactNode,
  type SyntheticEvent,
} from "react";
import { SlideContext } from "./context";
import {
  exitFullscreen,
  fullscreenElement,
  fullscreenSupported,
  isKeyboardFocus,
  requestFullscreen,
  subscribeFullscreen,
} from "./fullscreen";
import "./SlideContent.css";

export interface SlideContentAnimation {
  /** Interval between slides in ms (default 6000). */
  time?: number;
  /** Direction of the automatic animation (default "next"). */
  direction?: "next" | "prev";
  /** Turn off the automatic animation. */
  disabled?: boolean;
}

/** Ready-made styles; "default" keeps the original look. */
export type SlideContentVariant = "default" | "dark" | "minimal" | "rounded" | "glass";

export interface SlideContentProps {
  children?: ReactNode;
  id?: string;
  /** Accessible name of the slider (aria-label). */
  name?: string;
  /** Extra class for the root element. */
  type?: string;
  className?: string;
  style?: CSSProperties;
  /** Show the previous/next buttons (and the bullets, unless `bullets` says otherwise). "true" also works. */
  nav?: boolean | "true" | "false";
  /** Show the bullets; follows `nav` when not set. */
  bullets?: boolean;
  animation?: SlideContentAnimation;
  /** Go from the last slide back to the first (and the other way round). */
  loop?: boolean;
  /** Pause the animation while the mouse is over the slider. */
  pauseOnHover?: boolean;
  /** Change slides by dragging with mouse, pen or touch. */
  swipe?: boolean;
  /** Change slides with the arrow keys when the focus is in the slider. */
  keyboard?: boolean;
  /** Height of the slider: number in px or any CSS length (default 300px). */
  height?: number | string;
  /** Ready-made style. */
  variant?: SlideContentVariant;
  border?: boolean;
  squared?: boolean;
  labelPrev?: string;
  labelNext?: string;
  labelBullet?: string;
  /** Show a button that puts the slider in fullscreen (when the browser supports it). */
  fullscreen?: boolean;
  labelFullscreen?: string;
  labelExitFullscreen?: string;
  /** Index of the visible slide, after each change. */
  onChange?: (index: number) => void;
  /** True when the slider enters fullscreen, false when it leaves. */
  onFullscreenChange?: (fullscreen: boolean) => void;
}

const DEFAULT_TIME = 6000;
const SWIPE_DISTANCE = 50;

const isTrue = (value: unknown) => value === true || value === "true";

// prefers-reduced-motion, following changes of the system setting
const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";
function subscribeReducedMotion(onChange: () => void) {
  const query = window.matchMedia?.(REDUCED_MOTION);
  query?.addEventListener?.("change", onChange);
  return () => query?.removeEventListener?.("change", onChange);
}
const getReducedMotion = () => window.matchMedia?.(REDUCED_MOTION).matches ?? false;
const getServerReducedMotion = () => false;

const noSubscribe = () => () => {};
const getFullscreenSupported = () => fullscreenSupported(document);
const getServerFalse = () => false;

function SlideContent({
  children,
  id,
  name,
  type,
  className,
  style,
  nav = false,
  bullets,
  animation,
  loop = true,
  pauseOnHover = true,
  swipe = true,
  keyboard = true,
  height,
  variant = "default",
  border = false,
  squared = false,
  labelPrev = "Previous slide",
  labelNext = "Next slide",
  labelBullet = "Go to slide",
  fullscreen = false,
  labelFullscreen = "Enter fullscreen",
  labelExitFullscreen = "Exit fullscreen",
  onChange,
  onFullscreenChange,
}: SlideContentProps) {
  const slides = Children.toArray(children).filter(isValidElement) as ReactElement<{ actived?: unknown }>[];
  const count = slides.length;

  const [current, setCurrent] = useState(() => Math.max(0, slides.findIndex((slide) => isTrue(slide.props.actived))));
  // Slides may be removed: keep the index in range
  const active = count ? Math.min(current, count - 1) : 0;

  const [restart, setRestart] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const reducedMotion = useSyncExternalStore(subscribeReducedMotion, getReducedMotion, getServerReducedMotion);
  const root = useRef<HTMLElement>(null);
  const startX = useRef<number | null>(null);
  const dragged = useRef(false);

  // Fullscreen
  const canFullscreen = useSyncExternalStore(noSubscribe, getFullscreenSupported, getServerFalse);
  const isFullscreen = useSyncExternalStore(
    subscribeFullscreen,
    () => root.current !== null && fullscreenElement(document) === root.current,
    getServerFalse,
  );
  const wasFullscreen = useRef(isFullscreen);
  useEffect(() => {
    if (wasFullscreen.current === isFullscreen) return;
    wasFullscreen.current = isFullscreen;
    onFullscreenChange?.(isFullscreen);
  }, [isFullscreen, onFullscreenChange]);

  const toggleFullscreen = () => {
    if (!root.current) return;
    return isFullscreen ? exitFullscreen(document) : requestFullscreen(root.current);
  };

  /** Shows the slide at `index`; returns false when there is nowhere to go. */
  const go = (index: number) => {
    if (!count) return false;
    const next = loop ? ((index % count) + count) % count : Math.min(Math.max(index, 0), count - 1);
    if (next === active) return false;
    setCurrent(next);
    onChange?.(next);
    return true;
  };

  // A manual change restarts the countdown, so the slide does not jump right away
  const userGo = (index: number) => {
    go(index);
    setRestart((value) => value + 1);
  };

  const time = animation?.disabled ? 0 : animation?.time ?? DEFAULT_TIME;
  const step = animation?.direction === "prev" ? -1 : 1;
  // Without loop the animation stops at the end
  const atEnd = !loop && (step > 0 ? active >= count - 1 : active <= 0);
  // Paused while hovered or focused, and off when the user asks for reduced motion
  const autoplaying = time > 0 && count > 1 && !hovered && !focused && !reducedMotion && !atEnd;

  // The interval calls the latest go/active without restarting on every change
  const tick = useRef(() => {});
  useEffect(() => {
    tick.current = () => go(active + step);
  });

  useEffect(() => {
    if (!autoplaying) return;
    const timer = setInterval(() => tick.current(), time);
    return () => clearInterval(timer);
  }, [autoplaying, time, restart]);

  const onPointerDown = (event: PointerEvent) => {
    if (!swipe || event.button !== 0) return;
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

  const onPointerEnter = (event: PointerEvent) => {
    if (pauseOnHover && event.pointerType === "mouse") setHovered(true);
  };

  const onPointerLeave = () => {
    startX.current = null;
    setHovered(false);
  };

  // Keyboard focus pauses the animation; a mouse click on a button does not
  const onFocus = (event: FocusEvent) => {
    if (isKeyboardFocus(event.target)) setFocused(true);
  };

  const onBlur = (event: FocusEvent) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setFocused(false);
  };

  const onKeyDown = (event: KeyboardEvent) => {
    if (!keyboard || (event.key !== "ArrowLeft" && event.key !== "ArrowRight")) return;
    event.preventDefault();
    userGo(active + (event.key === "ArrowLeft" ? -1 : 1));
  };

  // A swipe must not also open the link of the slide under the pointer
  const onClickCapture = (event: SyntheticEvent) => {
    if (dragged.current) {
      event.preventDefault();
      event.stopPropagation();
      dragged.current = false;
    }
  };

  const classes = [
    "slide-content",
    `variant-${variant || "default"}`,
    type,
    className,
    border && "border",
    squared && "squared",
    swipe && "swipe",
    isFullscreen && "is-fullscreen",
  ]
    .filter(Boolean)
    .join(" ");

  const rootStyle =
    height === undefined || height === ""
      ? style
      : ({ ...style, "--slidecontent-height": typeof height === "number" ? `${height}px` : height } as CSSProperties);

  const canPrev = count > 1 && (loop || active > 0);
  const canNext = count > 1 && (loop || active < count - 1);

  return (
    <section
      ref={root}
      id={id}
      className={classes}
      style={rootStyle}
      aria-label={name}
      aria-roledescription="carousel"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      onPointerEnter={onPointerEnter}
      onPointerLeave={onPointerLeave}
      onFocus={onFocus}
      onBlur={onBlur}
      onKeyDown={onKeyDown}
      onClickCapture={onClickCapture}
      onDragStart={(event) => event.preventDefault()}
    >
      <div className="slide-contents" aria-live={autoplaying ? "off" : "polite"}>
        {slides.map((slide, index) => (
          <SlideContext.Provider key={slide.key ?? index} value={{ index, active: index === active }}>
            {slide}
          </SlideContext.Provider>
        ))}
      </div>
      {isTrue(nav) && (
        <div className="slide-navigation">
          <button
            className="btn prev"
            type="button"
            aria-label={labelPrev}
            disabled={!canPrev}
            onClick={() => userGo(active - 1)}
          >
            <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
              <path fill="currentColor" d="M15.41 7.41 14 6l-6 6 6 6 1.41-1.41L10.83 12z" />
            </svg>
          </button>
          <button
            className="btn next"
            type="button"
            aria-label={labelNext}
            disabled={!canNext}
            onClick={() => userGo(active + 1)}
          >
            <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
              <path fill="currentColor" d="M8.59 16.59 10 18l6-6-6-6-1.41 1.41L13.17 12z" />
            </svg>
          </button>
        </div>
      )}
      {fullscreen && canFullscreen && (
        <button
          className="fullscreen-btn"
          type="button"
          aria-label={isFullscreen ? labelExitFullscreen : labelFullscreen}
          onClick={toggleFullscreen}
        >
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
            {isFullscreen ? (
              <path fill="currentColor" d="M5 16h3v3h2v-5H5v2zm3-8H5v2h5V5H8v3zm6 11h2v-3h3v-2h-5v5zm2-11V5h-2v5h5V8h-3z" />
            ) : (
              <path fill="currentColor" d="M7 14H5v5h5v-2H7v-3zm-2-4h2V7h3V5H5v5zm12 7h-3v2h5v-5h-2v3zM14 5v2h3v3h2V5h-5z" />
            )}
          </svg>
        </button>
      )}
      {(bullets ?? isTrue(nav)) && (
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
      )}
    </section>
  );
}

export default SlideContent;
