import type { Transition, Variants } from "framer-motion";

/**
 * Propertizor Motion System — premium SaaS motion language
 * (Linear / Stripe / Vercel / Apple). Transform + opacity only.
 * Never bouncy, never abrupt, never exaggerated.
 */

/** easeInOut cubic-bezier — primary motion language */
export const easePremium: [number, number, number, number] = [0.45, 0, 0.55, 1];

export const easeSoft: [number, number, number, number] = [0.4, 0, 0.2, 1];

export const durations = {
  /** Modal / quick fades */
  fast: 0.28,
  /** Hover interactions — Sprint 4 standard */
  hover: 0.3,
  /** Section / content reveals */
  reveal: 0.55,
  base: 0.5,
  slow: 0.6,
  /** Idle decorative floats */
  float: 6,
  decorative: 8,
} as const;

/** Controlled springs — reserved for rare cases; prefer tween + easePremium */
export const springs = {
  soft: {
    type: "spring" as const,
    stiffness: 200,
    damping: 28,
    mass: 0.9,
  },
  interactive: {
    type: "spring" as const,
    stiffness: 220,
    damping: 28,
    mass: 0.85,
  },
} as const;

export const defaultTransition: Transition = {
  duration: durations.base,
  ease: easePremium,
};

export const revealTransition: Transition = {
  duration: durations.reveal,
  ease: easePremium,
};

export const hoverTransition: Transition = {
  duration: durations.hover,
  ease: easePremium,
};

export const buttonHoverTransition: Transition = {
  duration: durations.hover,
  ease: easePremium,
};

export const modalTransition: Transition = {
  duration: durations.fast,
  ease: easePremium,
};

/* -------------------------------------------------------------------------- */
/* Core reveals                                                                */
/* -------------------------------------------------------------------------- */

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: revealTransition,
  },
};

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: revealTransition,
  },
};

export const fadeDown: Variants = {
  hidden: { opacity: 0, y: -20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: revealTransition,
  },
};

export const fadeLeft: Variants = {
  hidden: { opacity: 0, x: -24 },
  visible: {
    opacity: 1,
    x: 0,
    transition: revealTransition,
  },
};

export const fadeRight: Variants = {
  hidden: { opacity: 0, x: 24 },
  visible: {
    opacity: 1,
    x: 0,
    transition: revealTransition,
  },
};

/** Soft media entrance — fade + tiny scale + slight slide (no zoom punch) */
export const mediaReveal: Variants = {
  hidden: { opacity: 0, y: 16, scale: 0.985 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: durations.slow,
      ease: easePremium,
    },
  },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: durations.reveal,
      ease: easePremium,
    },
  },
};

/** Section scroll reveal — opacity + y only */
export const sectionReveal: Variants = fadeUp;

/** Soft glow orbs — opacity only (no layout / blur thrash) */
export const glowFade: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: durations.slow,
      ease: easePremium,
      delay: 0.1,
    },
  },
};

/** How-It-Works connector paths */
export const connectorFade: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: durations.slow,
      ease: easePremium,
      delay: 0.15,
    },
  },
};

/* -------------------------------------------------------------------------- */
/* Stagger                                                                     */
/* -------------------------------------------------------------------------- */

export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.08,
    },
  },
};

/** Tighter stagger for nav links / compact lists */
export const staggerContainerFast: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.12,
    },
  },
};

export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: revealTransition,
  },
};

/* -------------------------------------------------------------------------- */
/* Hero / Navbar                                                               */
/* -------------------------------------------------------------------------- */

export const heroReveal: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.08,
    },
  },
};

export const heroItem: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: durations.slow,
      ease: easePremium,
    },
  },
};

export const heroMedia: Variants = {
  hidden: { opacity: 0, y: 16, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: durations.slow,
      ease: easePremium,
      delay: 0.35,
    },
  },
};

/** Floating hero stat cards — enter after media, then idle float */
export const heroFloatCard: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: durations.reveal,
      ease: easePremium,
      delay: 0.55,
    },
  },
};

export const navbarReveal: Variants = {
  hidden: { opacity: 0, y: -10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: durations.slow,
      ease: easePremium,
    },
  },
};

/* -------------------------------------------------------------------------- */
/* Interactive hover                                                           */
/* -------------------------------------------------------------------------- */

/**
 * Card hover — scale ~1.02, lift ~3px, shadow; 300ms easeInOut.
 * Pair with `animate="rest"` so scroll staggers do not steal hover state.
 */
export const cardHover: Variants = {
  rest: {
    y: 0,
    scale: 1,
    boxShadow: "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
    transition: hoverTransition,
  },
  hover: {
    y: -3,
    scale: 1.02,
    boxShadow: "0 14px 32px -12px rgba(0, 24, 66, 0.16)",
    transition: hoverTransition,
  },
};

/**
 * Primary button — glow / brightness / shadow + max scale 1.01.
 * No translateY.
 */
export const buttonHover: Variants = {
  rest: {
    scale: 1,
    filter: "brightness(1)",
    boxShadow: "0 0 0 0 rgba(0, 84, 205, 0)",
    transition: buttonHoverTransition,
  },
  hover: {
    scale: 1.01,
    filter: "brightness(1.06)",
    boxShadow: "0 0 28px 0 rgba(0, 84, 205, 0.34)",
    transition: buttonHoverTransition,
  },
};

/** Secondary / outline — soft brighten + shadow (border feel via filter) */
export const buttonHoverSecondary: Variants = {
  rest: {
    scale: 1,
    filter: "brightness(1)",
    boxShadow: "0 0 0 0 rgba(0, 24, 66, 0)",
    transition: buttonHoverTransition,
  },
  hover: {
    scale: 1.01,
    filter: "brightness(1.04)",
    boxShadow: "0 4px 18px 0 rgba(0, 24, 66, 0.1)",
    transition: buttonHoverTransition,
  },
};

/* -------------------------------------------------------------------------- */
/* Float / decorative                                                          */
/* -------------------------------------------------------------------------- */

export const imageFloat: Variants = {
  initial: { y: 0, rotate: 0 },
  animate: {
    y: [-4, 4, -4],
    rotate: [-0.4, 0.4, -0.4],
    transition: {
      duration: durations.float,
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
};

/** Extremely subtle continuous motion for decorative squares */
export const decorativeFloat: Variants = {
  initial: { y: 0, opacity: 0.88 },
  animate: {
    y: [-3, 3, -3],
    opacity: [0.85, 0.95, 0.85],
    transition: {
      duration: durations.decorative,
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
};

export const parallax: Variants = {
  rest: { y: 0 },
  scroll: (offset: number = 20) => ({
    y: offset,
    transition: revealTransition,
  }),
};

/* -------------------------------------------------------------------------- */
/* Modal / drawer / accordion                                                  */
/* -------------------------------------------------------------------------- */

export const modalOverlay: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: modalTransition,
  },
  exit: {
    opacity: 0,
    transition: modalTransition,
  },
};

export const modal: Variants = {
  hidden: { opacity: 0, scale: 0.96, y: 10 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: modalTransition,
  },
  exit: {
    opacity: 0,
    scale: 0.96,
    y: 8,
    transition: modalTransition,
  },
};

export const drawer: Variants = {
  hidden: { opacity: 0, y: -10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.32,
      ease: easePremium,
    },
  },
  exit: {
    opacity: 0,
    y: -8,
    transition: modalTransition,
  },
};

export const accordion: Variants = {
  collapsed: {
    height: 0,
    opacity: 0,
    transition: { duration: 0.3, ease: easePremium },
  },
  open: {
    height: "auto",
    opacity: 1,
    transition: { duration: 0.32, ease: easePremium },
  },
};

export const accordionChevron: Variants = {
  collapsed: { rotate: 0 },
  open: {
    rotate: 180,
    transition: { duration: durations.hover, ease: easePremium },
  },
};

/* -------------------------------------------------------------------------- */
/* Named aliases (Sprint 4 deliverable names)                                  */
/* -------------------------------------------------------------------------- */

export const hoverCard = cardHover;
export const hoverButton = buttonHover;
export const hoverGlow = buttonHover;
/** @deprecated Use `cardHover` / `hoverCard` */
export const hoverLift = cardHover;
/** @deprecated Use `imageFloat` */
export const float = imageFloat;
/** @deprecated Use `mediaReveal` / `heroMedia` */
export const zoom = mediaReveal;
