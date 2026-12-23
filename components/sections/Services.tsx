import { MarqueeItems, ServiceRows } from '../lists';

export default function Services() {
  return (
    <section className="services" id="services"><div className="marquee" aria-hidden="true"><div className="marquee-inner" id="marquee"><MarqueeItems /></div></div>{" "}<div className="sec-head dark-ink"><p className="label">Services</p>{" "}<h2>Everything we{" "}<em className="serif">deliver.</em></h2></div>{" "}<ol className="svc" id="svc"><ServiceRows /></ol>{" "}<div className="svc-preview" id="svcPreview" aria-hidden="true"><span /></div></section>
  );
}
