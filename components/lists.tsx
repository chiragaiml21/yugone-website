import { Fragment } from 'react';
import type { CSSProperties } from 'react';
import { Icon, BrandTile } from './Icon';
import { automations, services, viz, marquee, tools, compare, who, ERAS } from '@/lib/content';

const nn = (i: number) => String(i + 1).padStart(2, '0');

/** Hero eras timeline chips. */
export function ErasRail() {
  return <>{ERAS.map((e, i) => (
    <li key={e.y}><button type="button" data-era={i} aria-pressed="false" aria-label={`${e.y}: ${e.n}`}><Icon name={e.ic} /><b>{e.y}</b><span>{e.n}</span></button></li>
  ))}</>;
}

/** The eight automation panels (horizontal scroll). */
export function AutomationPanels() {
  return <>{automations.map((a, i) => (
    <article className="panel" key={a.t}>
      <span className="n">{nn(i)} / 08</span>
      <div className="viz" dangerouslySetInnerHTML={{ __html: (viz as Record<string, string>)[a.v] }} />
      <h3>{a.t}</h3><p>{a.d}</p>
      <p className="ex"><b>For example</b>{a.e}</p>
    </article>
  ))}</>;
}

/** Services list rows; data-p is the hover-circle text. */
export function ServiceRows() {
  return <>{services.map((s, i) => (
    <li data-p={s.p} key={s.t}><span className="i"><Icon name={s.ic} />{nn(i)}</span><h3>{s.t}</h3><p>{s.d}</p><span className="tag">{s.k}</span></li>
  ))}</>;
}

/** Scrolling words above the services list (rendered twice for a seamless loop). */
export function MarqueeItems() {
  const one = (k: string) => marquee.map((w, i) => (
    <Fragment key={k + i}>{i % 2 ? <em>{w}</em> : <span>{w}</span>}<span>✦</span></Fragment>
  ));
  return <>{one('a')}{one('b')}</>;
}

/** Tools we connect to (rendered twice for a seamless loop). */
export function ToolsStrip() {
  const one = (k: string) => tools.map(([s, t]) => <span className="tool" key={k + s}><BrandTile name={s} />{t}</span>);
  return <>{one('a')}{one('b')}</>;
}

/** Before / after cards. */
export function CompareCards() {
  return <>{compare.map(c => (
    <article className="cmp-card" key={c.t} style={{ '--bv': `${c.bv}%`, '--av': `${c.av}%` } as CSSProperties}>
      <div className="cmp-top"><span className="cmp-ic"><Icon name={c.ic} /></span><h3>{c.t}</h3></div>
      <div className="cmp-says"><p className="cmp-b"><Icon name="x" cls="mk" />{c.b}</p><p className="cmp-a"><Icon name="check" cls="mk" />{c.a}</p></div>
      <div className="cmp-meter"><span>{c.m}</span><div className="bar"><i /></div><div className="cmp-scale"><small>Low</small><small>High</small></div></div>
    </article>
  ))}</>;
}

/** Who it's for: industry cards. */
export function IndustryCards() {
  return <>{who.map((w, i) => (
    <article className="ind spot2" key={w.t}>
      <div className="ind-top"><span className="ind-ic"><Icon name={w.ic} /></span><span className="n">{nn(i)}</span></div>
      <h3>{w.t}</h3><ul>{w.c.map(x => <li key={x}>{x}</li>)}</ul>
      <p className="ind-ex"><span><Icon name="message-circle" /></span>{w.e}</p>
    </article>
  ))}</>;
}
