import { IndustryCards } from '../lists';

export default function WhoItsFor() {
  return (
    <section className="who" id="who"><div className="sec-head"><p className="label">Who it's for</p>{" "}<h2>Built for businesses<br /><em className="serif">like yours.</em></h2></div>{" "}<div className="who-grid" id="whoGrid"><IndustryCards /></div></section>
  );
}
