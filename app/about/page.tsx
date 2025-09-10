import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"

export default function AboutPage() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-6xl px-4">
        <section className="pt-10 md:pt-16">
          <p className="text-xs uppercase tracking-widest text-zinc-500">About Fashion & Beauty</p>
          <h1 className="font-serif text-balance mt-2 text-4xl md:text-5xl">Quiet luxury, considered craft</h1>
          <p className="mt-4 max-w-2xl leading-relaxed text-zinc-700">
            Founded with the belief that clothing should breathe with you, Fashion & Beauty blends timeless silhouettes with modern
            sensibilities. Each piece is crafted to last—through seasons, cities, and stories.
          </p>
        </section>

        <section className="mt-12 grid gap-8 md:grid-cols-3">
          {[
            { k: "2018", v: "Founded in Paris" },
            { k: "72+", v: "Artisans in network" },
            { k: "100%", v: "Plastic-free packaging" },
          ].map((i) => (
            <div key={i.k} className="rounded-md border border-zinc-200 p-6">
              <div className="font-serif text-3xl">{i.k}</div>
              <div className="mt-1 text-zinc-700">{i.v}</div>
            </div>
          ))}
        </section>

        <section className="mt-16 grid gap-6 md:grid-cols-2">
          <div className="rounded-md border border-zinc-200 p-6">
            <h3 className="font-serif text-2xl">Our Materials</h3>
            <p className="mt-2 leading-relaxed text-zinc-700">
              We source natural fibers and certified blends, prioritizing traceability and longevity.
            </p>
          </div>
          <div className="rounded-md border border-zinc-200 p-6">
            <h3 className="font-serif text-2xl">Our Process</h3>
            <p className="mt-2 leading-relaxed text-zinc-700">
              Small-batch production in collaboration with independent ateliers to minimize waste.
            </p>
          </div>
        </section>

        <section className="my-16 rounded-md bg-orange-700 p-8 text-stone-50">
          <h3 className="font-serif text-2xl">The Journal</h3>
          <p className="mt-2 text-stone-50/80">Craft, culture, and conversations with the people behind the seams.</p>
          <button className="mt-4 rounded-md bg-stone-50 px-4 py-2 text-sm text-zinc-900 hover:bg-stone-100">
            Read stories
          </button>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
