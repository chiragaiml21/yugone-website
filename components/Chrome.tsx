import { Icon } from './Icon';

export default function Chrome() {
  return (
    <>
      <canvas id="gl" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />
      <div className="theme" id="theme"><button className="theme-btn" id="themeBtn" type="button" aria-label="Switch to light mode" data-cursor="Mode"><span className="i-moon"><Icon name="moon" /></span><span className="i-sun"><Icon name="sun" /></span></button></div>
      <a href="#top" className="ring" aria-label="Back to top" data-cursor="Top"><svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" className="ring-bg" /><circle cx="24" cy="24" r="22" className="ring-fg" id="ringFg" /></svg><svg className="km" viewBox="0 0 64 64" aria-hidden="true"><g fill="none" stroke="currentColor" strokeWidth="5.5"><path d="M8 17 L19 28 L19 43 L29 53" /><path d="M56 17 L45 28 L45 43 L35 53" /><path d="M17 9 L27 19 L27 40 M47 9 L37 19 L37 40" /></g><path className="kk" d="M32 50 L37 55 L32 60 L27 55 Z" /></svg></a>
      <div className="cursor" aria-hidden="true"><div className="c-dot" /><div className="c-ring"><span className="c-label" /></div></div>
      <nav className="secnav" id="secnav" aria-label="Sections"><a href="#home" data-s="home"><span>Home</span></a>{" "}<a href="#manifesto" data-s="manifesto"><span>Why YugOne</span></a>{" "}<a href="#how" data-s="how"><span>How it works</span></a>{" "}<a href="#compare" data-s="compare"><span>Before and after</span></a>{" "}<a href="#divisions" data-s="divisions"><span>What we build</span></a>{" "}<a href="#intelligence" data-s="intelligence"><span>Automation</span></a>{" "}<a href="#who" data-s="who"><span>Who it's for</span></a>{" "}<a href="#sales-ai" data-s="sales-ai"><span>Sales AI</span></a>{" "}<a href="#services" data-s="services"><span>Services</span></a>{" "}<a href="#process" data-s="process"><span>Process</span></a>{" "}<a href="#work" data-s="work"><span>Projects</span></a>{" "}<a href="#contact" data-s="contact"><span>Contact</span></a></nav>
      <header className="nav"><a href="#top" className="logo" aria-label="YugONE home"><svg className="km" viewBox="0 0 64 64" aria-hidden="true"><g fill="none" stroke="currentColor" strokeWidth="5.5"><path d="M8 17 L19 28 L19 43 L29 53" /><path d="M56 17 L45 28 L45 43 L35 53" /><path d="M17 9 L27 19 L27 40 M47 9 L37 19 L37 40" /></g><path className="kk" d="M32 50 L37 55 L32 60 L27 55 Z" /></svg><span>Yug<b>ONE</b></span></a>{" "}<a href="#contact" className="btn-pill magnetic" data-cursor="Talk"><span>Let’s talk</span></a>{" "}<button className="menu-btn" id="menuBtn" aria-expanded="false" aria-controls="menu">Menu</button></header>
      <div className="menu" id="menu" hidden><a href="#how">How it works</a><a href="#divisions">Divisions</a><a href="#intelligence">Automation</a><a href="#sales-ai">Sales AI</a><a href="#services">Services</a><a href="#process">Process</a><a href="#contact">Contact</a></div>
    </>
  );
}
