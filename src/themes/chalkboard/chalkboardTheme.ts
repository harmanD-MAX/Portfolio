import { defineTheme } from "@astryxdesign/core/theme";
import { gothicTheme } from "@astryxdesign/theme-gothic";

const CHALK_SLATE = "#141917";
const CHALK_SLATE_CARD = "#191f1c";
const CHALK_SLATE_RAISED = "#202724";
const CHALK_WHITE = "#eef1ea";
const CHALK_DUST = "#b6bfb6";
const CHALK_DIM = "#6f7a71";
const CHALK_LINE = "rgba(238, 241, 234, 0.24)";
const CHALK_LINE_STRONG = "rgba(238, 241, 234, 0.44)";

export const chalkboardTheme = defineTheme({
  name: "chalkboard",
  extends: gothicTheme,
  typography: {
    scale: { base: 17, ratio: 1.22 },
    body: {
      family: "var(--font-chalk-body)",
      fallbacks: '"Chalkboard SE", "Marker Felt", sans-serif',
      weight: "normal",
    },
    heading: {
      family: "var(--font-chalk-body)",
      fallbacks: '"Chalkboard SE", "Marker Felt", sans-serif',
      weight: "normal",
      weights: { 1: "normal", 2: "normal", 3: "normal" },
    },
    code: {
      family: "var(--font-chalk-code)",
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
    "--color-overlay": "rgba(20, 25, 23, 0.88)",
    "--color-overlay-hover": "rgba(238, 241, 234, 0.07)",
    "--color-overlay-pressed": "rgba(238, 241, 234, 0.14)",
    "--color-text-primary": CHALK_WHITE,
    "--color-text-secondary": CHALK_DUST,
    "--color-text-disabled": CHALK_DIM,
    "--color-text-accent": CHALK_WHITE,
    "--color-on-dark": CHALK_WHITE,
    "--color-on-light": CHALK_SLATE,
    "--color-accent": CHALK_WHITE,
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
  components: {
    "app-shell": {
      base: {
        backgroundColor: CHALK_SLATE,
        backgroundImage:
          "radial-gradient(ellipse at 20% 12%, rgba(238, 241, 234, 0.045), transparent 55%), radial-gradient(ellipse at 82% 68%, rgba(238, 241, 234, 0.03), transparent 50%)",
      },
      "variant:surface": {
        backgroundColor: CHALK_SLATE,
        "--color-text-primary": CHALK_WHITE,
        "--color-text-secondary": CHALK_DUST,
        "--color-text-accent": CHALK_WHITE,
      },
    },
    "app-shell-header": {
      base: {
        borderBottomWidth: "1.5px",
        borderBottomStyle: "dashed",
        borderBottomColor: CHALK_LINE,
      },
      "variant:surface": {
        backgroundColor: "rgba(20, 25, 23, 0.94)",
        "--color-text-primary": CHALK_WHITE,
        "--color-text-secondary": CHALK_DUST,
        "--color-text-accent": CHALK_WHITE,
      },
    },
    card: {
      base: {
        borderWidth: "1.5px",
        borderStyle: "dashed",
        borderColor: CHALK_LINE,
        borderRadius: "var(--radius-element)",
      },
      "variant:default": {
        backgroundColor: CHALK_SLATE_CARD,
        "--color-text-primary": CHALK_WHITE,
        "--color-text-secondary": CHALK_DUST,
        "--color-text-accent": CHALK_WHITE,
      },
      "variant:muted": {
        backgroundColor: CHALK_SLATE_RAISED,
        "--color-text-primary": CHALK_WHITE,
        "--color-text-secondary": CHALK_DUST,
        "--color-text-accent": CHALK_WHITE,
      },
    },
    "clickable-card": {
      base: {
        borderWidth: "1.5px",
        borderStyle: "dashed",
        borderColor: CHALK_LINE,
        borderRadius: "var(--radius-element)",
        ":hover": {
          borderColor: CHALK_LINE_STRONG,
        },
      },
      "variant:default": {
        backgroundColor: CHALK_SLATE_CARD,
        "--color-text-primary": CHALK_WHITE,
        "--color-text-secondary": CHALK_DUST,
        "--color-text-accent": CHALK_WHITE,
      },
    },
    divider: {
      base: {
        borderTopStyle: "dashed",
        borderTopWidth: "1.5px",
        borderTopColor: CHALK_LINE,
        borderInlineStartStyle: "dashed",
        borderInlineStartColor: CHALK_LINE,
      },
    },
    button: {
      base: {
        borderRadius: "var(--radius-element)",
      },
      "variant:secondary": {
        borderWidth: "1.5px",
        borderStyle: "dashed",
        borderColor: CHALK_LINE_STRONG,
      },
    },
    token: {
      base: {
        borderWidth: "1px",
        borderStyle: "dashed",
        borderColor: CHALK_LINE,
      },
    },
    badge: {
      base: {
        borderWidth: "1px",
        borderStyle: "dashed",
      },
    },
    "text-input": {
      base: {
        borderWidth: "1.5px",
        borderStyle: "dashed",
        borderColor: CHALK_LINE_STRONG,
      },
    },
    "text-area": {
      base: {
        borderWidth: "1.5px",
        borderStyle: "dashed",
        borderColor: CHALK_LINE_STRONG,
      },
    },
    "top-nav-heading": {
      base: {
        fontFamily: 'var(--font-chalk-display), "Chalkboard SE", cursive, serif',
        letterSpacing: "0.02em",
      },
    },
    text: {
      "type:display-1": {
        fontFamily: 'var(--font-chalk-display), "Chalkboard SE", cursive, serif',
        fontWeight: "400",
        letterSpacing: "0.015em",
      },
      "type:display-2": {
        fontFamily: 'var(--font-chalk-display), "Chalkboard SE", cursive, serif',
        fontWeight: "400",
        letterSpacing: "0.015em",
      },
      "type:display-3": {
        fontFamily: 'var(--font-chalk-display), "Chalkboard SE", cursive, serif',
        fontWeight: "400",
        letterSpacing: "0.015em",
      },
    },
  },
});
