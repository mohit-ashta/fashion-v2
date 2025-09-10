import Link from "next/link"

export function EditorialSplit() {
  return (
    <div className="grid items-stretch gap-6 md:grid-cols-2 md:gap-10">
      <div className="relative overflow-hidden rounded-md bg-white">
        <img
          src="/runway-portrait-tailored-blazer.png"
          alt="Runway portrait look with tailored blazer"
          className="h-full w-full object-cover"
          loading="lazy"
        />
      </div>
      <div className="flex flex-col justify-center">
        <p className="text-xs uppercase tracking-wide text-orange-700">Editorial</p>
        <h3 className="mt-2 font-serif text-2xl md:text-4xl text-zinc-900 text-pretty">
          Precision tailoring meets sculptural silhouettes
        </h3>
        <p className="mt-4 text-zinc-700 leading-relaxed">
          An architectural approach to form and drape. Elevated textures, restrained palette, and enduring lines crafted
          to live beyond the season.
        </p>
        <div className="mt-6">
          <Link
            href="/about"
            className="inline-flex items-center gap-2 rounded-md border border-zinc-200 bg-white px-4 py-2 text-zinc-900 hover:bg-stone-50"
          >
            Discover the philosophy
            <span aria-hidden>→</span>
          </Link>
        </div>
      </div>
    </div>
  )
}
