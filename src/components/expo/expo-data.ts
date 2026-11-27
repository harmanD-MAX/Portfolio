/** Sections of the home page, in ribbon order, with their surface colours. */
export const XP_SECTIONS = [
  { id: "home", label: "Index", color: "#24337a" },
  { id: "about", label: "About", color: "#134a5c" },
  { id: "experience", label: "Experience", color: "#6d2149" },
  { id: "skills", label: "Skills", color: "#452a7d" },
  { id: "projects", label: "Projects", color: "#7f3a1c" },
  { id: "writing", label: "Writing", color: "#1a5443" },
  { id: "contact", label: "Contact", color: "#24337a" },
] as const;

export type XpSectionId = (typeof XP_SECTIONS)[number]["id"];

export type XpMode = "expo" | "flat";

export const XP_STORAGE_KEY = "xp-mode";
