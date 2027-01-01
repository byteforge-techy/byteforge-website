// src/components/Footer.jsx — dark enterprise footer (blue + amber)
import { useNavigate } from "react-router-dom";
import ByteForgeLogo from "./ByteForgeLogo";
import Icon from "./Icon";
import WhatsAppFloat from "./WhatsAppFloat";
import { BLUE_LIGHT, AMBER, DARK, TEXT_ON_DARK_SOFT, BORDER_DARK, CONTAINER, FONT, CONTACT, SOCIAL } from "../theme";

const COMPANY = [
  { label: "Home", path: "/" }, { label: "About", path: "/about" },
  { label: "Portfolio", path: "/portfolio" }, { label: "Blog", path: "/blog" }, { label: "Contact", path: "/contact" },
];
const SERVICES = ["Mobile applications", "Web platforms", "Backend & APIs", "Cloud & DevOps", "Healthcare solutions", "E-commerce & POS"];
const SOCIALS = ["linkedin", "instagram", "github", "x"];

// Static pages in /public (plain <a href>, not React Router routes)
const LEGAL = [
  { label: "Privacy Policy", href: "/policies.html#privacy" },
  { label: "Terms & Conditions", href: "/policies.html#terms" },
  { label: "Refund & Cancellation", href: "/policies.html#refund" },
  { label: "Delivery Policy", href: "/policies.html#delivery" },
];

export default function Footer() {
  const navigate = useNavigate();
  const head = { color: "#fff", fontSize: 15, fontWeight: 600, margin: "0 0 20px", letterSpacing: "0.3px" };
  const link = { color: TEXT_ON_DARK_SOFT, fontSize: 14.5, textDecoration: "none", cursor: "pointer", display: "block", marginBottom: 12 };
  return (
    <>
      <style>{`
        .ft-grid { display: grid; grid-template-columns: 1.5fr 1fr 1.2fr 1.4fr; gap: 48px; }
        .ft-link:hover { color: ${BLUE_LIGHT} !important; }
        .ft-legal { display: flex; flex-wrap: wrap; gap: 6px 18px; }
        @media (max-width: 900px) { .ft-grid { grid-template-columns: 1fr 1fr; } }
        @media (max-width: 560px) { .ft-grid { grid-template-columns: 1fr; } }
      `}</style>
      <footer style={{ background: DARK, fontFamily: FONT, color: TEXT_ON_DARK_SOFT, borderTop: `3px solid ${AMBER}` }}>
        <div style={{ ...CONTAINER, padding: "72px 24px 44px" }}>
          <div className="ft-grid">
            <div>
              <ByteForgeLogo size={52} variant="dark" />
              <p style={{ fontSize: 14.5, lineHeight: 1.8, margin: "22px 0" }}>
                We Forge Digital Solutions That Last. Senior-led mobile, web and cloud engineering, delivered to clients worldwide.
              </p>
              <div style={{ display: "flex", gap: 10 }}>
                {SOCIALS.filter((k) => SOCIAL[k]).map((k) => (
                  <a key={k} href={SOCIAL[k]} target="_blank" rel="noopener noreferrer" aria-label={k}
                    style={{ width: 38, height: 38, borderRadius: 10, border: `1px solid ${BORDER_DARK}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Icon name={k} size={17} color="#fff" />
                  </a>
                ))}
              </div>
            </div>
            <div>
              <h4 style={head}>Company</h4>
              {COMPANY.map((l) => <a key={l.label} className="ft-link" style={link} onClick={() => navigate(l.path)}>{l.label}</a>)}
              <h4 style={{ ...head, margin: "28px 0 16px" }}>Products</h4>
              <a className="ft-link" style={link} href="/bill-easy.html">Bill Easy – GST billing app</a>
            </div>
            <div>
              <h4 style={head}>Services</h4>
              {SERVICES.map((s) => <a key={s} className="ft-link" style={link} onClick={() => navigate("/services")}>{s}</a>)}
            </div>
            <div>
              <h4 style={head}>Get in touch</h4>
              <div style={{ ...link, display: "flex", gap: 10, cursor: "default" }}>
                <Icon name="pin" size={17} color={AMBER} style={{ marginTop: 3 }} /> {CONTACT.location}
              </div>
              <a className="ft-link" href={`mailto:${CONTACT.email}`} style={{ ...link, display: "flex", gap: 10, wordBreak: "break-all" }}>
                <Icon name="mail" size={17} color={AMBER} style={{ marginTop: 3 }} /> {CONTACT.email}
              </a>
              {CONTACT.phone && (
                <a className="ft-link" href={`tel:${CONTACT.phone}`} style={{ ...link, display: "flex", gap: 10 }}>
                  <Icon name="phone" size={17} color={AMBER} style={{ marginTop: 3 }} /> {CONTACT.phone}
                </a>
              )}
            </div>
          </div>
        </div>
        <div style={{ borderTop: `1px solid ${BORDER_DARK}` }}>
          <div style={{ ...CONTAINER, padding: "20px 24px", display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 8, fontSize: 13 }}>
            <span>© {new Date().getFullYear()} Byte Forge Technology. All rights reserved.</span>
            <nav className="ft-legal" aria-label="Legal">
              {LEGAL.map((l) => (
                <a key={l.label} className="ft-link" href={l.href} style={{ color: TEXT_ON_DARK_SOFT, textDecoration: "none" }}>{l.label}</a>
              ))}
            </nav>
          </div>
        </div>
      </footer>
      <WhatsAppFloat />
    </>
  );
}