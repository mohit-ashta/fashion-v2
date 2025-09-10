import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section className="mx-auto max-w-6xl px-4 pt-10 md:pt-16">
      <div className="grid items-center gap-8 md:grid-cols-2">
        <div>
          <p className="text-xs uppercase tracking-widest text-zinc-500">Fashion & Beauty Collection</p>
          <h1 className="font-serif text-balance mt-2 text-4xl md:text-5xl">Timeless silhouettes for modern living</h1>
          <p className="mt-4 leading-relaxed text-zinc-700">
            Elevated essentials designed with intention. Discover pieces that breathe with you—crafted to endure seasons
            and stories.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="#">
              <Button className="bg-orange-700 text-stone-50 hover:bg-orange-700/90">Shop Women</Button>
            </Link>
            <Link href="#">
              <Button variant="outline" className="border-zinc-300 bg-transparent">
                Shop Men
              </Button>
            </Link>
          </div>
        </div>
        <div className="aspect-[4/5] overflow-hidden rounded-md bg-stone-100">
          <Image
            src="/women3.avif"
            alt="Editorial portrait"
            width={960}
            height={1200}
            className="h-full w-full object-cover object-top"
            priority
          />
        </div>
      </div>
    </section>
  )
}
