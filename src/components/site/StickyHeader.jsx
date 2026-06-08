import React, { useState } from "react";
import { Menu, X, Leaf, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { whatsappLink } from "./siteData";

const navItems = [
  { label: "હોમ", href: "#home" },
  { label: "ડૉક્ટર", href: "#doctor" },
  { label: "સારવાર", href: "#treatments" },
  { label: "પ્રક્રિયા", href: "#process" },
  { label: "બુકિંગ", href: "#booking" }
];

export default function StickyHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 md:px-8" aria-label="મુખ્ય નેવિગેશન">
      <div className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-white/70 bg-white/70 px-4 py-3 shadow-[0_20px_60px_rgba(19,73,42,0.12)] backdrop-blur-2xl md:px-6">
        <a href="#home" className="flex items-center gap-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg">
            <Leaf className="h-5 w-5" />
          </span>
          <span className="leading-tight">
            <span className="block font-heading text-lg text-primary">Sunshine Ayurveda</span>
            <span className="block text-xs tracking-[0.2em] text-foreground/60">CLINIC & CARE</span>
          </span>
        </a>

        <nav className="hidden items-center gap-7 lg:flex">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="text-sm font-semibold text-foreground/75 transition-colors hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a href="tel:+919999999999" className="flex h-11 w-11 items-center justify-center rounded-full border border-accent/40 text-primary transition hover:bg-accent/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent" aria-label="Call Sunshine Ayurveda">
            <Phone className="h-4 w-4" />
          </a>
          <Button asChild className="h-11 rounded-full bg-primary px-6 text-primary-foreground shadow-lg shadow-primary/20 hover:bg-primary/90">
            <a href={whatsappLink} target="_blank" rel="noreferrer">Free Consultation</a>
          </Button>
        </div>

        <button onClick={() => setOpen(!open)} className="flex h-11 w-11 items-center justify-center rounded-full bg-secondary text-primary lg:hidden" aria-label="Open menu">
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="mx-auto mt-3 max-w-7xl rounded-3xl border border-white/70 bg-white/85 p-4 shadow-2xl backdrop-blur-2xl lg:hidden">
          <nav className="grid gap-2">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setOpen(false)} className="rounded-2xl px-4 py-3 text-lg font-semibold text-primary hover:bg-secondary">
                {item.label}
              </a>
            ))}
            <a href={whatsappLink} target="_blank" rel="noreferrer" className="mt-2 rounded-2xl bg-primary px-4 py-3 text-center font-semibold text-primary-foreground">
              WhatsApp Support
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}