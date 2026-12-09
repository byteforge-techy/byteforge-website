import Navbar from "./Navbar"; import Footer from "./Footer";
export function Layout({children}){return <><Navbar/><main>{children}</main><Footer/></>}
export function Eyebrow({children,light=false}){return <div className={`bf-eyebrow ${light?'light':''}`}><span/>{children}</div>}
export function PageHero({eyebrow,title,accent,description,compact=false}){return <section className={`bf-page-hero ${compact?'compact':''}`}><div className="bf-container bf-page-hero-inner"><Eyebrow light>{eyebrow}</Eyebrow><h1>{title} {accent&&<em>{accent}</em>}</h1>{description&&<p>{description}</p>}</div></section>}
export function SectionHeading({eyebrow,title,description,light=false}){return <div className={`bf-section-heading ${light?'light':''}`}><Eyebrow light={light}>{eyebrow}</Eyebrow><h2>{title}</h2>{description&&<p>{description}</p>}</div>}
export function ArrowLink({children,onClick}){return <button className="bf-text-link" onClick={onClick}>{children}<span>↗</span></button>}
