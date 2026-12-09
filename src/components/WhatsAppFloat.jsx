// src/components/WhatsAppFloat.jsx — floating "Get Quote" tab + WhatsApp button (alivecreate style)
// WhatsApp shows only when CONTACT.whatsapp is set in theme.js. Get Quote always shows.
import { useNavigate } from "react-router-dom";
import Icon from "./Icon";
import { BLUE, BLUE_DARK, AMBER, NAVY, FONT, WHATSAPP_URL } from "../theme";

export default function WhatsAppFloat() {
  const navigate = useNavigate();
  return (
    <>
      <style>{`
        @keyframes waPulse { 0% { box-shadow: 0 0 0 0 rgba(37,211,102,.55); } 70% { box-shadow: 0 0 0 16px rgba(37,211,102,0); } 100% { box-shadow: 0 0 0 0 rgba(37,211,102,0); } }
        .quote-tab:hover { background: ${BLUE_DARK} !important; }
        .wa-btn:hover { transform: scale(1.08); }
        .mob-bar { display: none; }
        @media (max-width: 700px) {
          .quote-tab { display: none !important; }
          .wa-btn { display: none !important; }
          .mob-bar { display: flex; }
          body { padding-bottom: 60px; }
        }
      `}</style>

      {/* vertical Get Quote tab on the right edge (desktop) */}
      <button className="quote-tab" onClick={() => navigate("/contact")} aria-label="Get a quote"
        style={{
          position: "fixed", right: 0, top: "50%", zIndex: 90, background: BLUE, color: "#fff", border: "none",
          borderRadius: "10px 0 0 10px", padding: "16px 12px", cursor: "pointer", fontFamily: FONT, fontWeight: 700,
          fontSize: 14, letterSpacing: "1px", writingMode: "vertical-rl", transform: "translateY(-50%) rotate(180deg)",
          boxShadow: "-4px 6px 20px rgba(37,99,235,0.35)", borderLeft: `3px solid ${AMBER}`, transition: "background .2s",
        }}>
        GET QUOTE
      </button>

      {/* WhatsApp circle (desktop) */}
      {WHATSAPP_URL && (
        <a className="wa-btn" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp"
          style={{
            position: "fixed", right: 22, bottom: 22, zIndex: 90, width: 58, height: 58, borderRadius: "50%",
            background: "#25d366", display: "flex", alignItems: "center", justifyContent: "center",
            animation: "waPulse 2.2s infinite", transition: "transform .2s",
          }}>
          <WaIcon size={32} />
        </a>
      )}

      {/* mobile bottom bar */}
      <div className="mob-bar" style={{ position: "fixed", left: 0, right: 0, bottom: 0, zIndex: 90, boxShadow: "0 -4px 18px rgba(0,0,0,0.15)", fontFamily: FONT }}>
        <button onClick={() => navigate("/contact")}
          style={{ flex: 1, background: BLUE, color: "#fff", border: "none", padding: "16px 0", fontWeight: 700, fontSize: 14, fontFamily: FONT, display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
          <Icon name="mail" size={18} color="#fff" /> Get Quote
        </button>
        {WHATSAPP_URL && (
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer"
            style={{ flex: 1, background: "#25d366", color: "#fff", textDecoration: "none", padding: "16px 0", fontWeight: 700, fontSize: 14, display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
            <WaIcon size={20} /> WhatsApp Now
          </a>
        )}
      </div>
    </>
  );
}

function WaIcon({ size }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="#fff" aria-hidden="true">
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.14-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35zM12.05 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.89 6.99c0 5.45-4.44 9.88-9.88 9.88zM20.52 3.45A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.69 1.45h.01c6.55 0 11.89-5.34 11.89-11.89 0-3.18-1.24-6.17-3.48-8.41z" />
    </svg>
  );
}
