/** Propertizor z-index scale */
export const zIndex = {
  base: 0,
  dropdown: 10,
  sticky: 20,
  overlay: 30,
  modal: 40,
  toast: 50,
  max: 9999,
} as const;

export type ZIndexToken = keyof typeof zIndex;
