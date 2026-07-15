export type NavLinkItem = {
  id: string;
  label: string;
  href: string;
};

export type SectionId =
  | "home"
  | "features"
  | "how-it-works"
  | "pricing"
  | "about"
  | "contact"
  | "faq";

export type ImageAsset = {
  src: string;
  alt: string;
  width?: number;
  height?: number;
};
