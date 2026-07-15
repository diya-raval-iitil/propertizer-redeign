/** Propertizor color tokens — sourced from Figma audit */
export const colors = {
  primaryNavy: "#001842",
  primaryBlue: "#0054CD",
  mint: "#6FFBBE",
  mintSoft: "#4EDEA3",
  lavender: "#DAE2FF",
  body: "#444650",
  white: "#FFFFFF",
  border: "rgba(196, 198, 210, 0.4)",
  success: "#16A34A",
  ink: "#191C1E",
  navyDeep: "#002B6B",
  headerBg: "rgba(247, 249, 251, 0.8)",
  softBodyOnNavy: "#244485",
  softBlueOnNavy: "#5283E8",
  outline: "#747781",
  headerBorder: "rgba(196, 198, 210, 0.3)",
  glassBorder: "rgba(226, 232, 240, 0.5)",
  heroBlur: "rgba(49, 110, 233, 0.05)",
} as const;

export type ColorToken = keyof typeof colors;
