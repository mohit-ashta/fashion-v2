"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu, Search, ShoppingBag } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

function AnnouncementBar() {
  return (
    <div className="w-full bg-orange-700 text-stone-50">
      <div className="mx-auto max-w-6xl px-4">
        <div className="flex items-center justify-between gap-4 py-2 text-xs">
          <p className="font-sans">New Season Arrivals — Free shipping over $150</p>
          <nav className="hidden gap-4 md:flex">
            <Link className="underline underline-offset-4" href="/about">
              About
            </Link>
            <Link className="underline underline-offset-4" href="/contact">
              Contact
            </Link>
          </nav>
        </div>
      </div>
    </div>
  )
}

function MegaMenu() {
  return (
    <div className="absolute left-0 right-0 top-full z-20 hidden w-full bg-stone-50 shadow-md md:block">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-4 py-8 lg:grid-cols-4">
        {[
          { title: "New In", links: ["Dresses", "Outerwear", "Knitwear", "Shoes"] },
          { title: "Women", links: ["Tops", "Bottoms", "Co-ords", "Bags"] },
          { title: "Men", links: ["Jackets", "Shirts", "Denim", "Sneakers"] },
          { title: "Editorial", links: ["Lookbook", "Runway", "Stories", "Journal"] },
        ].map((col) => (
          <div key={col.title}>
            <h4 className="mb-3 font-serif text-lg">{col.title}</h4>
            <ul className="space-y-2 text-sm text-zinc-700">
              {col.links.map((l) => (
                <li key={l}>
                  <a href="#" className="hover:text-orange-700">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}

export function SiteHeader() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-30 bg-stone-50/90 backdrop-blur">
      <AnnouncementBar />
      <div
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        className="relative"
        aria-label="Primary navigation"
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" className="md:hidden" aria-label="Open menu">
              <Menu className="h-5 w-5" />
            </Button>
            <Link href="/" className="font-serif text-2xl tracking-tight">
            Fashion & Beauty
            </Link>
          </div>

          <nav className="hidden items-center gap-6 md:flex">
            <button className="font-sans text-sm hover:text-orange-700">New</button>
            <button className="font-sans text-sm hover:text-orange-700">Women</button>
            <button className="font-sans text-sm hover:text-orange-700">Men</button>
            <button className="font-sans text-sm hover:text-orange-700">Editorial</button>
          </nav>

          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" aria-label="Search">
              <Search className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" aria-label="Cart">
              <ShoppingBag className="h-5 w-5" />
            </Button>
          </div>
        </div>

        <div className={cn("transition-all duration-200", open ? "opacity-100" : "pointer-events-none opacity-0")}>
          <MegaMenu />
        </div>
      </div>
    </header>
  )
}
