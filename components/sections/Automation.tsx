import { AutomationPanels } from '../lists';

export default function Automation() {
  return (
    <section className="intel" id="intelligence"><div className="intel-pin"><div className="intel-head"><p className="label">YugOne Intelligence</p>{" "}<h2>Every repetitive task,<br /><em className="serif">automated.</em></h2>{" "}<div className="intel-progress"><i id="intelBar" /></div></div>{" "}<div className="intel-track" id="intelTrack"><AutomationPanels /></div></div></section>
  );
}
