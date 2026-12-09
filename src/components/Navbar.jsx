import {useState,useEffect} from "react";
import {useNavigate,useLocation} from "react-router-dom";
import ByteForgeLogo from "./ByteForgeLogo";
const links=[ ["Services","/services"],["About","/about"],["Work","/portfolio"],["Insights","/blog"] ];
export default function Navbar(){
 const [scrolled,setScrolled]=useState(false),[open,setOpen]=useState(false); const nav=useNavigate(),loc=useLocation();
 useEffect(()=>{const fn=()=>setScrolled(window.scrollY>24);fn();window.addEventListener("scroll",fn,{passive:true});return()=>window.removeEventListener("scroll",fn)},[]);
 useEffect(()=>{setOpen(false);window.scrollTo(0,0)},[loc.pathname]);
 const active=p=>loc.pathname===p||(p==="/blog"&&loc.pathname.startsWith("/blog/"));
 return <header className={`bf-header ${scrolled?"is-scrolled":""}`}><div className="bf-container bf-nav">
  <button className="bf-brand" onClick={()=>nav("/")} aria-label="ByteForge home"><ByteForgeLogo size={40} showText={true}/></button>
  <nav className="bf-nav-links" aria-label="Main navigation">{links.map(([label,path])=><button key={path} className={active(path)?"active":""} onClick={()=>nav(path)}>{label}</button>)}</nav>
  <button className="bf-button bf-button-small bf-nav-cta" onClick={()=>nav("/contact")}>Let's talk <span>↗</span></button>
  <button className={`bf-menu-toggle ${open?"open":""}`} aria-label="Toggle navigation" aria-expanded={open} onClick={()=>setOpen(v=>!v)}><i/><i/><i/></button>
 </div>{open&&<nav className="bf-mobile-menu">{links.map(([label,path])=><button key={path} onClick={()=>nav(path)}>{label}<span>↗</span></button>)}<button onClick={()=>nav('/contact')}>Let's talk <span>↗</span></button></nav>}</header>
}
