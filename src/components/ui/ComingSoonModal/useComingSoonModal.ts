import { useContext } from "react";
import { ComingSoonContext } from "./comingSoonContext";

export function useComingSoonModal() {
  const ctx = useContext(ComingSoonContext);
  if (!ctx) {
    throw new Error("useComingSoonModal must be used within ComingSoonProvider");
  }
  return ctx;
}
