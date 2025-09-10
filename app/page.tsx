import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Hero } from "@/components/hero"
import { BentoSections } from "@/components/bento-sections"
import { BrandMarquee } from "@/components/brand-marquee"
import { FeaturedCollections } from "@/components/featured-collections"
import { EditorialSplit } from "@/components/editorial-split"
import { LookbookGrid } from "@/components/lookbook-grid"
import { JournalTeasers } from "@/components/journal-teasers"
import { SustainabilityBanner } from "@/components/sustainability-banner"

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <BentoSections />
        <BrandMarquee />

        <section className="mx-auto mt-12 max-w-6xl px-4">
          <header className="mb-4 flex items-end justify-between">
            <h2 className="font-serif text-2xl md:text-3xl">Featured Collections</h2>
            <a href="#" className="text-sm text-zinc-700 hover:text-orange-700">
              View all
            </a>
          </header>
          <FeaturedCollections />
        </section>

        <section className="mx-auto mt-16 max-w-6xl px-4">
          <EditorialSplit />
        </section>

        <section className="mx-auto mt-16 max-w-6xl px-4">
          <h2 className="mb-4 font-serif text-2xl md:text-3xl">Lookbook</h2>
          <LookbookGrid />
        </section>

        <section className="mx-auto mt-16 max-w-6xl px-4">
          <h2 className="mb-4 font-serif text-2xl md:text-3xl">Stories</h2>
          <JournalTeasers />
        </section>

        <section className="mx-auto mt-16 max-w-6xl px-4 my-10">
          <div className="grid gap-6 md:grid-cols-3">
            {[
              { title: "Responsible Materials", desc: "Natural fibers and certified blends." },
              { title: "Small-Batch Production", desc: "Intention over volume." },
              { title: "Worldwide Shipping", desc: "Free over $150." },
            ].map((f) => (
              <div key={f.title} className="rounded-md border border-zinc-200 p-6">
                <h4 className="font-serif text-xl">{f.title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-zinc-700">{f.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <SustainabilityBanner />
      </main>
      <SiteFooter />
    </>
  )
}
