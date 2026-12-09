// src/theme.js — Byte Forge design tokens (green theme, modelled on alivecreate.com)
// Legacy names (BLUE, AMBER, …) are kept as aliases so pages that still import them
// pick up the new palette automatically. Prefer the GREEN / CORAL names in new code.

export const FONT = "'Poppins', Arial, sans-serif";
export const TEXT_SOFT = "#8a9099";
export const INK_SOFT = "#4a5058";
// ── Core palette ────────────────────────────────────────
export const GREEN = "#237b50";        // primary
export const GREEN_LIGHT = "#3dbb7c";  // accents on dark backgrounds
export const GREEN_DARK = "#1b5e3c";   // hover / pressed
export const GREEN_TINT = "#e8f3ec";   // soft green backgrounds, chips
export const CORAL = "#e36159";        // secondary accent (logo pixels, small highlights)
export const CORAL_LIGHT = "#f08a83";
export const CORAL_DARK = "#c44a43";
export const TEAL = "#2baab1";         // tertiary accent

// ── Neutrals ────────────────────────────────────────────
export const DARK = "#212529";         // header buttons, footer
export const INK = "#212529";          // headings
export const CHARCOAL = "#383f48";
export const TEXT_BODY = "#3b3b3b";
export const TEXT_MUTED = "#5f6670";
export const TEXT_ON_DARK = "rgba(255,255,255,0.82)";
export const TEXT_ON_DARK_SOFT = "rgba(255,255,255,0.62)";
export const BADGE_TEXT = "#9be3bd";
export const BORDER = "#e5e7e6";
export const BORDER_DARK = "rgba(255,255,255,0.14)";
export const BG = "#ffffff";
export const BG_ALT = "#ededed";       // grey section background used on alivecreate

// ── Gradients ───────────────────────────────────────────
export const GRADIENT = "linear-gradient(to left, #285516, #17872c)";         // stats band, CTA band
export const GRADIENT_TOPBAR = "linear-gradient(to left, #237b50, #1b5e3c)";  // header top bar
export const HERO_GRADIENT = "linear-gradient(135deg, #0d2418 0%, #15422b 55%, #1f6b46 130%)";

// ── Shape & shadow ──────────────────────────────────────
export const RADIUS_CARD = 8;
export const SHADOW_CARD = "0 2px 4px rgba(0,0,0,0.05)";
export const SHADOW_CARD_HOVER = "0 14px 34px rgba(0,0,0,0.12)";
export const SHADOW_BTN = "0 6px 16px rgba(35,123,80,0.35)";

// ── Layout ──────────────────────────────────────────────
export const CONTAINER = {
  width: "100%",
  maxWidth: 1200,
  margin: "0 auto",
  padding: "0 24px",
  boxSizing: "border-box",
};

// ── Contact details (single source of truth) ────────────
// Leave phone / whatsapp empty to hide those UI elements.
// whatsapp = digits only with country code, e.g. "919XXXXXXXXX"
export const CONTACT = {
  email: "writetobyteforge@byteforgetechnology.net",
  phone: "",
  whatsapp: "",
  location: "Ahmedabad, Gujarat, India",
};
export const SOCIAL = {
  linkedin: "",
  x: "",
  instagram: "",
  github: "",
};
export const WHATSAPP_URL = CONTACT.whatsapp
  ? `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent("Hello Byte Forge Technology — enquiry from website.")}`
  : "";

// ── Legacy aliases (do not use in new code) ─────────────
export const BLUE = GREEN;
export const BLUE_LIGHT = GREEN_LIGHT;
export const BLUE_DARK = GREEN_DARK;
export const AMBER = CORAL;
export const AMBER_LIGHT = CORAL_LIGHT;
export const AMBER_DARK = CORAL_DARK;
