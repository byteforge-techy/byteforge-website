// src/components/Footer.jsx — dark 4-column footer (alivecreate style)
import { useNavigate } from "react-router-dom";
import ByteForgeLogo from "./ByteForgeLogo";
import Icon from "./Icon";
import WhatsAppFloat from "./WhatsAppFloat";
import { GREEN_LIGHT, DARK, TEXT_ON_DARK_SOFT, BORDER_DARK, CONTAINER, FONT, CONTACT, SOCIAL } from "../theme";

const COMPANY = [
  { label: "Home", path: "/" }, { label: "About", path: "/about" },
  { label: "Portfolio", path: "/portfolio" }, { label: "Blog", path: "/blog" }, { label: "Contact", path: "/contact" },
];
const SERVICES = ["Mobile App Development", "Web Platforms", "Backend & APIs", "Cloud & DevOps", "Healthcare Solutions", "E-Commerce & POS"];
const SOCIAL_ICONS = [["linkedin", "linkedin"], ["instagram", "instagram"], ["github", "github"], ["x", "x"]];

export default function Footer() {
  const navigate = useNavigate();
  const head = { color: "#fff", fontSize: 16, fontWeight: 600, margin: "0 0 18px" };
  const link = { color: TEXT_ON_DARK_SOFT, fontSize: 14, textDecoration: "none", cursor: "pointer", display: "block", marginBottom: 10 };
  return (
    <>
      <style>{`
        .ft-grid { display: grid; grid-template-columns: 1.4fr 1fr 1.2fr 1.3fr; gap: 40px; }
        .ft-link:hover { color: ${GREEN_LIGHT} !important; }
        @media (max-width: 900px) { .ft-grid { grid-template-columns: 1fr 1fr; } }
        @media (max-width: 560px) { .ft-grid { grid-template-columns: 1fr; } }
      `}</style>
      <footer style={{ background: DARK, fontFamily: FONT, color: TEXT_ON_DARK_SOFT }}>
        <div style={{ ...CONTAINER, padding: "64px 24px 40px" }}>
          <div className="ft-grid">
            <div>
              <ByteForgeLogo size={44} variant="dark" />
              <p style={{ fontSize: 14, lineHeight: 1.8, margin: "20px 0" }}>
                We Forge Digital Solutions That Last. Senior-led mobile, web and cloud engineering for healthcare, e-commerce, logistics and enterprise.
              </p>
              <div style={{ display: "flex", gap: 10 }}>
                {SOCIAL_ICONS.filter(([k]) => SOCIAL[k]).map(([k, icon]) => (
                  <a key={k} href={SOCIAL[k]} target="_blank" rel="noopener noreferrer" aria-label={k}
                    style={{ width: 36, height: 36, borderRadius: 6, border: `1px solid ${BORDER_DARK}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Icon name={icon} size={16} color="#fff" />
                  </a>
                ))}
              </div>
            </div>
            <div>
              <h4 style={head}>Company</h4>
              {COMPANY.map((l) => (
                <a key={l.label} className="ft-link" style={link} onClick={() => navigate(l.path)}>{l.label}</a>
              ))}
            </div>
            <div>
              <h4 style={head}>Services</h4>
              {SERVICES.map((s) => (
                <a key={s} className="ft-link" style={link} onClick={() => navigate("/services")}>{s}</a>
              ))}
            </div>
            <div>
              <h4 style={head}>Contact</h4>
              <div style={{ ...link, display: "flex", gap: 10, cursor: "default" }}>
                <Icon name="pin" size={16} color={GREEN_LIGHT} style={{ marginTop: 3 }} /> {CONTACT.location}
              </div>
              <a className="ft-link" href={`mailto:${CONTACT.email}`} style={{ ...link, display: "flex", gap: 10, wordBreak: "break-all" }}>
                <Icon name="mail" size={16} color={GREEN_LIGHT} style={{ marginTop: 3 }} /> {CONTACT.email}
              </a>
              {CONTACT.phone && (
                <a className="ft-link" href={`tel:${CONTACT.phone}`} style={{ ...link, display: "flex", gap: 10 }}>
                  <Icon name="phone" size={16} color={GREEN_LIGHT} style={{ marginTop: 3 }} /> {CONTACT.phone}
                </a>
              )}
            </div>
          </div>
        </div>
        <div style={{ borderTop: `1px solid ${BORDER_DARK}` }}>
          <div style={{ ...CONTAINER, padding: "18px 24px", display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 8, fontSize: 13 }}>
            <span>© {new Date().getFullYear()} Byte Forge Technology. All rights reserved.</span>
            <span>Ahmedabad, India</span>
          </div>
        </div>
      </footer>
      <WhatsAppFloat />
    </>
  );
}
