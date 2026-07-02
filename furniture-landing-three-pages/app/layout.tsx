import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = { title: "furniture-landing-three-pages", description: "Create a beautiful, premium furniture website with exactly three pages: 1) a polished landing/home page, 2) a collections/products page, and 3) an abo" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><nav className="border-b border-zinc-200 bg-white px-6 py-4"><div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4"><a className="text-sm font-bold uppercase tracking-wide text-teal-700" href="/">furniture-landing-three-pages</a><div className="flex gap-5 text-sm font-medium text-zinc-700"><a href="/">Home</a><a href="/treatments">Treatments</a><a href="/about">About</a></div></div></nav>{children}</body></html>;
}
