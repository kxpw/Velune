import { useMemo, useState, type ReactNode } from "react";
import { Box } from "velune/react";
import {
  siteWorkspaceClassName,
  siteWorkspaceContentClassName,
} from "../../layout/site-sidebar";
import { ComponentNavigation } from "./ComponentNavigation";
import { ComponentFilterContext } from "./component-filter-context";

export {
  componentMatchesQuery,
  useComponentFilter,
} from "./component-filter-context";

export function ComponentWorkspace({ children }: { children: ReactNode }) {
  const [query, setQuery] = useState("");
  const filterValue = useMemo(() => ({ query, setQuery }), [query]);

  return (
    <ComponentFilterContext.Provider value={filterValue}>
      <Box className={siteWorkspaceClassName}>
        <ComponentNavigation query={query} setQuery={setQuery} />
        <Box className={siteWorkspaceContentClassName}>{children}</Box>
      </Box>
    </ComponentFilterContext.Provider>
  );
}
