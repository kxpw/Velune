import { createContext, useContext } from "react";
import type { ComponentEntry } from "../../component-docs/component-data";

export type ComponentFilterValue = {
  query: string;
  setQuery: (query: string) => void;
};

export const ComponentFilterContext =
  createContext<ComponentFilterValue | null>(null);

export function useComponentFilter() {
  const value = useContext(ComponentFilterContext);
  if (!value) {
    throw new Error("useComponentFilter must be used inside ComponentWorkspace");
  }
  return value;
}

export function componentMatchesQuery(item: ComponentEntry, query: string) {
  const terms = query.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
  if (!terms.length) return true;
  const haystack =
    `${item.name} ${item.description} ${item.category}`.toLocaleLowerCase();
  return terms.every((term) => haystack.includes(term));
}
