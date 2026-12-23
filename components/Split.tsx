import { Fragment } from 'react';

/** One span per letter, so the hero title can animate letter by letter. */
export function SplitChars({ text }: { text: string }) {
  return <>{text.split('').map((c, i) => (c === ' ' ? <Fragment key={i}>{' '}</Fragment> : <span className="ch" key={i}>{c}</span>))}</>;
}

/** One span per word, for the manifesto's word-by-word light-up. */
export function SplitWords({ text }: { text: string }) {
  const words = text.trim().split(/\s+/);
  return <>{words.map((w, i) => <Fragment key={i}>{i > 0 && ' '}<span className="w">{w}</span></Fragment>)}</>;
}
