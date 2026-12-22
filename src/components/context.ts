import { createContext } from "react";

export interface SlideContextValue {
  index: number;
  active: boolean;
}

/** Given by SlideContent to each of its SlideItem children. */
export const SlideContext = createContext<SlideContextValue | null>(null);
