import { useContext, useId } from "react";
import { SlideContext } from "./context";
import "./SlideItem.css";

export interface SlideItemProps {
  title?: string;
  img?: string;
  url?: string;
  target?: string;
  className?: string;
  /** Starts as the visible slide ("true" also works). */
  actived?: boolean | "true" | "false";
  /** Use the title only as the image alt text. */
  titleHidden?: boolean;
}

// Only relative URLs and safe schemes become links (no javascript: or data:)
const SAFE_SCHEMES = ["http", "https", "mailto", "tel"];

function safeUrl(url?: string) {
  const value = url?.trim();
  if (!value) return undefined;
  // Browsers drop control characters and spaces when reading the scheme
  // eslint-disable-next-line no-control-regex
  const scheme = /^([a-z][a-z0-9+.-]*):/i.exec(value.replace(/[\u0000-\u001F\s]/g, ""))?.[1];
  return !scheme || SAFE_SCHEMES.includes(scheme.toLowerCase()) ? value : undefined;
}

function SlideItem({ title, img, url, target, className, actived, titleHidden = false }: SlideItemProps) {
  const context = useContext(SlideContext);
  const titleId = useId();
  const active = context ? context.active : actived === true || actived === "true";
  const href = safeUrl(url);
  const showTitle = Boolean(title) && !titleHidden;

  const content = (
    <>
      {showTitle && <h1 id={titleId}>{title}</h1>}
      <img src={img} alt={title ?? ""} draggable={false} />
    </>
  );

  return (
    <figure
      className={["slide-item", className, active && "actived"].filter(Boolean).join(" ")}
      role="group"
      aria-roledescription="slide"
      aria-hidden={!active}
      aria-labelledby={showTitle ? titleId : undefined}
    >
      {href ? (
        <a
          className="slide-link"
          href={href}
          target={target}
          rel={target === "_blank" ? "noopener noreferrer" : undefined}
          tabIndex={active ? undefined : -1}
        >
          {content}
        </a>
      ) : (
        content
      )}
    </figure>
  );
}

export default SlideItem;
