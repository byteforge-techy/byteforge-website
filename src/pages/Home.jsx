// src/pages/Home.jsx — Byte Forge homepage, alivecreate-style (light, green, Poppins)
// Keeps all API wiring: useContent (get key,field,fallback), usePortfolio
import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Icon from "../components/Icon";
import ByteForgeLogo from "../components/ByteForgeLogo";
import { useContent } from "../hooks/useContent";
import { usePortfolio } from "../hooks/usePortfolio";
import {
  GREEN, GREEN_DARK, GREEN_TINT, CORAL, TEAL, DARK, INK, TEXT_BODY, TEXT_MUTED, BORDER, BG_ALT,
  CONTAINER, FONT, GRADIENT, HERO_GRADIENT, RADIUS_CARD, SHADOW_CARD, SHADOW_CARD_HOVER, SHADOW_BTN,
} from "../theme";

function useReveal() {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setShown(true); io.disconnect(); } }, { threshold: 0.12 });
    io.observe(el); return () => io.disconnect();
  }, []);
  return [ref, shown];
}
function Reveal({ children, delay = 0 }) {
  const [ref, shown] = useReveal();
  return <div ref={ref} style={{ opacity: shown ? 1 : 0, transform: shown ? "none" : "translateY(24px)", transition: `all 0.6s ease ${delay}s` }}>{children}</div>;
}
function Counter({ end, suffix = "" }) {
  const [val, setVal] = useState(0);
  const [ref, shown] = useReveal();
  useEffect(() => {
    if (!shown) return;
    const target = parseInt(end) || 0; let cur = 0;
    const step = Math.max(1, Math.ceil(target / 40));
    const iv = setInterval(() => { cur += step; if (cur >= target) { cur = target; clearInterval(iv); } setVal(cur); }, 28);
    return () => clearInterval(iv);
  }, [shown, end]);
  return <span ref={ref}>{val}{suffix}</span>;
}
function useTyping(words, speed = 90, pause = 1600) {
  const [text, setText] = useState(""); const [i, setI] = useState(0); const [del, setDel] = useState(false);
  useEffect(() => {
    const w = words[i % words.length];
    const t = setTimeout(() => {
      if (!del) { setText(w.slice(0, text.length + 1)); if (text.length + 1 === w.length) setTimeout(() => setDel(true), pause); }
      else { setText(w.slice(0, text.length - 1)); if (text.length - 1 === 0) { setDel(false); setI(i + 1); } }
    }, del ? speed / 2 : speed);
    return () => clearTimeout(t);
  }, [text, del, i]);
  return text;
}

// "Our <b>Services</b>" heading
function Heading({ light, bold, color = INK, align = "center", mb = 12 }) {
  return (
    <h2 style={{ fontFamily: FONT, fontSize: "clamp(28px,3.6vw,40px)", fontWeight: 300, color, textAlign: align, margin: `0 0 ${mb}px`, lineHeight: 1.2 }}>
      {light} <span style={{ fontWeight: 700 }}>{bold}</span>
    </h2>
  );
}
const Bar = ({ color = GREEN, center = true }) => (
  <div style={{ width: 56, height: 3, background: color, borderRadius: 2, margin: center ? "0 auto 24px" : "0 0 24px" }} />
);
const wrap = CONTAINER;

export default function Home() {
  const navigate = useNavigate();
  const { get } = useContent();
  const { items: portfolioItems } = usePortfolio();
  const typed = useTyping(["Mobile Apps", "Web Platforms", ".NET Backends", "Cloud Systems"]);

  const heroBadge = get("Hero", "badge", "Available for new projects — 2026");
  const heroH1 = get("Hero", "headline1", "I Build Apps");
  const heroH2 = get("Hero", "headline2", "That Ship & Scale.");
  const heroSub = get("Hero", "subtitle", "I'm Chintan — a senior engineer with 10+ years and 9+ live apps across healthcare, e-commerce, and enterprise. From Flutter mobile apps to .NET backends and cloud deployment, you work directly with the person building your product.");
  const cta1 = get("Hero", "cta1", "Explore Services →");
  const cta2 = get("Hero", "cta2", "View Our Work");
  const statsProjects = get("Stats", "projects", "9");
  const statsClients = get("Stats", "clients", "10");
  const statsDomains = get("Stats", "domains", "5");
  const statsDelivery = get("Stats", "delivery", "10");
  const aboutTag = get("About", "tagline", "One Senior Engineer. End-to-End Ownership.");
  const aboutBody = get("About", "body", "Byte Forge is led by Chintan — a senior software engineer who's spent 10+ years shipping real products. When you work with Byte Forge, you don't get handed to a junior team. You get a seasoned engineer who handles architecture, development, and deployment personally.");
  const servicesTag = get("Services", "tagline", "From ideation to deployment, I cover every layer of your digital product.");
  const ctaHead = get("CTA", "headline", "Have a Project in Mind?");
  const ctaSub = get("CTA", "subtext", "Tell me about it — I respond personally within 24 hours.");
  const ctaBtn = get("CTA", "btnText", "Start a Conversation →");

  const stats = [
    { icon: "rocket", n: statsProjects, s: "+", l: "Live Apps" },
    { icon: "users", n: statsClients, s: "+", l: "Happy Clients" },
    { icon: "globe", n: statsDomains, s: "", l: "Industry Domains" },
    { icon: "award", n: statsDelivery, s: "+", l: "Years Experience" },
  ];
  const techs = ["Flutter", "Android", ".NET", "React JS", "Angular JS", "Laravel", "AWS"];
  const services = [
    { icon: "smartphone", title: "Mobile App Development", desc: "Native Android and cross-platform Flutter apps that ship to Android, iOS, and web from one codebase.", color: GREEN },
    { icon: "globe", title: "Web Platforms", desc: "Modern, responsive web apps with React and Angular — fast, scalable, and built to last.", color: CORAL },
    { icon: "server", title: "Backend & APIs", desc: "Robust REST APIs and server-side systems in .NET Core and Laravel, designed to scale.", color: TEAL },
    { icon: "cloud", title: "Cloud & DevOps", desc: "AWS deployment, CI/CD pipelines, and infrastructure that keeps your product reliable.", color: GREEN },
    { icon: "activity", title: "Healthcare Solutions", desc: "Diagnostic booking, report tracking, and health apps — a domain I know deeply.", color: CORAL },
    { icon: "cart", title: "E-Commerce & POS", desc: "Shopping platforms, marketplaces, and point-of-sale systems with real-time inventory.", color: TEAL },
  ];
  const why = [
    ["Direct access", "You talk to the engineer building your product — no juniors, no middlemen."],
    ["Domain depth", "Healthcare, e-commerce, logistics and enterprise apps already live in production."],
    ["End-to-end ownership", "Architecture, development, deployment and support handled by one person."],
  ];
  const featured = (portfolioItems && portfolioItems.length ? portfolioItems : []).slice(0, 6);

  const pill = { background: GREEN, color: "#fff", border: "none", borderRadius: 20, padding: "13px 30px", fontWeight: 600, fontSize: 13, textTransform: "uppercase", cursor: "pointer", fontFamily: FONT, boxShadow: SHADOW_BTN };
  const more = { color: GREEN, fontSize: 13, fontWeight: 600, textTransform: "uppercase", cursor: "pointer" };

  return (
    <div style={{ background: "#fff", fontFamily: FONT, overflowX: "hidden", color: TEXT_BODY }}>
      <style>{`
        .svc-card { transition: transform .3s, box-shadow .3s; }
        .svc-card:hover { transform: translateY(-6px); box-shadow: ${SHADOW_CARD_HOVER} !important; }
        .hero-grid { display: grid; grid-template-columns: 1.15fr 0.85fr; gap: 48px; align-items: center; }
        .why-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 56px; align-items: center; }
        @media (max-width: 900px) { .hero-grid, .why-grid { grid-template-columns: 1fr; } .hero-art { display: none !important; } }
        @keyframes blink { 50% { opacity: 0; } }
      `}</style>
      <Navbar />

      {/* ═══════ HERO ═══════ */}
      <section style={{ background: HERO_GRADIENT, color: "#fff", padding: "90px 0 100px" }}>
        <div style={wrap}>
          <div className="hero-grid">
            <div>
              <div style={{ display: "inline-block", background: "rgba(255,255,255,0.12)", border: "1px solid rgba(255,255,255,0.22)", color: "#bdf0d3", fontSize: 13, fontWeight: 500, padding: "6px 16px", borderRadius: 20, marginBottom: 24 }}>● {heroBadge}</div>
              <h1 style={{ fontSize: "clamp(34px,5vw,58px)", fontWeight: 300, lineHeight: 1.15, margin: "0 0 12px" }}>
                {heroH1} <br /><span style={{ fontWeight: 700 }}>{heroH2}</span>
              </h1>
              <div style={{ fontSize: "clamp(18px,2.2vw,24px)", fontWeight: 600, color: "#7fe0ac", minHeight: 36, marginBottom: 20 }}>
                {typed}<span style={{ animation: "blink 1s step-end infinite" }}>|</span>
              </div>
              <p style={{ fontSize: 16, lineHeight: 1.8, color: "rgba(255,255,255,0.82)", maxWidth: 560, margin: "0 0 32px" }}>{heroSub}</p>
              <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
                <button style={{ ...pill, background: "#fff", color: GREEN, boxShadow: "none" }} onClick={() => navigate("/services")}>{cta1}</button>
                <button style={{ ...pill, background: "transparent", border: "1.5px solid #fff", boxShadow: "none" }} onClick={() => navigate("/portfolio")}>{cta2}</button>
              </div>
            </div>
            <div className="hero-art" style={{ display: "flex", justifyContent: "center" }}>
              <div style={{ width: 300, height: 300, borderRadius: "50%", background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.18)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <ByteForgeLogo size={150} showText={false} variant="dark" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════ WHY (grey) ═══════ */}
      <section style={{ background: BG_ALT, padding: "80px 0" }}>
        <div style={wrap}>
          <div className="why-grid">
            <Reveal>
              <Heading light="Why" bold="Byte Forge?" align="left" />
              <Bar center={false} />
              <h3 style={{ fontSize: 20, fontWeight: 600, color: GREEN, margin: "0 0 14px" }}>{aboutTag}</h3>
              <p style={{ fontSize: 15, lineHeight: 1.9, color: TEXT_MUTED, margin: "0 0 24px" }}>{aboutBody}</p>
              <span style={more} onClick={() => navigate("/about")}>View more ›</span>
            </Reveal>
            <Reveal delay={0.1}>
              <div style={{ display: "grid", gap: 16 }}>
                {why.map(([t, d]) => (
                  <div key={t} style={{ background: "#fff", borderRadius: RADIUS_CARD, boxShadow: SHADOW_CARD, borderLeft: `4px solid ${GREEN}`, padding: "20px 24px" }}>
                    <div style={{ fontWeight: 600, color: INK, marginBottom: 4 }}>{t}</div>
                    <div style={{ fontSize: 14, color: TEXT_MUTED, lineHeight: 1.7 }}>{d}</div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ═══════ SERVICES ═══════ */}
      <section style={{ padding: "90px 0" }}>
        <div style={wrap}>
          <Reveal><Heading light="Our" bold="Services" /><Bar /></Reveal>
          <Reveal delay={0.05}><p style={{ textAlign: "center", color: TEXT_MUTED, maxWidth: 620, margin: "0 auto 48px", fontSize: 16 }}>{servicesTag}</p></Reveal>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 24 }}>
            {services.map((s, i) => (
              <Reveal key={s.title} delay={0.04 * i}>
                <div className="svc-card" onClick={() => navigate("/services")}
                  style={{ background: "#fff", borderRadius: RADIUS_CARD, boxShadow: SHADOW_CARD, borderTop: `3px solid ${s.color}`, padding: "32px 26px", textAlign: "center", cursor: "pointer", height: "100%", boxSizing: "border-box" }}>
                  <div style={{ width: 60, height: 60, borderRadius: "50%", background: GREEN_TINT, margin: "0 auto 16px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Icon name={s.icon} size={28} color={s.color} />
                  </div>
                  <h4 style={{ fontSize: 18, fontWeight: 500, color: GREEN, margin: "0 0 12px" }}>{s.title}</h4>
                  <p style={{ fontSize: 14, lineHeight: 1.8, color: TEXT_MUTED, margin: "0 0 16px" }}>{s.desc}</p>
                  <span style={more}>View more ›</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════ STATS BAND ═══════ */}
      <section style={{ background: GRADIENT, color: "#fff", padding: "56px 0" }}>
        <div style={{ ...wrap, display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: 28, textAlign: "center" }}>
          {stats.map((s) => (
            <div key={s.l}>
              <Icon name={s.icon} size={34} color="#fff" stroke={1.4} />
              <div style={{ fontSize: 40, fontWeight: 700, lineHeight: 1.2, marginTop: 8 }}><Counter end={s.n} suffix={s.s} /></div>
              <div style={{ fontSize: 14, textTransform: "uppercase", letterSpacing: "1px", opacity: 0.9 }}>{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ═══════ PORTFOLIO ═══════ */}
      {featured.length > 0 && (
        <section style={{ background: BG_ALT, padding: "90px 0" }}>
          <div style={wrap}>
            <Reveal><Heading light="Apps I've" bold="Shipped" /><Bar /></Reveal>
            <p style={{ textAlign: "center", color: TEXT_MUTED, maxWidth: 600, margin: "0 auto 48px" }}>Real products, used by real people — across healthcare, e-commerce, and enterprise.</p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 24 }}>
              {featured.map((p, i) => (
                <Reveal key={p.id || i} delay={0.05 * i}>
                  <div className="svc-card" onClick={() => navigate("/portfolio")}
                    style={{ background: "#fff", borderRadius: RADIUS_CARD, overflow: "hidden", boxShadow: SHADOW_CARD, cursor: "pointer", height: "100%" }}>
                    <div style={{ height: 140, background: `linear-gradient(135deg, ${p.backgroundColor || DARK}, ${p.accentColor || GREEN})`, display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
                      <span style={{ fontSize: 22, fontWeight: 700, color: "#fff", padding: "0 20px", textAlign: "center" }}>{p.title}</span>
                      {p.tag && <span style={{ position: "absolute", top: 12, right: 12, background: "rgba(255,255,255,0.22)", color: "#fff", fontSize: 11, fontWeight: 600, padding: "4px 12px", borderRadius: 20 }}>{p.tag}</span>}
                    </div>
                    <div style={{ padding: 22 }}>
                      <p style={{ fontSize: 14, lineHeight: 1.7, color: TEXT_MUTED, margin: "0 0 14px", display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical", overflow: "hidden" }}>{p.description}</p>
                      {p.techStack && (
                        <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                          {(Array.isArray(p.techStack) ? p.techStack : String(p.techStack).split(",")).slice(0, 4).map((t) => (
                            <span key={t} style={{ background: GREEN_TINT, color: GREEN_DARK, fontSize: 11, fontWeight: 600, padding: "4px 10px", borderRadius: 12 }}>{String(t).trim()}</span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
            <div style={{ textAlign: "center", marginTop: 36 }}><span style={more} onClick={() => navigate("/portfolio")}>View all work ›</span></div>
          </div>
        </section>
      )}

      {/* ═══════ TECH STACK ═══════ */}
      <section style={{ padding: "70px 0" }}>
        <div style={wrap}>
          <Reveal><Heading light="Technologies We" bold="Work With" /><Bar /></Reveal>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "center" }}>
            {techs.map((t) => (
              <span key={t} style={{ background: "#fff", border: `1px solid ${BORDER}`, borderRadius: 6, padding: "10px 22px", fontWeight: 500, color: INK, boxShadow: SHADOW_CARD }}>{t}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════ CTA / ENQUIRY ═══════ */}
      <section style={{ background: GRADIENT, color: "#fff", padding: "72px 0", textAlign: "center" }}>
        <div style={wrap}>
          <h2 style={{ fontSize: "clamp(26px,3.5vw,38px)", fontWeight: 300, margin: "0 0 12px" }}>
            <span style={{ fontWeight: 700 }}>{ctaHead}</span>
          </h2>
          <p style={{ fontSize: 16, opacity: 0.92, margin: "0 0 28px" }}>{ctaSub}</p>
          <button style={{ ...pill, background: "#fff", color: GREEN, boxShadow: "none" }} onClick={() => navigate("/contact")}>{ctaBtn}</button>
        </div>
      </section>

      <Footer />
    </div>
  );
}
