import type { ReactNode } from "react";
import { IntroProvider } from "@/components/animations";
import { ComingSoonProvider } from "@/components/ui/ComingSoonModal";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/sections/Footer";

type LegalPageShellProps = {
  children: ReactNode;
};

/**
 * Shared chrome for legal pages — same navbar/footer/logo dock as home,
 * without the splash intro.
 */
export function LegalPageShell({ children }: LegalPageShellProps) {
  return (
    <IntroProvider skipIntro>
      <ComingSoonProvider>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content">{children}</main>
        <Footer />
      </ComingSoonProvider>
    </IntroProvider>
  );
}
