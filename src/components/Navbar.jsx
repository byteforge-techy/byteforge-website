// src/components/Navbar.jsx — with Blog link added
import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import ByteForgeLogo from "../components/ByteForgeLogo";
import { BLUE, DARK, TEXT_MUTED, INK, BORDER, CONTAINER } from "../theme";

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
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  // Highlight Blog tab also when on /blog/:slug
  const isActive = (path) => location.pathname === path || (path === "/blog" && location.pathname.startsWith("/blog/"));

  return (
    <>
      <style>{`
        .nav-link-item { transition: color 0.2s; }
        .nav-link-item:hover { color: ${BLUE} !important; }
        .nav-cta-btn:hover { background: ${BLUE} !important; transform: translateY(-1px); }
        .hamburger-bar { transition: all 0.3s; }
        .mobile-nav-link:hover { color: ${BLUE} !important; }
      `}</style>
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        padding: scrolled ? "12px 0" : "20px 0",
        background: scrolled ? "rgba(255,255,255,0.96)" : "rgba(8,24,43,0.78)",
        backdropFilter: "blur(18px)",
        borderBottom: scrolled ? `1px solid ${BORDER}` : "1px solid rgba(255,255,255,0.10)",
        transition: "all 0.35s ease",
      }}>
        <div style={{ ...CONTAINER, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ cursor: "pointer" }} onClick={() => navigate("/")}>
          <ByteForgeLogo size={34} showText={true} />
        </div>

        <ul style={{ display: "flex", gap: 32, listStyle: "none", margin: 0, padding: 0 }} className="desktop-nav">
          {NAV_LINKS.map(({ label, path }) => (
            <li key={label}
              className="nav-link-item"
              style={{
                cursor: "pointer", fontSize: 14, fontWeight: isActive(path) ? 700 : 500,
                color: isActive(path) ? (scrolled ? BLUE : "#FFFFFF") : (scrolled ? TEXT_MUTED : "#D7E1EE"),
                fontFamily: "'Outfit', sans-serif",
                borderBottom: isActive(path) ? `2px solid ${BLUE}` : "2px solid transparent",
                paddingBottom: 2,
              }}
              onClick={() => navigate(path)}
            >
              {label}
            </li>
          ))}
        </ul>

        <button
          className="nav-cta-btn"
          style={{
            background: BLUE, color: "#fff", border: "none", borderRadius: 8,
            padding: "10px 22px", fontWeight: 700, fontSize: 13, cursor: "pointer",
            fontFamily: "'Outfit', sans-serif", letterSpacing: "0.3px", transition: "all 0.2s",
          }}
          onClick={() => navigate("/contact")}
        >
          Get in Touch
        </button>

        <div style={{ display: "none", flexDirection: "column", gap: 5, cursor: "pointer" }}
          className="hamburger"
          onClick={() => setMenuOpen(!menuOpen)}>
          {[0, 1, 2].map((i) => (
            <div key={i} className="hamburger-bar" style={{
              width: 24, height: 2, background: DARK,
              transform: i === 0 && menuOpen ? "rotate(45deg) translateY(7px)"
                : i === 2 && menuOpen ? "rotate(-45deg) translateY(-7px)" : "none",
              opacity: i === 1 && menuOpen ? 0 : 1,
            }} />
          ))}
        </div>
        </div>
      </nav>

      {menuOpen && (
        <div style={{
          position: "fixed", top: 68, left: 0, right: 0, zIndex: 99,
          background: "rgba(250,250,248,0.97)", backdropFilter: "blur(14px)",
          borderBottom: `1px solid ${BORDER}`, padding: "12px 0 20px",
          display: "flex", flexDirection: "column", gap: 0,
        }}>
          <div style={{ ...CONTAINER }}>
          {NAV_LINKS.map(({ label, path }) => (
            <div key={label}
              className="mobile-nav-link"
              style={{
                padding: "14px 0", fontSize: 16, fontWeight: 600,
                color: isActive(path) ? BLUE : INK,
                borderBottom: `1px solid ${BORDER}`, cursor: "pointer",
                fontFamily: "'Outfit', sans-serif",
              }}
              onClick={() => navigate(path)}
            >
              {label}
            </div>
          ))}
          <button
            style={{
              marginTop: 16, background: DARK, color: "#fff", border: "none",
              borderRadius: 8, padding: "14px", fontWeight: 700, fontSize: 15,
              cursor: "pointer", fontFamily: "'Outfit', sans-serif",
            }}
            onClick={() => navigate("/contact")}
          >
            Get in Touch
          </button>
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .nav-cta-btn { display: none !important; }
          .hamburger { display: flex !important; }
        }
      `}</style>
    </>
  );
}