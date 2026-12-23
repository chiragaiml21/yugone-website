'use client';
import { useEffect } from 'react';

let started = false;

/** Starts the animation engine (particles, scroll, loader, interactions) once the page is on screen. */
export default function SiteEngine() {
  useEffect(() => {
    if (started) return; // React dev mode runs effects twice
    started = true;
    import('@/lib/engine');
  }, []);
  return null;
}
