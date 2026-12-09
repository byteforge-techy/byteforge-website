// src/components/Navbar.jsx — alivecreate-style: green top bar + white sticky nav + "Enquire Now" pill
import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import ByteForgeLogo from "./ByteForgeLogo";
import Icon from "./Icon";
import { GREEN, GREEN_DARK, DARK, INK, TEXT_BODY, BORDER, CONTAINER, FONT, GRADIENT_TOPBAR, CONTACT } from "../theme";

const NAV_LINKS = [
  { label: "Home", path: "/" },
  { label: "Services", path: "/services" },
  { label: "About", path: "/about" },
  { label: "Portfolio", path: "/portfolio" },
  { label: "Blog", path: "/blog" },
  { label: "Contact", path: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const isActive = (path) =>
    location.pathname === path || (path === "/blog" && location.pathname.startsWith("/blog/"));

  return (
    <>
      <style>{`
        .nav-link-item { transition: color 0.2s; }
        .nav-link-item:hover { color: ${GREEN} !important; }
        .enq-btn:hover { background: ${GREEN_DARK} !important; }
        .mobile-nav-link:hover { color: ${GREEN} !important; }
        @media (max-width: 900px) {
          .desktop-nav, .enq-btn, .topbar-mail { display: none !important; }
          .hamburger { display: flex !important; }
        }
      `}</style>

      {/* Top bar */}
      <div style={{ background: GRADIENT_TOPBAR, color: "#fff", fontFamily: FONT, fontSize: 13 }}>
        <div style={{ ...CONTAINER, display: "flex", justifyContent: "space-between", alignItems: "center", minHeight: 38, gap: 16, flexWrap: "wrap" }}>
          <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <Icon name="pin" size={14} color="#fff" /> {CONTACT.location}
          </span>
          <span className="topbar-mail" style={{ display: "flex", alignItems: "center", gap: 18 }}>
            {CONTACT.phone && (
              <a href={`tel:${CONTACT.phone}`} style={{ color: "#fff", textDecoration: "none", display: "flex", alignItems: "center", gap: 6 }}>
                <Icon name="phone" size={14} color="#fff" /> {CONTACT.phone}
              </a>
            )}
            <a href={`mailto:${CONTACT.email}`} style={{ color: "#fff", textDecoration: "none", display: "flex", alignItems: "center", gap: 6 }}>
              <Icon name="mail" size={14} color="#fff" /> {CONTACT.email}
            </a>
          </span>
        </div>
      </div>

      {/* Main nav */}
      <nav style={{
        position: "sticky", top: 0, zIndex: 100, background: "#fff", fontFamily: FONT,
        borderBottom: `1px solid ${BORDER}`,
        boxShadow: scrolled ? "0 4px 18px rgba(0,0,0,0.08)" : "none",
        transition: "box-shadow 0.3s",
      }}>
        <div style={{ ...CONTAINER, display: "flex", alignItems: "center", justifyContent: "space-between", height: 76 }}>
          <div style={{ cursor: "pointer" }} onClick={() => navigate("/")}>
            <ByteForgeLogo size={54} variant="light" />
          </div>

          <ul className="desktop-nav" style={{ display: "flex", gap: 30, listStyle: "none", margin: 0, padding: 0 }}>
            {NAV_LINKS.map(({ label, path }) => (
              <li key={label} className="nav-link-item" onClick={() => navigate(path)}
                style={{
                  cursor: "pointer", fontSize: 14, fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.3px",
                  color: isActive(path) ? GREEN : TEXT_BODY,
                  borderBottom: isActive(path) ? `2px solid ${GREEN}` : "2px solid transparent",
                  paddingBottom: 3,
                }}>
                {label}
              </li>
            ))}
          </ul>

          <button className="enq-btn" onClick={() => navigate("/contact")}
            style={{
              background: GREEN, color: "#fff", border: "none", borderRadius: 20, padding: "10px 24px",
              fontWeight: 600, fontSize: 13, textTransform: "uppercase", cursor: "pointer",
              fontFamily: FONT, transition: "background 0.2s",
            }}>
            Enquire Now
          </button>

          <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}
            style={{ display: "none", flexDirection: "column", gap: 5, cursor: "pointer", padding: 6 }}>
            {[0, 1, 2].map((i) => (
              <div key={i} style={{
                width: 24, height: 2, background: DARK, transition: "all 0.3s",
                transform: i === 0 && menuOpen ? "rotate(45deg) translateY(7px)"
                  : i === 2 && menuOpen ? "rotate(-45deg) translateY(-7px)" : "none",
                opacity: i === 1 && menuOpen ? 0 : 1,
              }} />
            ))}
          </div>
        </div>

        {menuOpen && (
          <div style={{ background: "#fff", borderTop: `1px solid ${BORDER}`, padding: "8px 0 20px" }}>
            <div style={CONTAINER}>
              {NAV_LINKS.map(({ label, path }) => (
                <div key={label} className="mobile-nav-link" onClick={() => navigate(path)}
                  style={{
                    padding: "14px 0", fontSize: 15, fontWeight: 500, textTransform: "uppercase",
                    color: isActive(path) ? GREEN : INK, borderBottom: `1px solid ${BORDER}`, cursor: "pointer",
                  }}>
                  {label}
                </div>
              ))}
              <button onClick={() => navigate("/contact")}
                style={{
                  marginTop: 16, width: "100%", background: GREEN, color: "#fff", border: "none", borderRadius: 20,
                  padding: 14, fontWeight: 600, fontSize: 14, textTransform: "uppercase", cursor: "pointer", fontFamily: FONT,
                }}>
                Enquire Now
              </button>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}
