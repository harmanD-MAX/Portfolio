import { defineTheme } from "@astryxdesign/core/theme";
import { gothicTheme } from "@astryxdesign/theme-gothic";

const CHALK_SLATE = "#202e40";
const CHALK_SLATE_CARD = "#1b3247";
const CHALK_SLATE_RAISED = "#2b3d51";
const CHALK_WHITE = "#fff9ef";
const CHALK_DUST = "#d3ddea";
const CHALK_DIM = "#abc0d4";
const CHALK_LINE = "rgba(214, 228, 242, 0.19)";
const CHALK_LINE_STRONG = "rgba(238, 241, 234, 0.44)";

export const chalkboardTheme = defineTheme({
  name: "chalkboard",
  extends: gothicTheme,
  typography: {
    scale: { base: 17, ratio: 1.22 },
    body: {
      family: "Inter",
      fallbacks: 'system-ui, sans-serif',
      weight: "normal",
    },
    heading: {
      family: "Inter",
      fallbacks: 'system-ui, sans-serif',
      weight: "normal",
      weights: { 1: "normal", 2: "normal", 3: "normal" },
    },
    code: {
      family: "ui-monospace",
      fallbacks: '"SF Mono", ui-monospace, monospace',
    },
  },
  radius: { base: 4, multiplier: 0.75 },
  tokens: {
    "--color-background-body": CHALK_SLATE,
    "--color-background-surface": CHALK_SLATE,
    "--color-background-card": CHALK_SLATE_CARD,
    "--color-background-muted": CHALK_SLATE_RAISED,
    "--color-background-popover": CHALK_SLATE_RAISED,
    "--color-background-inverted": CHALK_WHITE,
    "--color-overlay": "rgba(11, 22, 35, 0.9)",
    "--color-overlay-hover": "rgba(238, 241, 234, 0.07)",
    "--color-overlay-pressed": "rgba(238, 241, 234, 0.14)",
    "--color-text-primary": CHALK_WHITE,
    "--color-text-secondary": CHALK_DUST,
    "--color-text-disabled": CHALK_DIM,
    "--color-text-accent": "#ffbc8c",
    "--color-on-dark": CHALK_WHITE,
    "--color-on-light": CHALK_SLATE,
    "--color-accent": "#ffbc8c",
    "--color-accent-muted": "rgba(238, 241, 234, 0.16)",
    "--color-on-accent": CHALK_SLATE,
    "--color-neutral": "rgba(238, 241, 234, 0.12)",
    "--color-icon-primary": CHALK_WHITE,
    "--color-icon-secondary": CHALK_DUST,
    "--color-icon-accent": CHALK_WHITE,
    "--color-icon-disabled": CHALK_DIM,
    "--color-border": CHALK_LINE,
    "--color-border-emphasized": CHALK_LINE_STRONG,
    "--color-border-control": CHALK_LINE_STRONG,
    "--border-width": "1.5px",
  },
});
