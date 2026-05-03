import type { createHistory } from "../store/history";

export type Item = {
  id: string;
  name: string;
  price: number;
  category: string;
  incompatibleWith: string[];
  brand?: string;
  image?: string;
};

export type Store = {
  history: ReturnType<typeof createHistory>;
  removeItem: (category: string) => void;
  selectItem: (item: Item) => { success: boolean };
  undo: () => void;
  redo: () => void;
};

export type ThemeState = {
  isDarkMode: boolean;
  toggleTheme: () => void;
};

export type SelectedState = {
  [category: string]: Item | null;
};

export type HistoryState = {
  past: SelectedState[];
  present: SelectedState;
  future: SelectedState[];
};

export type DataType = {
  key: string;
  category: string;
  item: Item | null;
};
