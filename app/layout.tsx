import type { Metadata, Viewport } from 'next';
import '@fontsource/inter-tight/400.css';
import '@fontsource/inter-tight/500.css';
import '@fontsource/inter-tight/600.css';
import '@fontsource/inter-tight/700.css';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/instrument-serif/400.css';
import '@fontsource/instrument-serif/400-italic.css';
import '@fontsource/jetbrains-mono/400.css';
import './globals.css';

const base = process.env.NEXT_PUBLIC_BASE_PATH || '';

export const metadata: Metadata = {
  title: 'YugOne: AI agents, automation and software for business',
  description: 'YugOne builds AI agents, automations and software that run your sales, support and operations, while your team focuses on growth.',
  icons: { icon: `${base}/icon.svg` },
};

export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#16181D' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // dark is the default theme; the engine switches data-yt when the visitor toggles it
    <html lang="en" data-yt="dark" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
