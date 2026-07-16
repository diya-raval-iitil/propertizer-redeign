import type { ReactNode } from "react";
import { ComingSoonProvider } from "@/components/ui/ComingSoonModal";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/sections/Footer";

type LegalPageShellProps = {
  children: ReactNode;
};

/** Shared chrome for legal pages — no intro animation. */
export function LegalPageShell({ children }: LegalPageShellProps) {
  return (
    <ComingSoonProvider>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Navbar />
      <main id="main-content">{children}</main>
      <Footer />
    </ComingSoonProvider>
  );
}
