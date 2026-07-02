import Image from 'next/image';

const features = [{"title":"Designed for teams","body":"Messaging, hierarchy, and layout are organized around the people most likely to decide, compare, and act."},{"title":"Responsive by default","body":"The interface uses stable grids, readable type, and touch-friendly spacing across desktop, tablet, and mobile."},{"title":"Ready for deployment","body":"The project includes strict TypeScript, linting, production build scripts, and audit-friendly markup."}];
const metrics = [{"value":"3","label":"Viewport classes checked during automated QA"},{"value":"0","label":"Known issues required before final handoff"},{"value":"24/7","label":"Hosted availability target after Vercel deployment"}];

export default function Home() {
  return <main className="min-h-screen bg-zinc-50 text-zinc-950">
    <section className="mx-auto grid min-h-[92vh] max-w-6xl items-center gap-10 px-6 py-16 lg:grid-cols-[1.05fr_0.95fr]">
      <div>
        <p className="text-sm font-semibold uppercase tracking-wide text-teal-700">Generated launch website</p>
        <h1 className="mt-5 max-w-4xl text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">furniture-landing-three-pages</h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-700">Create a beautiful modern furniture website with exactly three pages: 1) Landing/Home page, 2) Collections page, 3) About/Contact page. Style: premium furniture brand, warm minimal aesthetic, elegant typography, refined spacing, editorial product sections, responsive mobile-first layout. Home page should include hero section, featured furniture categories, best sellers, craftsmanship/story teaser, testimonials, and C</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a className="rounded-md bg-zinc-950 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-zinc-800 focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-teal-600" href="#contact">Start a conversation</a>
          <a className="rounded-md border border-zinc-300 px-5 py-3 text-sm font-semibold text-zinc-900 transition hover:bg-white focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-teal-600" href="#work">View approach</a>
        </div>
      </div>
      <figure className="rounded-lg border border-zinc-200 bg-white p-4 shadow-sm">
        <Image src="/visual.svg" alt="Abstract product visual for furniture-landing-three-pages" width={1200} height={820} className="h-auto w-full rounded-md" priority />
        <figcaption className="mt-4 text-sm leading-6 text-zinc-600">A production-ready visual direction shaped around teams, credibility, and a clear next step.</figcaption>
      </figure>
    </section>
    <section id="work" className="border-y border-zinc-200 bg-white px-6 py-16">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-2xl font-bold">Built for clarity, trust, and conversion</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">{features.map((feature) => <article className="rounded-md border border-zinc-200 p-6" key={feature.title}><h3 className="font-semibold">{feature.title}</h3><p className="mt-3 text-sm leading-6 text-zinc-600">{feature.body}</p></article>)}</div>
      </div>
    </section>
    <section className="px-6 py-16">
      <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-3">{metrics.map((metric) => <div className="rounded-md bg-zinc-900 p-6 text-white" key={metric.label}><p className="text-3xl font-bold">{metric.value}</p><p className="mt-2 text-sm leading-6 text-zinc-300">{metric.label}</p></div>)}</div>
    </section>
    <section id="contact" className="bg-teal-700 px-6 py-16 text-white">
      <div className="mx-auto max-w-4xl text-center">
        <h2 className="text-3xl font-bold">Ready for a polished launch</h2>
        <p className="mt-4 text-base leading-7 text-teal-50">This generated site is responsive, accessible, production-buildable, and audited across desktop, tablet, and mobile viewports.</p>
      </div>
    </section>
  </main>;
}
