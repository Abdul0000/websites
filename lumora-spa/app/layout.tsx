import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = { title: "lumora-spa", description: "Create a polished 3-page luxury spa website for Lumora Spa with Home, Treatments, and About pages. Use Next.js/React/TypeScript/Tailwind. Design direc" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><nav className="border-b border-zinc-200 bg-white px-6 py-4"><div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4"><a className="text-sm font-bold uppercase tracking-wide text-teal-700" href="/">lumora-spa</a><div className="flex gap-5 text-sm font-medium text-zinc-700"><a href="/">Home</a><a href="/treatments">Treatments</a><a href="/about">About</a></div></div></nav>{children}</body></html>;
}
