import Link from "next/link"

const posts = [
  {
    title: "Inside the boutique: marriage as Ritual",
    excerpt: "Every seam tells a story. Step behind the scenes into the quiet choreography of our makers.",
    image: "women2.avif",
    href: "/journal/inside-the-atelier",
    date: "Aug 2025",
  },
  {
    title: "Color Study: The Saffron Edit",
    excerpt: "A disciplined palette meets expressive texture in our most confident hue.",
    image: "/saffron-color-study.png",
    href: "/journal/color-study-saffron",
    date: "Aug 2025",
  },
  {
    title: "The Architecture of Dressing",
    excerpt: "Exploring balance, proportion, and line in a wardrobe built to last.",
    image: "/architecture-of-dressing.png",
    href: "/journal/architecture-of-dressing",
    date: "Jul 2025",
  },
]

export function JournalTeasers() {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {posts.map((p) => (
        <article key={p.title} className="group overflow-hidden rounded-md border border-zinc-200 bg-white">
          <div className="aspect-[4/3]">
            <img
              src={p.image || "/placeholder.svg"}
              alt={p.title}
              className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.02]"
              loading="lazy"
            />
          </div>
          <div className="p-4">
            <p className="text-xs uppercase tracking-wide text-orange-700">{p.date}</p>
            <h3 className="mt-2 font-serif text-xl text-zinc-900">{p.title}</h3>
            <p className="mt-2 text-sm text-zinc-700 leading-relaxed">{p.excerpt}</p>
            <Link href={p.href} className="mt-3 inline-flex items-center gap-2 text-zinc-900 hover:underline">
              Read story <span aria-hidden>→</span>
            </Link>
          </div>
        </article>
      ))}
    </div>
  )
}
