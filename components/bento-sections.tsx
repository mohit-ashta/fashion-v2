import Image from "next/image"
import Link from "next/link"

export function BentoSections() {
  return (
    <section className="mx-auto mt-12 max-w-6xl px-4">
      <div className="grid gap-4 md:grid-cols-3">
        <Link href="#" className="group relative col-span-2 overflow-hidden rounded-md bg-stone-100">
          <Image
            src="/runway-minimal-fashion-scene.png"
            alt="Runway"
            width={1400}
            height={900}
            className="h-full w-full object-cover transition-transform group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/40 to-transparent" />
          <div className="absolute bottom-4 left-4">
            <h3 className="font-serif text-2xl text-stone-50">Runway Stories</h3>
            <p className="text-sm text-stone-50/80">See the looks</p>
          </div>
        </Link>

        <Link href="#" className="group relative overflow-hidden rounded-md bg-stone-100">
          <Image
            src="/women.avif"
            alt="Still life bag"
            width={900}
            height={900}
            className="h-full w-full object-cover transition-transform group-hover:scale-105"
          />
          <div className="absolute bottom-4 left-4">
            <h3 className="font-serif text-xl text-stone-50">New Dress</h3>
            <p className="text-sm text-stone-50/80">Accessories edit</p>
          </div>
        </Link>

        <Link href="#" className="group relative overflow-hidden rounded-md bg-stone-100">
          <Image
            src="/women4.avif"
            alt="Knitwear"
            width={900}
            height={900}
            className="h-full w-full object-cover transition-transform group-hover:scale-105"
          />
          <div className="absolute bottom-4 left-4">
            <h3 className="font-serif text-xl text-stone-50">Knit Edit</h3>
            <p className="text-sm text-stone-50/80">Soft layers</p>
          </div>
        </Link>

        <Link href="#" className="group relative col-span-2 overflow-hidden rounded-md bg-stone-100">
          <Image
            src="/atelier-craftsmanship-hands-sewing.png"
            alt="Atelier"
            width={1400}
            height={900}
            className="h-full w-full object-cover transition-transform group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/40 to-transparent" />
          <div className="absolute bottom-4 left-4">
            <h3 className="font-serif text-2xl text-stone-50">The Atelier</h3>
            <p className="text-sm text-stone-50/80">Craft behind the seams</p>
          </div>
        </Link>
      </div>
    </section>
  )
}
