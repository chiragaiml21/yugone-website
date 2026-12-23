import { P as PATHS, B as BRANDS, brandHex } from '@/lib/icons';
import type { CSSProperties } from 'react';

const P = PATHS as Record<string, string>;
const B = BRANDS as Record<string, { d: string; hex: string }>;

/** Line icon (Lucide paths). Same markup as the original site's icon() helper. */
export function Icon({ name, cls = '' }: { name: string; cls?: string }) {
  return (
    <svg className={`ic ${cls}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" dangerouslySetInnerHTML={{ __html: P[name] || '' }} />
  );
}

/** Real brand logo (Simple Icons). */
export function Brand({ name, cls = '' }: { name: string; cls?: string }) {
  const b = B[name];
  if (!b) return null;
  return (
    <svg className={`br br-${name} ${cls}`} viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d={b.d} /></svg>
  );
}

/** App-icon tile: brand logo on its brand colour. */
export function BrandTile({ name }: { name: string }) {
  return (
    <span className={`ic bt bt-${name}`} style={{ '--b': brandHex(name) } as CSSProperties}><Brand name={name} /></span>
  );
}
