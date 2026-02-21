import { createContext } from "react";

export const DataContext = createContext({
  rowData: [],
  setRowData: () => {},
});