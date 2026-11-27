/** Sections of the home page, in ribbon order, with their surface colours. */
export const XP_SECTIONS = [
  { id: "home", label: "Index", color: "#051daa" },
  { id: "about", label: "About", color: "#051daa" },
  { id: "experience", label: "Experience", color: "#b2005b" },
  { id: "skills", label: "Skills", color: "#7000a9" },
  { id: "projects", label: "Projects", color: "#b03400" },
  { id: "writing", label: "Writing", color: "#00632d" },
  { id: "contact", label: "Contact", color: "#051daa" },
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
