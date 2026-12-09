// src/pages/Home.jsx — Byte Forge homepage: clean light enterprise, blue + amber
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
  BLUE, BLUE_DARK, BLUE_TINT, BLUE_LIGHT, AMBER, AMBER_TINT, AMBER_DARK, NAVY, INK, TEXT_BODY, TEXT_MUTED,
  BORDER, BG_ALT, INK_SOFT, CONTAINER, FONT, GRADIENT_BLUE, SHADOW_SM, SHADOW_MD, SHADOW_LG, SHADOW_BTN,
} from "../theme";

function useReveal() {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setShown(true); io.disconnect(); } }, { threshold: 0.1 });
    io.observe(el); return () => io.disconnect();
  }, []);
  return [ref, shown];
}
function Reveal({ children, delay = 0, style }) {
  const [ref, shown] = useReveal();
  return <div ref={ref} style={{ opacity: shown ? 1 : 0, transform: shown ? "none" : "translateY(22px)", transition: `all .6s ease ${delay}s`, ...style }}>{children}</div>;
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

const Eyebrow = ({ children, color = BLUE }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 13, fontWeight: 600, letterSpacing: "1.8px", textTransform: "uppercase", color, marginBottom: 16 }}>
    <span style={{ width: 26, height: 2, background: AMBER, display: "inline-block" }} />{children}
  </div>
);
const H2 = ({ children, color = INK, style }) => (
  <h2 style={{ fontFamily: FONT, fontSize: "clamp(30px,4vw,46px)", fontWeight: 700, letterSpacing: "-1px", lineHeight: 1.12, color, margin: "0 0 16px", ...style }}>{children}</h2>
);
const wrap = CONTAINER;

export default function Home() {
  const navigate = useNavigate();
  const { get } = useContent();
  const { items: portfolioItems } = usePortfolio();

  const heroBadge = get("Hero", "badge", "Available for new projects — 2026");
  const heroH1 = get("Hero", "headline1", "I Build Apps");
  const heroH2 = get("Hero", "headline2", "That Ship & Scale.");
  const heroSub = get("Hero", "subtitle", "I'm Chintan — a senior engineer with 10+ years and 9+ live apps across healthcare, e-commerce, and enterprise. From Flutter mobile apps to .NET backends and cloud deployment, you work directly with the person building your product.");
  const cta1 = get("Hero", "cta1", "Explore Services");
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
  const ctaBtn = get("CTA", "btnText", "Start a Conversation");

  const stats = [
    { n: statsProjects, s: "+", l: "Live apps in production" },
    { n: statsClients, s: "+", l: "Clients served" },
    { n: statsDomains, s: "", l: "Industry domains" },
    { n: statsDelivery, s: "+", l: "Years of engineering" },
  ];
  const industries = [
    { icon: "activity", t: "Healthcare", d: "Diagnostic booking, report tracking, sales & logistics for medical companies." },
    { icon: "cart", t: "E-commerce & Retail", d: "Storefronts, marketplaces and restaurant POS with real-time inventory." },
    { icon: "server", t: "Logistics", d: "Dispatch, tracking and field-sales systems that keep goods moving." },
    { icon: "users", t: "Enterprise", d: "Task management, support desks and team tools built for scale." },
  ];
  const services = [
    { icon: "smartphone", t: "Mobile applications", d: "Native Android and cross-platform Flutter apps that ship to Android, iOS and web from one codebase." },
    { icon: "globe", t: "Web platforms", d: "Fast, responsive React and Angular products, built to last and easy to grow." },
    { icon: "server", t: "Backend & APIs", d: "Secure .NET Core and Laravel services designed to scale with your users." },
    { icon: "cloud", t: "Cloud & DevOps", d: "AWS deployment, CI/CD pipelines and infrastructure that keeps you reliable." },
    { icon: "code", t: "Enterprise software", d: "Custom internal tools and workflows that replace spreadsheets and manual work." },
    { icon: "target", t: "Product consulting", d: "Architecture reviews, tech choices and roadmaps from someone who has shipped it." },
  ];
  const process = [
    ["01", "Discover", "We align on goals, users and scope in a focused call."],
    ["02", "Design", "Architecture and UX agreed before a line of code is written."],
    ["03", "Build", "Short iterations with working builds you can test each week."],
    ["04", "Launch & support", "Deployment, monitoring and ongoing improvements."],
  ];
  const techs = ["Flutter", "Android", ".NET Core", "React JS", "Angular JS", "Laravel", "AWS", "SQL Server", "MySQL"];
  const liveApps = ["Valware", "MDRC Sales & Logistics", "Modern Diagnostic", "Beneve"];
  const featured = (portfolioItems && portfolioItems.length ? portfolioItems : []).slice(0, 6);

  const btnPrimary = { background: BLUE, color: "#fff", border: "none", borderRadius: 12, padding: "15px 28px", fontWeight: 600, fontSize: 15, cursor: "pointer", fontFamily: FONT, boxShadow: SHADOW_BTN, display: "inline-flex", alignItems: "center", gap: 10 };
  const btnGhost = { background: "#fff", color: INK, border: `1.5px solid ${BORDER}`, borderRadius: 12, padding: "15px 28px", fontWeight: 600, fontSize: 15, cursor: "pointer", fontFamily: FONT, display: "inline-flex", alignItems: "center", gap: 10 };

  return (
    <div style={{ background: "#fff", fontFamily: FONT, overflowX: "hidden", color: TEXT_BODY }}>
      <style>{`
        .hero-grid { display: grid; grid-template-columns: 1.05fr 0.95fr; gap: 56px; align-items: center; }
        .two-col { display: grid; grid-template-columns: 1fr 1fr; gap: 64px; align-items: center; }
        .lift { transition: transform .3s, box-shadow .3s, border-color .3s; }
        .lift:hover { transform: translateY(-6px); box-shadow: ${SHADOW_MD}; border-color: ${BLUE} !important; }
        .step-line { position: absolute; top: 22px; left: 56px; right: -24px; height: 2px; background: ${BORDER}; }
        @media (max-width: 900px) { .hero-grid, .two-col { grid-template-columns: 1fr; gap: 40px; } .step-line { display: none; } .float-card { display: none !important; } .stat-cell { border-left: none !important; } }
        @keyframes pulse { 0%,100% { box-shadow: 0 0 0 0 rgba(34,197,94,.5); } 50% { box-shadow: 0 0 0 6px rgba(34,197,94,0); } }
        @keyframes floaty { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }
      `}</style>
      <Navbar />

      {/* ═══════ HERO ═══════ */}
      <section style={{ position: "relative", padding: "72px 0 120px", background: `radial-gradient(900px 500px at 85% -10%, ${BLUE_TINT}, transparent 70%), #fff`, overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: `linear-gradient(${BORDER} 1px, transparent 1px), linear-gradient(90deg, ${BORDER} 1px, transparent 1px)`, backgroundSize: "64px 64px", opacity: 0.45, maskImage: "linear-gradient(to bottom, #000 0%, transparent 85%)", WebkitMaskImage: "linear-gradient(to bottom, #000 0%, transparent 85%)" }} />
        <div style={{ ...wrap, position: "relative" }}>
          <div className="hero-grid">
            <div>
              <div style={{ display: "inline-flex", alignItems: "center", gap: 10, background: BLUE_TINT, color: BLUE_DARK, fontSize: 13, fontWeight: 600, padding: "7px 16px", borderRadius: 30, marginBottom: 26, border: `1px solid #dbe6ff` }}>
                <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#22c55e", animation: "pulse 2s infinite" }} />{heroBadge}
              </div>
              <h1 style={{ fontSize: "clamp(38px,5.4vw,64px)", fontWeight: 800, lineHeight: 1.05, letterSpacing: "-2px", color: INK, margin: "0 0 22px" }}>
                {heroH1}<br /><span style={{ color: BLUE }}>{heroH2}</span>
              </h1>
              <p style={{ fontSize: 18, lineHeight: 1.75, color: TEXT_BODY, maxWidth: 540, margin: "0 0 34px" }}>{heroSub}</p>
              <div style={{ display: "flex", gap: 14, flexWrap: "wrap", marginBottom: 40 }}>
                <button style={btnPrimary} onClick={() => navigate("/services")}>{cta1} <Icon name="arrow" size={18} color="#fff" /></button>
                <button style={btnGhost} onClick={() => navigate("/portfolio")}>{cta2}</button>
              </div>
              <div style={{ display: "flex", gap: 28, flexWrap: "wrap", fontSize: 14, color: TEXT_MUTED, fontWeight: 500 }}>
                {["Senior-led, no juniors", "Direct access to the engineer", "Delivering worldwide"].map((t) => (
                  <span key={t} style={{ display: "flex", alignItems: "center", gap: 8 }}><span style={{ color: AMBER_DARK, fontWeight: 800 }}>✓</span>{t}</span>
                ))}
              </div>
            </div>

            {/* product visual */}
            <div style={{ position: "relative", minHeight: 440 }}>
              <div style={{ background: "#fff", border: `1px solid ${BORDER}`, borderRadius: 20, boxShadow: SHADOW_LG, overflow: "hidden" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 7, padding: "14px 18px", borderBottom: `1px solid ${BORDER}`, background: BG_ALT }}>
                  {["#ff5f57", "#febc2e", "#28c840"].map((c) => <span key={c} style={{ width: 11, height: 11, borderRadius: "50%", background: c }} />)}
                  <span style={{ marginLeft: 12, fontSize: 12.5, color: TEXT_MUTED, fontWeight: 500 }}>byteforge / production</span>
                </div>
                <div style={{ padding: 22 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                    <span style={{ fontWeight: 700, color: INK, fontSize: 16 }}>Live applications</span>
                    <span style={{ fontSize: 12, color: BLUE_DARK, background: BLUE_TINT, padding: "4px 10px", borderRadius: 20, fontWeight: 600 }}>9 deployed</span>
                  </div>
                  {liveApps.map((a, i) => (
                    <div key={a} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "13px 14px", borderRadius: 12, border: `1px solid ${BORDER}`, marginBottom: 10, background: i === 0 ? BLUE_TINT : "#fff" }}>
                      <span style={{ display: "flex", alignItems: "center", gap: 12, fontWeight: 600, color: INK, fontSize: 14.5 }}>
                        <span style={{ width: 32, height: 32, borderRadius: 9, background: i % 2 ? AMBER_TINT : "#e6eeff", color: i % 2 ? AMBER_DARK : BLUE, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800 }}>{a[0]}</span>{a}
                      </span>
                      <span style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12.5, color: "#15803d", fontWeight: 600 }}><span style={{ width: 7, height: 7, borderRadius: "50%", background: "#22c55e" }} />Live</span>
                    </div>
                  ))}
                  <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 6 }}>
                    {["Flutter", ".NET", "React", "AWS"].map((t) => <span key={t} style={{ fontSize: 12, fontWeight: 600, padding: "5px 12px", borderRadius: 20, background: BG_ALT, color: INK_SOFT }}>{t}</span>)}
                  </div>
                </div>
              </div>
              <div className="float-card" style={{ position: "absolute", left: -26, bottom: -76, background: NAVY, color: "#fff", borderRadius: 16, padding: "16px 20px", boxShadow: SHADOW_LG, animation: "floaty 5s ease-in-out infinite" }}>
                <div style={{ fontSize: 30, fontWeight: 800, lineHeight: 1 }}>{statsDelivery}+</div>
                <div style={{ fontSize: 12.5, opacity: 0.75, marginTop: 4 }}>years shipping software</div>
              </div>
              <div className="float-card" style={{ position: "absolute", right: -14, top: -22, background: "#fff", border: `1px solid ${BORDER}`, borderRadius: 16, padding: "12px 16px", boxShadow: SHADOW_MD, display: "flex", alignItems: "center", gap: 12, animation: "floaty 6s ease-in-out infinite .6s" }}>
                <ByteForgeLogo size={34} showText={false} variant="light" />
                <div><div style={{ fontWeight: 700, color: INK, fontSize: 13.5 }}>Senior-led</div><div style={{ fontSize: 12, color: TEXT_MUTED }}>No middlemen</div></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════ STATS ═══════ */}
      <section style={{ borderTop: `1px solid ${BORDER}`, borderBottom: `1px solid ${BORDER}`, background: "#fff" }}>
        <div style={{ ...wrap, display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(150px,1fr))" }}>
          {stats.map((s, i) => (
            <div key={s.l} className="stat-cell" style={{ padding: "34px 16px", textAlign: "center", borderLeft: i ? `1px solid ${BORDER}` : "none" }}>
              <div style={{ fontSize: 44, fontWeight: 800, color: INK, letterSpacing: "-1.5px", lineHeight: 1 }}><span style={{ color: BLUE }}><Counter end={s.n} suffix={s.s} /></span></div>
              <div style={{ fontSize: 14, color: TEXT_MUTED, marginTop: 8, fontWeight: 500 }}>{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ═══════ INDUSTRIES ═══════ */}
      <section style={{ padding: "100px 0 40px" }}>
        <div style={wrap}>
          <Reveal><Eyebrow>Industries</Eyebrow><H2>Deep domain knowledge,<br />not just code.</H2>
            <p style={{ fontSize: 17, lineHeight: 1.75, maxWidth: 620, margin: "0 0 48px" }}>Products already live in the sectors where reliability matters most — so you start with experience, not a learning curve.</p></Reveal>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))", gap: 20 }}>
            {industries.map((x, i) => (
              <Reveal key={x.t} delay={0.05 * i}>
                <div className="lift" style={{ border: `1px solid ${BORDER}`, borderRadius: 16, padding: 28, height: "100%", boxSizing: "border-box", background: "#fff" }}>
                  <div style={{ width: 52, height: 52, borderRadius: 14, background: BLUE_TINT, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 20 }}><Icon name={x.icon} size={26} color={BLUE} /></div>
                  <h3 style={{ fontSize: 20, fontWeight: 700, color: INK, margin: "0 0 10px" }}>{x.t}</h3>
                  <p style={{ fontSize: 15, lineHeight: 1.7, margin: 0 }}>{x.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════ CAPABILITIES ═══════ */}
      <section style={{ padding: "80px 0 100px" }}>
        <div style={wrap}>
          <Reveal><Eyebrow>Capabilities</Eyebrow><H2>The right expertise at every layer.</H2>
            <p style={{ fontSize: 17, lineHeight: 1.75, maxWidth: 620, margin: "0 0 48px" }}>{servicesTag}</p></Reveal>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(320px,1fr))", gap: 20 }}>
            {services.map((s, i) => (
              <Reveal key={s.t} delay={0.04 * i}>
                <div className="lift" onClick={() => navigate("/services")} style={{ cursor: "pointer", background: BG_ALT, border: `1px solid ${BORDER}`, borderRadius: 16, padding: 30, height: "100%", boxSizing: "border-box" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 22 }}>
                    <Icon name={s.icon} size={30} color={BLUE} />
                    <span style={{ fontSize: 13, fontWeight: 700, color: AMBER_DARK }}>0{i + 1}</span>
                  </div>
                  <h3 style={{ fontSize: 20, fontWeight: 700, color: INK, margin: "0 0 10px" }}>{s.t}</h3>
                  <p style={{ fontSize: 15, lineHeight: 1.7, margin: "0 0 18px" }}>{s.d}</p>
                  <span style={{ color: BLUE, fontWeight: 600, fontSize: 14, display: "inline-flex", alignItems: "center", gap: 6 }}>Learn more <Icon name="arrow" size={15} color={BLUE} /></span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════ WHY DIRECT (dark contrast) ═══════ */}
      <section style={{ background: NAVY, color: "#fff", padding: "100px 0", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: -160, right: -120, width: 520, height: 520, borderRadius: "50%", background: `radial-gradient(circle, ${BLUE}55, transparent 70%)` }} />
        <div style={{ ...wrap, position: "relative" }}>
          <div className="two-col">
            <Reveal>
              <Eyebrow color={BLUE_LIGHT}>Why Byte Forge</Eyebrow>
              <H2 color="#fff">{aboutTag}</H2>
              <p style={{ fontSize: 17, lineHeight: 1.85, color: "rgba(255,255,255,0.78)", margin: "0 0 30px" }}>{aboutBody}</p>
              <button style={{ ...btnPrimary, background: AMBER, color: NAVY, boxShadow: "none" }} onClick={() => navigate("/about")}>About us <Icon name="arrow" size={18} color={NAVY} /></button>
            </Reveal>
            <Reveal delay={0.1}>
              <div style={{ display: "grid", gap: 14 }}>
                {[["Direct access", "You talk to the engineer building your product. No juniors, no middlemen."],
                  ["Enterprise-grade delivery", "Architecture, security, deployment and support handled end to end."],
                  ["Global, time-zone friendly", "Remote-first delivery with clear communication and weekly progress."]].map(([t, d]) => (
                  <div key={t} style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 16, padding: "22px 24px", display: "flex", gap: 16 }}>
                    <span style={{ width: 36, height: 36, borderRadius: 10, background: AMBER, color: NAVY, fontWeight: 800, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>✓</span>
                    <div><div style={{ fontWeight: 700, fontSize: 17, marginBottom: 4 }}>{t}</div><div style={{ fontSize: 14.5, lineHeight: 1.7, color: "rgba(255,255,255,0.7)" }}>{d}</div></div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ═══════ PORTFOLIO ═══════ */}
      {featured.length > 0 && (
        <section style={{ padding: "100px 0" }}>
          <div style={wrap}>
            <Reveal><Eyebrow>Selected work</Eyebrow><H2>Apps used by real people.</H2>
              <p style={{ fontSize: 17, lineHeight: 1.75, maxWidth: 620, margin: "0 0 48px" }}>Production products across healthcare, e-commerce and enterprise.</p></Reveal>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(320px,1fr))", gap: 22 }}>
              {featured.map((p, i) => (
                <Reveal key={p.id || i} delay={0.05 * i}>
                  <div className="lift" onClick={() => navigate("/portfolio")} style={{ border: `1px solid ${BORDER}`, borderRadius: 16, overflow: "hidden", cursor: "pointer", height: "100%", background: "#fff" }}>
                    <div style={{ height: 150, background: `linear-gradient(135deg, ${p.backgroundColor || NAVY}, ${p.accentColor || BLUE})`, display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
                      <span style={{ fontSize: 24, fontWeight: 800, color: "#fff", padding: "0 20px", textAlign: "center" }}>{p.title}</span>
                      {p.tag && <span style={{ position: "absolute", top: 14, right: 14, background: "rgba(255,255,255,0.2)", color: "#fff", fontSize: 12, fontWeight: 600, padding: "5px 12px", borderRadius: 20 }}>{p.tag}</span>}
                    </div>
                    <div style={{ padding: 24 }}>
                      <p style={{ fontSize: 15, lineHeight: 1.7, margin: "0 0 16px", display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical", overflow: "hidden" }}>{p.description}</p>
                      {p.techStack && (
                        <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                          {(Array.isArray(p.techStack) ? p.techStack : String(p.techStack).split(",")).slice(0, 4).map((t) => (
                            <span key={t} style={{ background: BLUE_TINT, color: BLUE_DARK, fontSize: 12, fontWeight: 600, padding: "4px 11px", borderRadius: 20 }}>{String(t).trim()}</span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
            <div style={{ marginTop: 36 }}><button style={btnGhost} onClick={() => navigate("/portfolio")}>View all work <Icon name="arrow" size={17} color={INK} /></button></div>
          </div>
        </section>
      )}

      {/* ═══════ PROCESS ═══════ */}
      <section style={{ background: BG_ALT, padding: "90px 0", borderTop: `1px solid ${BORDER}`, borderBottom: `1px solid ${BORDER}` }}>
        <div style={wrap}>
          <Reveal><Eyebrow>How we work</Eyebrow><H2>A simple, transparent process.</H2></Reveal>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(230px,1fr))", gap: 32, marginTop: 44 }}>
            {process.map(([n, t, d], i) => (
              <Reveal key={n} delay={0.06 * i} style={{ position: "relative" }}>
                {i < process.length - 1 && <div className="step-line" />}
                <div style={{ position: "relative", width: 46, height: 46, borderRadius: "50%", background: i === 0 ? BLUE : "#fff", color: i === 0 ? "#fff" : BLUE, border: `2px solid ${BLUE}`, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, marginBottom: 20 }}>{n}</div>
                <h3 style={{ fontSize: 19, fontWeight: 700, color: INK, margin: "0 0 8px" }}>{t}</h3>
                <p style={{ fontSize: 15, lineHeight: 1.7, margin: 0 }}>{d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════ GLOBAL + TECH ═══════ */}
      <section style={{ padding: "100px 0" }}>
        <div style={wrap}>
          <div className="two-col">
            <Reveal>
              <Eyebrow>Global delivery</Eyebrow><H2>Built in India. Delivered worldwide.</H2>
              <p style={{ fontSize: 17, lineHeight: 1.8, margin: "0 0 24px" }}>Remote-first by design. We overlap working hours with Europe, the Middle East and the Americas, and keep everything documented so projects move forward while you sleep.</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                {["Asia", "Middle East", "Europe", "North America", "Australia"].map((r) => (
                  <span key={r} style={{ display: "inline-flex", alignItems: "center", gap: 8, border: `1px solid ${BORDER}`, borderRadius: 30, padding: "8px 16px", fontSize: 14, fontWeight: 600, color: INK }}><Icon name="globe" size={15} color={BLUE} />{r}</span>
                ))}
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div style={{ background: BG_ALT, border: `1px solid ${BORDER}`, borderRadius: 20, padding: 30 }}>
                <div style={{ fontWeight: 700, color: INK, fontSize: 18, marginBottom: 18 }}>Technology we work with</div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                  {techs.map((t) => <span key={t} style={{ background: "#fff", border: `1px solid ${BORDER}`, borderRadius: 10, padding: "10px 18px", fontWeight: 600, fontSize: 14, color: INK, boxShadow: SHADOW_SM }}>{t}</span>)}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ═══════ CTA ═══════ */}
      <section style={{ padding: "0 0 100px" }}>
        <div style={wrap}>
          <div style={{ background: GRADIENT_BLUE, borderRadius: 24, padding: "64px 40px", textAlign: "center", color: "#fff", position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", right: -60, bottom: -80, width: 280, height: 280, borderRadius: "50%", background: `${AMBER}33` }} />
            <h2 style={{ fontSize: "clamp(28px,4vw,44px)", fontWeight: 800, letterSpacing: "-1px", margin: "0 0 14px", position: "relative" }}>{ctaHead}</h2>
            <p style={{ fontSize: 18, opacity: 0.9, margin: "0 0 30px", position: "relative" }}>{ctaSub}</p>
            <button style={{ ...btnPrimary, background: AMBER, color: NAVY, boxShadow: "none", position: "relative" }} onClick={() => navigate("/contact")}>{ctaBtn} <Icon name="arrow" size={18} color={NAVY} /></button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
