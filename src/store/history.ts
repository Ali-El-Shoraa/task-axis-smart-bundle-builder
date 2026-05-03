import type { HistoryState, SelectedState } from "../types";

export const createHistory = (): HistoryState => ({
  past: [],
  present: {},
  future: [],
});

export const pushState = (
  state: HistoryState,
  newPresent: SelectedState,
): HistoryState => ({
  past: [...state.past, state.present],
  present: newPresent,
  future: [],
});

export const undo = (state: HistoryState): HistoryState => {
  if (!state.past.length) return state;

  const previous = state.past[state.past.length - 1];

  return {
    past: state.past.slice(0, -1),
    present: previous,
    future: [state.present, ...state.future],
  };
};

export const redo = (state: HistoryState): HistoryState => {
  if (!state.future.length) return state;

  const next = state.future[0];

  return {
    past: [...state.past, state.present],
    present: next,
    future: state.future.slice(1),
  };
};

// history.ts
export const removeState = (
  state: HistoryState,
  category: string,
): HistoryState => {
  const newPresent = { ...state.present };
  delete newPresent[category];

  return {
    past: [...state.past, state.present],
    present: newPresent,
    future: [],
  };
};
