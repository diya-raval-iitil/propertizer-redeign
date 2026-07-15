import {
  useCallback,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { ComingSoonModal } from "./ComingSoonModal";
import { ComingSoonContext } from "./comingSoonContext";

type ComingSoonProviderProps = {
  children: ReactNode;
};

/** Single modal instance shared by Navbar, Final CTA, and any future triggers. */
export function ComingSoonProvider({ children }: ComingSoonProviderProps) {
  const [open, setOpen] = useState(false);

  const openModal = useCallback(() => setOpen(true), []);
  const closeModal = useCallback(() => setOpen(false), []);

  const value = useMemo(
    () => ({ open, openModal, closeModal }),
    [open, openModal, closeModal],
  );

  return (
    <ComingSoonContext.Provider value={value}>
      {children}
      <ComingSoonModal open={open} onClose={closeModal} />
    </ComingSoonContext.Provider>
  );
}
