"use client";

import { useSyncExternalStore } from "react";
import { createPortal } from "react-dom";

const subscribe = () => () => {};

/**
 * Renders its children at the end of <body>, after hydration. For things fixed to the screen
 * inside a section that is animated (the Projects sheet's cover animation makes it the containing
 * block of `position: fixed`, which would pin them to the sheet instead of the screen).
 */
export function BodyPortal({ children }: { children: React.ReactNode }) {
  const mounted = useSyncExternalStore(subscribe, () => true, () => false);
  return mounted ? createPortal(children, document.body) : null;
}
