import { CompareCards } from '../lists';

export default function Compare() {
  return (
    <section className="compare" id="compare"><div className="sec-head"><p className="label">Before and after</p>{" "}<h2>Same team,<br /><em className="serif">less busywork.</em></h2>{" "}<p className="sec-sub">Flip the switch to see what changes in a normal working day.</p></div>{" "}<div className="cmp-toggle" id="cmpToggle" role="group" aria-label="Compare"><button type="button" data-v="0" aria-pressed="true">Without automation</button>{" "}<button type="button" data-v="1" aria-pressed="false">With YugOne</button>{" "}<span className="knob" aria-hidden="true" /></div>{" "}<div className="cmp-grid" id="cmpGrid" data-on="0"><CompareCards /></div>{" "}<p className="cmp-note">Illustration of a typical day, not measured results.</p></section>
  );
}
