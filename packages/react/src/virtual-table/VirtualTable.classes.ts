import { clsx } from "clsx";
import {
  tableVirtualizedClasses,
  tableWrapClasses,
} from "../table/Table.classes";

/** Classes for the virtualized table wrapper. */
export const virtualTableClasses = clsx(
  tableWrapClasses,
  tableVirtualizedClasses,
);
