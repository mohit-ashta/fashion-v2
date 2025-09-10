import Link from "next/link"

export function SustainabilityBanner() {
  return (
    <section className="bg-zinc-900 py-12 text-white md:py-16">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="flex flex-col items-start gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-wide text-orange-700">Commitment</p>
            <h3 className="mt-2 font-serif text-2xl text-pretty md:text-3xl">
              Materials with integrity, design with longevity
            </h3>
            <p className="mt-2 max-w-prose text-zinc-300">
              We’re moving toward fully traceable fabrics and responsible production across our supply chain.
            </p>
          </div>
          <Link
            href="/about#responsibility"
            className="inline-flex items-center gap-2 rounded-md border border-zinc-700 bg-transparent px-4 py-2 text-white hover:bg-zinc-800"
          >
            Explore our approach <span aria-hidden>→</span>
          </Link>
        </div>
      </div>
    </section>
  )
}
