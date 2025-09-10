"use client"
import Link from "next/link"

type Card = {
  title: string
  image: string
  href: string
  tag?: string
}

const cards: Card[] = [
  {
    title: "Urban Tailoring",
    image: "/urban-tailoring-editorial.png",
    href: "/collections/urban-tailoring",
    tag: "New",
  },
  {
    title: "Saffron Leather",
    image: "/saffron-leather-bag-collection.png",
    href: "/collections/saffron-leather",
  },
  {
    title: "Minimal Knit",
    image: "/minimal-knit-set.png",
    href: "/collections/minimal-knit",
  },
  {
    title: "Monochrome Edit",
    image: "/monochrome-outfit-black-white.png",
    href: "/collections/monochrome-edit",
  },
]

export function FeaturedCollections() {
  return (
    <div className="relative">
      <div className="flex items-stretch gap-4 overflow-x-auto scroll-smooth snap-x snap-mandatory [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {cards.map((card) => (
          <article key={card.title} className="snap-start shrink-0 w-64 sm:w-72 md:w-80 lg:w-96">
            <Link href={card.href} className="group block">
              <div className="relative aspect-[3/4] overflow-hidden rounded-md bg-stone-50">
                <img
                  src={card.image || "/placeholder.svg"}
                  alt={card.title}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                  loading="lazy"
                />
                {card.tag ? (
                  <span className="absolute left-2 top-2 rounded bg-orange-700 px-2 py-1 text-xs font-medium text-white">
                    {card.tag}
                  </span>
                ) : null}
              </div>
              <h3 className="mt-3 text-zinc-900 font-medium">{card.title}</h3>
              <p className="text-sm text-zinc-500">Explore the drop</p>
            </Link>
          </article>
        ))}
      </div>
    </div>
  )
}
