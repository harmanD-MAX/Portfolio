/** Sections of the home page, in ribbon order, with their surface colours. */
export const XP_SECTIONS = [
  { id: "home", label: "Index", color: "#2b36d9" },
  { id: "about", label: "About", color: "#2b36d9" },
  { id: "experience", label: "Experience", color: "#b8126c" },
  { id: "skills", label: "Skills", color: "#6a14c4" },
  { id: "projects", label: "Projects", color: "#c03f0c" },
  { id: "writing", label: "Writing", color: "#0f7a3c" },
  { id: "contact", label: "Contact", color: "#0d5a63" },
] as const;

export type XpSectionId = (typeof XP_SECTIONS)[number]["id"];

export type XpMode = "expo" | "flat";

export const XP_STORAGE_KEY = "xp-mode";

/** Engineering one-liners floating around the expo backdrop. */
export const XP_FORMULAS = [
  { text: "y = sin(2πx + φ)", x: "17%", y: "34%" },
  { text: "L = λ · W", x: "79%", y: "22%" },
  { text: "T(n) = 2T(n/2) + O(n)", x: "8%", y: "71%" },
  { text: "p99 = Q(0.99)", x: "86%", y: "62%" },
  { text: "σ(x) = 1 / (1 + e⁻ˣ)", x: "74%", y: "84%" },
] as const;
