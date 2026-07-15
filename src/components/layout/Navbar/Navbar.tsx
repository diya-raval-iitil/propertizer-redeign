import { useEffect, useId, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { fadeDown, hoverGlow } from "@/animations";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { navCtas, navLinks, site } from "@/content";
import { useScrollSpy } from "@/hooks/useScrollSpy";
import { cn } from "@/lib/cn";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuId = useId();
  const sectionIds = useMemo(() => navLinks.map((link) => link.id), []);
  const activeId = useScrollSpy(sectionIds, 96);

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

  return (
    <motion.header
      className={cn(
        "sticky top-0 z-[var(--z-sticky)] h-[73px] border-b border-[var(--color-header-border)] bg-[var(--color-header-bg)] backdrop-blur-[6px] transition-[box-shadow] duration-[var(--motion-normal)]",
        scrolled
          ? "shadow-[0_8px_24px_-12px_rgba(0,24,66,0.22)]"
          : "shadow-[var(--shadow-xs)]",
      )}
      variants={fadeDown}
      initial="hidden"
      animate="visible"
    >
      <Container className="flex h-full items-center justify-between py-4">
        <a
          href="#home"
          className="font-[family-name:var(--font-heading)] text-2xl font-bold leading-[33.6px] text-[var(--color-primary-navy)]"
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
                  "relative pb-2 pt-0.5 font-[family-name:var(--font-navigation)] text-xs font-bold tracking-[0.0375rem] transition-colors duration-[var(--motion-fast)]",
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

        <div className="hidden items-center gap-4 laptop:flex">
          <motion.div initial="rest" whileHover="hover" variants={hoverGlow}>
            <Button variant="ghost" size="sm" type="button">
              {navCtas.login}
            </Button>
          </motion.div>
          <motion.div initial="rest" whileHover="hover" variants={hoverGlow}>
            <Button variant="primary" size="sm" href="#contact">
              {navCtas.getStarted}
            </Button>
          </motion.div>
        </div>

        <button
          type="button"
          className="inline-flex size-10 items-center justify-center rounded-[var(--radius-sm)] text-[var(--color-primary-navy)] laptop:hidden"
          aria-expanded={mobileOpen}
          aria-controls={menuId}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          onClick={() => setMobileOpen((open) => !open)}
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </Container>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            id={menuId}
            className="absolute inset-x-0 top-[73px] border-b border-[var(--color-header-border)] bg-[var(--color-header-bg)] backdrop-blur-[10px] laptop:hidden"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
          >
            <Container className="flex flex-col gap-2 py-6">
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={closeMobile}
                  className={cn(
                    "rounded-[var(--radius-sm)] px-3 py-3 font-[family-name:var(--font-navigation)] text-sm font-bold tracking-[0.0375rem]",
                    activeId === link.id
                      ? "bg-[var(--color-lavender)] text-[var(--color-primary-blue)]"
                      : "text-[var(--color-body)]",
                  )}
                >
                  {link.label}
                </a>
              ))}
              <div className="mt-2 flex flex-col gap-3">
                <Button
                  variant="ghost"
                  size="sm"
                  className="w-full"
                  type="button"
                  onClick={closeMobile}
                >
                  {navCtas.login}
                </Button>
                <Button
                  variant="primary"
                  size="sm"
                  className="w-full"
                  href="#contact"
                  onClick={closeMobile}
                >
                  {navCtas.getStarted}
                </Button>
              </div>
            </Container>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.header>
  );
}
