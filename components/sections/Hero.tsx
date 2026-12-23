import { SplitChars } from '../Split';
import { ErasRail } from '../lists';

export default function Hero() {
  return (
    <section className="hero" id="home"><div className="eras" id="eras"><p className="eras-k"><span>Yug</span>{" "}means era. Every era is defined by its tools.</p>{" "}<div className="eras-track"><span className="eras-line" aria-hidden="true"><i id="eraFill" /></span><ol className="eras-rail" id="erasRail" aria-label="Eras of technology"><ErasRail /></ol></div></div>{" "}<h1 className="hero-title" aria-label="Era One of intelligent business"><span className="line"><span className="split"><SplitChars text="Era" /></span>{" "}<em className="split serif"><SplitChars text="One" /></em></span>{" "}<span className="line small"><span className="split"><SplitChars text="of intelligent" /></span>{" "}<span className="rot" aria-hidden="true"><span className="rot-in"><span>business.</span><span>sales.</span><span>support.</span><span>operations.</span><span>business.</span></span></span></span></h1>{" "}<div className="hero-stage" aria-hidden="true" />{" "}<div className="hero-foot"><p className="hero-copy">We build AI agents, automations and software that run your sales, support and operations, while your team focuses on growth.</p>{" "}<div className="hero-side"><div className="era-cap" id="eraCap" aria-live="polite" />{" "}<a href="#manifesto" className="scroll-cue" data-cursor="Scroll"><i />Scroll to enter</a></div></div></section>
  );
}
