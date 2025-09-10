"use client"

const brands = ["Auré", "Nox", "Caden", "Vetta", "Mero", "Linea", "Orin"]

export function BrandMarquee() {
  return (
    <section className="shadow-xl bg-zinc-900  my-10">
      <div className="mx-auto max-w-6xl overflow-hidden px-4">
        <ul
          className="flex items-center gap-10 py-4 md:py-6 animate-[marquee_40s_linear_infinite]"
          aria-label="Featured partner brands"
        >
          {[...brands, ...brands].map((name, i) => (
            <li key={`${name}-${i}`} className="shrink-0 text-stone-50 transition hover:opacity-100">
              <span className="font-serif text-lg md:text-xl">{name}</span>
            </li>
          ))}
        </ul>
      </div>
      <style
        dangerouslySetInnerHTML={{
          __html: `
          @keyframes marquee {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
        `,
        }}
      />
    </section>
  )
}
