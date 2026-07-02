const items = [{"title":"Signature Facials","body":"Barrier-supportive treatments, glow-focused exfoliation, and hydration plans tailored to skin condition and schedule."},{"title":"Advanced Skin Programs","body":"Structured plans for tone, texture, congestion, and age-supportive care with measured progress points."},{"title":"Safety First","body":"Clear expectations, careful screening, and aftercare guidance help every client feel informed before treatment begins."}];

export default function Page() {
  return <main className="min-h-screen bg-zinc-50 text-zinc-950">
    <section className="mx-auto max-w-6xl px-6 py-16">
      <p className="text-sm font-semibold uppercase tracking-wide text-teal-700">furniture-landing-three-pages</p>
      <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-tight sm:text-5xl">Treatments designed for visible confidence</h1>
      <p className="mt-5 max-w-3xl text-lg leading-8 text-zinc-700">A focused treatment menu for clients who want calm guidance, evidence-aware care, and refined results without pressure.</p>
      <div className="mt-10 grid gap-5 md:grid-cols-3">{items.map((item) => <article className="rounded-md border border-zinc-200 bg-white p-6 shadow-sm" key={item.title}><h2 className="font-semibold">{item.title}</h2><p className="mt-3 text-sm leading-6 text-zinc-600">{item.body}</p></article>)}</div>
    </section>
    <section className="bg-teal-700 px-6 py-14 text-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div><h2 className="text-2xl font-bold">Book a calm, expert consultation</h2><p className="mt-2 text-sm leading-6 text-teal-50">Personalized guidance, clear planning, and premium care from first visit to follow-up.</p></div>
        <a className="rounded-md bg-white px-5 py-3 text-sm font-semibold text-teal-800" href="/">Start a conversation</a>
      </div>
    </section>
  </main>;
}
