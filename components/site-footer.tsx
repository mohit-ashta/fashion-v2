import Link from "next/link"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-zinc-200">
      <div className="mx-auto max-w-6xl px-4">
        <div className="grid gap-8 py-12 md:grid-cols-5">
          <div className="md:col-span-2">
            <h3 className="font-serif text-2xl">Join the House</h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-700">
              Be first to discover drops, shows, and editorials.
            </p>
            <form className="mt-4 flex gap-2">
              <Input type="email" placeholder="Your email" aria-label="Email address" />
              <Button className="bg-orange-700 text-stone-50 hover:bg-orange-700/90">Subscribe</Button>
            </form>
            <p className="mt-2 text-xs text-zinc-500">By subscribing, you agree to our Privacy Policy.</p>
          </div>

          {[
            { title: "Shop", links: ["Women", "Men", "New In", "Sale"] },
            { title: "About", links: ["Our Story", "Sustainability", "Careers", "Journal"] },
            { title: "Help", links: ["Shipping", "Returns", "Contact", "FAQ"] },
          ].map((col) => (
            <div key={col.title}>
              <h4 className="font-serif text-lg">{col.title}</h4>
              <ul className="mt-3 space-y-2 text-sm text-zinc-700">
                {col.links.map((l) => (
                  <li key={l}>
                    <Link href="#" className="hover:text-zinc-900">
                      {l}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-zinc-200 py-6 text-sm text-zinc-600 md:flex-row">
          <p>© {new Date().getFullYear()} Fashion & Beauty. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="#">Privacy</Link>
            <Link href="#">Terms</Link>
            <Link href="#">Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
