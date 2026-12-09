// src/components/Navbar.jsx — clean enterprise nav: white, sticky, blue CTA, amber active marker
import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import ByteForgeLogo from "./ByteForgeLogo";
import Icon from "./Icon";
import { BLUE, BLUE_DARK, AMBER, INK, TEXT_BODY, BORDER, CONTAINER, FONT, SHADOW_BTN } from "../theme";

const NAV_LINKS = [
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
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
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
        .nav-link-item { position: relative; transition: color .2s; }
        .nav-link-item:hover { color: ${BLUE} !important; }
        .nav-cta:hover { background: ${BLUE_DARK} !important; transform: translateY(-1px); }
        @media (max-width: 900px) {
          .desktop-nav, .nav-cta { display: none !important; }
          .hamburger { display: flex !important; }
        }
      `}</style>
      <nav style={{
        position: "sticky", top: 0, zIndex: 100, fontFamily: FONT,
        background: scrolled ? "rgba(255,255,255,0.92)" : "#fff",
        backdropFilter: "blur(14px)",
        borderBottom: `1px solid ${scrolled ? BORDER : "transparent"}`,
        transition: "all .25s",
      }}>
        <div style={{ ...CONTAINER, display: "flex", alignItems: "center", justifyContent: "space-between", height: 76 }}>
          <div style={{ cursor: "pointer" }} onClick={() => navigate("/")}>
            <ByteForgeLogo size={52} variant="light" />
          </div>

          <ul className="desktop-nav" style={{ display: "flex", gap: 36, listStyle: "none", margin: 0, padding: 0 }}>
            {NAV_LINKS.map(({ label, path }) => (
              <li key={label} className="nav-link-item" onClick={() => navigate(path)}
                style={{
                  cursor: "pointer", fontSize: 15, fontWeight: isActive(path) ? 600 : 500,
                  color: isActive(path) ? BLUE : INK, padding: "6px 0",
                  borderBottom: `2px solid ${isActive(path) ? AMBER : "transparent"}`,
                }}>
                {label}
              </li>
            ))}
          </ul>

          <button className="nav-cta" onClick={() => navigate("/contact")}
            style={{
              background: BLUE, color: "#fff", border: "none", borderRadius: 10, padding: "12px 22px",
              fontWeight: 600, fontSize: 14, cursor: "pointer", fontFamily: FONT, boxShadow: SHADOW_BTN,
              display: "flex", alignItems: "center", gap: 8, transition: "all .2s",
            }}>
            Start a project <Icon name="arrow" size={16} color="#fff" />
          </button>

          <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}
            style={{ display: "none", flexDirection: "column", gap: 5, cursor: "pointer", padding: 6 }}>
            {[0, 1, 2].map((i) => (
              <div key={i} style={{
                width: 24, height: 2, background: INK, transition: "all .3s",
                transform: i === 0 && menuOpen ? "rotate(45deg) translateY(7px)"
                  : i === 2 && menuOpen ? "rotate(-45deg) translateY(-7px)" : "none",
                opacity: i === 1 && menuOpen ? 0 : 1,
              }} />
            ))}
          </div>
        </div>

        {menuOpen && (
          <div style={{ background: "#fff", borderTop: `1px solid ${BORDER}`, padding: "8px 0 22px" }}>
            <div style={CONTAINER}>
              {NAV_LINKS.map(({ label, path }) => (
                <div key={label} onClick={() => navigate(path)}
                  style={{ padding: "15px 0", fontSize: 16, fontWeight: 600, color: isActive(path) ? BLUE : INK, borderBottom: `1px solid ${BORDER}`, cursor: "pointer" }}>
                  {label}
                </div>
              ))}
              <button onClick={() => navigate("/contact")}
                style={{ marginTop: 18, width: "100%", background: BLUE, color: "#fff", border: "none", borderRadius: 10, padding: 15, fontWeight: 600, fontSize: 15, cursor: "pointer", fontFamily: FONT }}>
                Start a project
              </button>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}
