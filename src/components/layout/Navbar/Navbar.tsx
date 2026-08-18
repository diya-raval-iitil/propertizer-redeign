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
import { NavLink } from "react-router-dom";
import { Button } from "@/components/ui";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const menuId = useId();

  const { openModal } = useComingSoonModal();
  const { phase, navbarShift, enabled } = useIntro();

  const sectionIds = useMemo(() => navLinks.map((link) => link.id), []);

  const activeId = useScrollSpy(sectionIds, 96);

  const showNavIcon = !enabled || phase === "finished";

  const reserveNavSlot =
    !enabled ||
    phase === "flying" ||
    phase === "hero" ||
    phase === "scrolling" ||
    phase === "finished";

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    onScroll();

    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
    };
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
        "fixed inset-x-0 top-0 max-w-[1500px] z-[var(--z-sticky)] h-[100px] border-b border-[#1010101A] transition-all bg-black/[0.01] duration-300  sm:px-4 laptop:px-5",
        scrolled
          ? "bg-[#102d46]/80  backdrop-blur-[110px] h-[82px]"
          : "pt-6 pb-3",
      )}
      variants={navbarReveal}
      initial="hidden"
      animate="visible"
    >
      <Container className="flex h-full items-center justify-between px-5 laptop:px-6">
        {/* Logo */}
        <a href="/" aria-label="Propertizor home" className="shrink-0">
          <img
            src={darkLogo}
            alt="Propertizor"
            decoding="async"
            className="h-auto w-[155px] object-contain brightness-0 invert"
          />
        </a>

        {/* Desktop Navigation */}
        <nav
          className="hidden items-center gap-9 laptop:flex "
          aria-label="Primary"
        >
          {navLinks.map((link) => (
            <NavLink
              key={link.id}
              to={link.href}
              className={({ isActive }) =>
                cn(
                  "relative pb-2 pt-1 font-[family-name:var(--font-navigation)] text-[15px] tracking-[0.01em] transition-colors duration-200",
                  isActive
                    ? "text-white font-semibold"
                    : "text-white/70 hover:text-white font-normal",
                )
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Right side */}
        <div className="flex items-center gap-4">
          <motion.div
            className="hidden laptop:block"
            initial="rest"
            whileHover="hover"
            variants={buttonHover}
            style={{
              x: enabled ? navbarShift : 0,
            }}
          >
            <Button
              variant="primary"
              // onClick={openModal}
              href="/contact"
              className="cursor-pointer rounded-[12px] border border-white/10 bg-[#0f2d4a] px-6 py-2.5 text-[15px] font-medium text-white shadow-[0_10px_20px_rgba(7,22,42,0.25)] transition-colors hover:bg-[#143d63]"
            >
              {navCtas.getStarted}
            </Button>
          </motion.div>

          {/* YAKA / Bird Logo */}
          <div
            id={introConfig.navbarAnchorId}
            className="flex shrink-0 items-center justify-center overflow-hidden"
            style={{
              width: reserveNavSlot ? introConfig.navbarLogoSize : 0,
              height: introConfig.navbarLogoSize,
              marginLeft: reserveNavSlot ? 4 : 0,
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
                  filter: "brightness(0) invert(1)",
                }}
                decoding="async"
              />
            ) : null}
          </div>

          {/* Mobile menu */}
          <button
            type="button"
            className="ml-1 inline-flex size-10 items-center justify-center rounded-lg text-white laptop:hidden"
            aria-expanded={mobileOpen}
            aria-controls={menuId}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileOpen((open) => !open)}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </Container>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            id={menuId}
            className="absolute inset-x-0 top-[82px] border-b border-white/10 bg-[#102d46]/95 backdrop-blur-md laptop:hidden"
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
                    "rounded-lg px-3 py-3 text-sm font-medium",
                    activeId === link.id
                      ? "text-white"
                      : "text-white/70",
                  )}
                >
                  {link.label}
                </a>
              ))}

              <button
                type="button"
                onClick={handleGetStarted}
                className="mt-3 rounded-[10px] bg-[#061d49] px-5 py-3 text-sm font-medium text-white"
              >
                {navCtas.getStarted}
              </button>
            </Container>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.header>
  );
}
