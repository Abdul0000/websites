import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = { title: "lumora-spa-retry", description: "Create and deploy a polished 3-page luxury spa website named Lumora Spa using Next.js, React, TypeScript, and Tailwind CSS.\n\nPages:\n1. Home at /\n2. Tr" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><nav className="border-b border-zinc-200 bg-white px-6 py-4"><div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4"><a className="text-sm font-bold uppercase tracking-wide text-teal-700" href="/">lumora-spa-retry</a><div className="flex gap-5 text-sm font-medium text-zinc-700"><a href="/">Home</a><a href="/treatments">Treatments</a><a href="/about">About</a></div></div></nav>{children}</body></html>;
}
