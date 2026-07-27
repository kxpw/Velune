"use client";

import { createContext, useContext, useSyncExternalStore } from "react";
import type {
  SidebarCollapsible,
  SidebarContextValue,
  SidebarSide,
} from "./Sidebar.types";

export const MOBILE_QUERY = "(max-width: 767px)";

export type SidebarInternalContext = SidebarContextValue & {
  setSide: (side: SidebarSide) => void;
  setCollapsible: (collapsible: SidebarCollapsible) => void;
};

export const SidebarContext = createContext<SidebarInternalContext | null>(
  null,
);

/** Read sidebar layout state. Must be used under `Sidebar.Provider`. */
export function useSidebar(): SidebarContextValue {
  const ctx = useContext(SidebarContext);
  if (!ctx) {
    throw new Error("useSidebar must be used within <Sidebar.Provider>");
  }
  return ctx;
}

export function useSidebarInternal(component: string): SidebarInternalContext {
  const ctx = useContext(SidebarContext);
  if (!ctx) {
    throw new Error(`${component} must be used within <Sidebar.Provider>`);
  }
  return ctx;
}

function subscribeMobileQuery(callback: () => void): () => void {
  if (typeof window === "undefined" || !window.matchMedia) return () => {};
  const media = window.matchMedia(MOBILE_QUERY);
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}

function getIsMobile(): boolean {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia(MOBILE_QUERY).matches;
}

function getServerIsMobile(): boolean {
  return false;
}

// During hydration React renders from the server snapshot so client markup
// matches server HTML, then re-reads the store — swapping to the mobile
// layout without a hydration mismatch. Client-only renders read the real
// viewport match immediately.
export function useIsMobile(): boolean {
  return useSyncExternalStore(
    subscribeMobileQuery,
    getIsMobile,
    getServerIsMobile,
  );
}

export function useIconCollapsed(): boolean {
  const { collapsible, state } = useSidebar();
  return collapsible === "icon" && state === "collapsed";
}
