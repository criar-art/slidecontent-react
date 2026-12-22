import type { JSX, ReactNode } from 'react';

export interface SlideContentAnimation {
  /** Interval between slides in ms (default 6000). */
  time?: number;
  /** Direction of the automatic animation (default "next"). */
  direction?: 'next' | 'prev';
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
  /** Show the previous/next buttons and the bullets. */
  nav?: boolean | 'true' | 'false';
  animation?: SlideContentAnimation;
  border?: boolean;
  squared?: boolean;
  /** aria-label of the previous button (default "Previous slide"). */
  labelPrev?: string;
  /** aria-label of the next button (default "Next slide"). */
  labelNext?: string;
  /** aria-label prefix of the bullets (default "Go to slide"). */
  labelBullet?: string;
  /** Index of the visible slide, after each change. */
  onChange?: (index: number) => void;
}

export interface SlideItemProps {
  title?: string;
  img?: string;
  url?: string;
  target?: string;
  className?: string;
  /** Starts as the visible slide. */
  actived?: boolean | 'true' | 'false';
  /** Use the title only as the image alt text. */
  titleHidden?: boolean;
}

export declare function SlideContent(props: SlideContentProps): JSX.Element;
export declare function SlideItem(props: SlideItemProps): JSX.Element;

export default SlideContent;
