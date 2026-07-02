import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = { title: "atlas-signal-ai-ops", description: "Build a sophisticated responsive website for Atlas Signal, a boutique AI operations and workflow automation studio for B2B founders. The site should f" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
