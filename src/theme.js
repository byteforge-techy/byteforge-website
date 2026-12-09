// src/theme.js — Byte Forge design tokens (blue + amber, clean light enterprise)
// Legacy export names are all kept so Services/About/Portfolio/Blog/Contact keep building.

export const FONT = "'Outfit', Arial, sans-serif";

// ── Brand ───────────────────────────────────────────────
export const BLUE = "#2563eb";
export const BLUE_LIGHT = "#60a5fa";
export const BLUE_DARK = "#1d4ed8";
export const BLUE_TINT = "#eff4ff";
export const AMBER = "#f59e0b";
export const AMBER_LIGHT = "#fbbf24";
export const AMBER_DARK = "#d97706";
export const AMBER_TINT = "#fff7e6";

// ── Neutrals ────────────────────────────────────────────
export const DARK = "#0a0a0a";
export const NAVY = "#0b1220";          // dark contrast sections
export const INK = "#0f172a";
export const INK_SOFT = "#334155";
export const TEXT_BODY = "#475569";
export const TEXT_MUTED = "#64748b";
export const TEXT_SOFT = "#94a3b8";
export const TEXT_ON_DARK = "rgba(255,255,255,0.86)";
export const TEXT_ON_DARK_SOFT = "rgba(255,255,255,0.62)";
export const BADGE_TEXT = "#bfdbfe";
export const BORDER = "#e2e8f0";
export const BORDER_DARK = "rgba(255,255,255,0.12)";
export const BG = "#ffffff";
export const BG_ALT = "#f6f8fc";

// ── Effects ─────────────────────────────────────────────
export const GRADIENT_BLUE = "linear-gradient(135deg, #1d4ed8 0%, #2563eb 55%, #3b82f6 100%)";
export const SHADOW_SM = "0 1px 2px rgba(15,23,42,0.06), 0 1px 3px rgba(15,23,42,0.08)";
export const SHADOW_MD = "0 10px 30px rgba(15,23,42,0.08)";
export const SHADOW_LG = "0 30px 60px -20px rgba(15,23,42,0.25)";
export const SHADOW_BTN = "0 8px 20px rgba(37,99,235,0.30)";

// ── Layout ──────────────────────────────────────────────
export const CONTAINER = {
  width: "100%",
  maxWidth: 1200,
  margin: "0 auto",
  padding: "0 24px",
  boxSizing: "border-box",
};

// ── Contact details (single source of truth) ────────────
// Leave phone / whatsapp / social empty to hide those elements.
export const CONTACT = {
  email: "writetobyteforge@byteforgetechnology.net",
  phone: "",
  whatsapp: "",
  location: "Ahmedabad, India",
};
export const SOCIAL = { linkedin: "", x: "", instagram: "", github: "" };
export const WHATSAPP_URL = CONTACT.whatsapp
  ? `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent("Hello Byte Forge Technology — enquiry from website.")}`
  : "";
