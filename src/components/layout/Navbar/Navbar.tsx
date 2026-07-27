import { useEffect, useId, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { buttonHover, drawer, navbarReveal } from "@/animations";
import { introConfig, useIntro } from "@/components/intro";
import { useComingSoonModal } from "@/components/ui/ComingSoonModal";
import { Container } from "@/components/ui/Container";
import { navCtas, navLinks } from "@/content";
import { useScrollSpy } from "@/hooks/useScrollSpy";
import darkLogo from "@/assets/logos/propertizor_dark_logo.png";

import { cn } from "@/lib/cn";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuId = useId();
  const { openModal } = useComingSoonModal();
  const { phase, navbarShift, enabled } = useIntro();
  const sectionIds = useMemo(() => navLinks.map((link) => link.id), []);
  const activeId = useScrollSpy(sectionIds, 96);

  const showNavIcon = !enabled || phase === "finished";
  /** Keep slot measurable for DOM→DOM flight (never guess navbar coords) */
  const reserveNavSlot =
    !enabled ||
    phase === "flying" ||
    phase === "hero" ||
    phase === "scrolling" ||
    phase === "finished";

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
        >
          <img
            src={darkLogo}
            alt="Propertizor logo"
            decoding="async"
            className="h-auto w-[160px] object-contain"
          />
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
            style={{ x: enabled ? navbarShift : 0 }}
          >
            <button
              type="button"
              onClick={openModal}
              className="cursor-pointer rounded-sm bg-[var(--color-primary-navy)] px-4 py-2 text-white shadow-[var(--shadow-sm)] hover:bg-[color-mix(in_srgb,var(--color-primary-navy)_92%,white)]"
            >
              {navCtas.getStarted}
            </button>
          </motion.div>

          <div
            id={introConfig.navbarAnchorId}
            className="flex shrink-0 items-center justify-center overflow-hidden"
            style={{
              width: reserveNavSlot ? introConfig.navbarLogoSize : 0,
              height: introConfig.navbarLogoSize,
              marginLeft: reserveNavSlot ? 12 : 0,
            }}
            aria-hidden={!showNavIcon}
          >
            {showNavIcon ? (
              <img
                src={introConfig.iconLogo}
                alt=""
                width={introConfig.navbarLogoSize}
                height={introConfig.navbarLogoSize}
                className="object-contain"
                style={{
                  width: introConfig.navbarLogoSize,
                  height: introConfig.navbarLogoSize,
                }}
                decoding="async"
              />
            ) : null}
          </div>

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
