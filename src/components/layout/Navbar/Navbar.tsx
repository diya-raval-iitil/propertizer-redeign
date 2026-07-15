import { useEffect, useId, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { buttonHover, drawer, navbarReveal } from "@/animations";
import { BrandMark, useIntroPhase } from "@/components/animations";
import {
  YAKA_NAV_ANCHOR_ID,
  YAKA_NAV_LOGO_SIZE,
} from "@/components/animations/yakaLogo";
import { useComingSoonModal } from "@/components/ui/ComingSoonModal";
import { Container } from "@/components/ui/Container";
import { navCtas, navLinks, site } from "@/content";
import { useScrollSpy } from "@/hooks/useScrollSpy";
import { cn } from "@/lib/cn";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuId = useId();
  const { openModal } = useComingSoonModal();
  const { logoDock, logoTransferring } = useIntroPhase();
  const sectionIds = useMemo(() => navLinks.map((link) => link.id), []);
  const activeId = useScrollSpy(sectionIds, 96);

  const showNavLogo = logoDock === "nav" && !logoTransferring;
  const ctaShifted = logoDock === "nav" || logoTransferring;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("is-nav-locked", mobileOpen);
    return () => {
      document.documentElement.classList.remove("is-nav-locked");
    };
  }, [mobileOpen]);

  const closeMobile = () => setMobileOpen(false);

  const handleGetStarted = () => {
    closeMobile();
    openModal();
  };

  return (
    <motion.header
      className={cn(
        // Solid white — avoids translucent mobile header
        "sticky top-0 z-[var(--z-sticky)] h-[73px] border-b border-[var(--color-header-border)] bg-[var(--color-white)] transition-[box-shadow] duration-[var(--motion-normal)]",
        scrolled
          ? "shadow-[0_8px_24px_-12px_rgba(0,24,66,0.22)]"
          : "shadow-[var(--shadow-xs)]",
      )}
      variants={navbarReveal}
      initial="hidden"
      animate="visible"
    >
      <Container className="flex h-full items-center justify-between py-4">
        <a
          href="/"
          className="font-[family-name:var(--font-heading)] text-2xl font-bold leading-[33.6px] tracking-normal text-[var(--color-primary-navy)]"
        >
          {site.name}
        </a>

        <nav className="hidden items-center gap-8 laptop:flex" aria-label="Primary">
          {navLinks.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                className={cn(
                  "relative pb-2 pt-0.5 font-[family-name:var(--font-navigation)] text-sm font-bold leading-3 tracking-[0.0375rem] transition-colors duration-[var(--motion-fast)]",
                  isActive
                    ? "text-[var(--color-primary-blue)]"
                    : "text-[var(--color-body)] hover:text-[var(--color-primary-blue)]",
                )}
              >
                {link.label}
                <span
                  aria-hidden
                  className={cn(
                    "absolute inset-x-0 bottom-0 h-0.5 origin-left rounded-full bg-[var(--color-primary-blue)] transition-transform duration-[var(--motion-fast)]",
                    isActive ? "scale-x-100" : "scale-x-0",
                  )}
                />
              </a>
            );
          })}
        </nav>

        <div className="flex items-center">
          <motion.div
            className="hidden items-center laptop:flex"
            initial="rest"
            whileHover="hover"
            variants={buttonHover}
            animate={{ x: ctaShifted ? -12 : 0 }}
            transition={{ type: "spring", stiffness: 380, damping: 28 }}
          >
            <button
              type="button"
              onClick={openModal}
              className="cursor-pointer rounded-sm bg-[var(--color-primary-navy)] px-4 py-2 text-white shadow-[var(--shadow-sm)] hover:bg-[color-mix(in_srgb,var(--color-primary-navy)_92%,white)]"
            >
              {navCtas.getStarted}
            </button>
          </motion.div>

          {/* Shared dock target — expands when logo docks / is flying in */}
          <motion.div
            id={YAKA_NAV_ANCHOR_ID}
            className="flex shrink-0 items-center justify-center overflow-hidden"
            initial={false}
            animate={{
              width: ctaShifted ? YAKA_NAV_LOGO_SIZE : 0,
              marginLeft: ctaShifted ? 12 : 0,
              opacity: ctaShifted ? 1 : 0,
            }}
            transition={{ type: "spring", stiffness: 380, damping: 30 }}
            style={{ height: YAKA_NAV_LOGO_SIZE }}
            aria-hidden={!showNavLogo}
          >
            {showNavLogo ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.2, ease: [0.45, 0, 0.55, 1] }}
              >
                <BrandMark size={YAKA_NAV_LOGO_SIZE} />
              </motion.div>
            ) : null}
          </motion.div>

          <button
            type="button"
            className="ml-1 inline-flex size-10 items-center justify-center rounded-[var(--radius-sm)] text-[var(--color-primary-navy)] laptop:hidden"
            aria-expanded={mobileOpen}
            aria-controls={menuId}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileOpen((open) => !open)}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </Container>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            id={menuId}
            className="absolute inset-x-0 top-[73px] border-b border-[var(--color-header-border)] bg-[var(--color-white)] laptop:hidden"
            variants={drawer}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            <Container className="flex flex-col gap-2 py-6">
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={closeMobile}
                  className={cn(
                    "rounded-[var(--radius-sm)] px-3 py-3 font-[family-name:var(--font-navigation)] text-xs font-bold leading-3 tracking-[0.0375rem]",
                    activeId === link.id
                      ? "bg-[var(--color-lavender)] text-[var(--color-primary-blue)]"
                      : "text-[var(--color-body)]",
                  )}
                >
                  {link.label}
                </a>
              ))}
              <div className="mt-2 flex flex-col gap-3">
                <button
                  type="button"
                  onClick={handleGetStarted}
                  className="cursor-pointer rounded-sm bg-[var(--color-primary-navy)] px-4 py-2 text-white shadow-[var(--shadow-sm)] hover:bg-[color-mix(in_srgb,var(--color-primary-navy)_92%,white)]"
                >
                  {navCtas.getStarted}
                </button>
              </div>
            </Container>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.header>
  );
}
