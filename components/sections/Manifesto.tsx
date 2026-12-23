import { SplitWords } from '../Split';

export default function Manifesto() {
  return (
    <section className="manifesto" id="manifesto"><div className="m-stage" aria-hidden="true" />{" "}<p className="label">Why YugOne</p>{" "}<p className="big-text" id="manifestoText"><SplitWords text="Yug means era. Every era is defined by its tools. Ours is intelligence: software that listens, decides and acts. We build it for businesses that refuse to stand still, so every lead is answered, every task runs itself, and people do the work only people can do." /></p>{" "}<div className="shape-tag"><span className="dot" /><span id="shapeName">Orb</span></div></section>
  );
}
