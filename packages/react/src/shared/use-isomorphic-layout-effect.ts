import { useEffect, useLayoutEffect } from "react";

/**
 * `useLayoutEffect` that falls back to `useEffect` on the server, where
 * React warns that layout effects do nothing during SSR.
 */
export const useIsomorphicLayoutEffect =
  typeof window === "undefined" ? useEffect : useLayoutEffect;
