const items = [
  { src: "/studio-pose-look-01.png", alt: "Studio pose look 01", ratio: "square" },
  { src: "/street-shot-look-02.png", alt: "Street shot look 02", ratio: "portrait" },
  { src: "/detail-shot-look-03.png", alt: "Detail shot look 03", ratio: "landscape" },
  { src: "/runway-moment-look-04.png", alt: "Runway moment look 04", ratio: "portrait" },
  { src: "/studio-pose-look-05.png", alt: "Studio pose look 05", ratio: "square" },
  { src: "/texture-closeup-look-06.png", alt: "Closeup texture look 06", ratio: "landscape" },
]

export function LookbookGrid() {
  const getRatioClass = (ratio: string) => {
    switch (ratio) {
      case "portrait":
        return "aspect-[3/4]"
      case "landscape":
        return "aspect-[4/3]"
      default:
        return "aspect-square"
    }
  }

  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4" role="list">
      {items.map((it, idx) => (
        <figure role="listitem" key={idx} className="overflow-hidden rounded-md bg-stone-50">
          <div className={getRatioClass(it.ratio)}>
            <img
              src={it.src || "/placeholder.svg"}
              alt={it.alt}
              className="h-full w-full object-cover transition duration-500 hover:scale-[1.02]"
              loading="lazy"
            />
          </div>
        </figure>
      ))}
    </div>
  )
}
