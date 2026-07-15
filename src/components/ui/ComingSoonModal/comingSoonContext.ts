import { createContext } from "react";

export type ComingSoonContextValue = {
  open: boolean;
  openModal: () => void;
  closeModal: () => void;
};

export const ComingSoonContext = createContext<ComingSoonContextValue | null>(null);
