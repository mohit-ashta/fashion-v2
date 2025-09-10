"use client"

import type React from "react"
import { useState } from "react"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"

export default function ContactPage() {
  const [sending, setSending] = useState(false)

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSending(true)
    setTimeout(() => setSending(false), 1200)
  }

  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-6xl px-4">
        <section className="pt-10 md:pt-16">
          <p className="text-xs uppercase tracking-widest text-zinc-500">Contact</p>
          <h1 className="font-serif text-balance mt-2 text-4xl md:text-5xl">We’d love to hear from you</h1>
          <p className="mt-4 max-w-2xl leading-relaxed text-zinc-700">
            For sizing, orders, or press, reach out and our team will respond within 1–2 business days.
          </p>
        </section>

        <section className="mt-10 grid gap-8 md:grid-cols-2">
          <form onSubmit={onSubmit} className="rounded-md border border-zinc-200 p-6">
            <div className="grid gap-4">
              <div className="grid gap-2">
                <label htmlFor="name" className="text-sm">
                  Name
                </label>
                <Input id="name" required />
              </div>
              <div className="grid gap-2">
                <label htmlFor="email" className="text-sm">
                  Email
                </label>
                <Input id="email" type="email" required />
              </div>
              <div className="grid gap-2">
                <label htmlFor="topic" className="text-sm">
                  Topic
                </label>
                <Input id="topic" placeholder="Orders, Sizing, Press..." />
              </div>
              <div className="grid gap-2">
                <label htmlFor="message" className="text-sm">
                  Message
                </label>
                <Textarea id="message" required rows={5} />
              </div>
              <Button
                type="submit"
                disabled={sending}
                className="bg-orange-700 text-stone-50 hover:bg-orange-700/90"
                aria-busy={sending}
              >
                {sending ? "Sending…" : "Send message"}
              </Button>
            </div>
          </form>

          <div className="rounded-md border border-zinc-200 p-6">
            <h3 className="font-serif text-2xl">Showroom</h3>
            <p className="mt-2 text-zinc-700">12 Rue de Rivoli, 75001 Paris</p>
            <p className="text-zinc-700">Mon–Fri, 10:00–18:00</p>

            <div className="mt-6 rounded-md bg-stone-100 p-4">
              <p className="text-sm text-zinc-700">Email: hello@fashion&beauty.example</p>
              <p className="text-sm text-zinc-700">Phone: +33 1 23 45 67 89</p>
            </div>
          </div>
        </section>

        <section className="my-16 rounded-md bg-stone-100 p-8">
          <h3 className="font-serif text-2xl">Press & Partnerships</h3>
          <p className="mt-2 leading-relaxed text-zinc-700">
            For press kits or collaborations, contact partnerships@fashion&beautys.example
          </p>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
