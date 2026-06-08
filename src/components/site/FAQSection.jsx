import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import SectionHeader from "./SectionHeader";
import { faqs } from "./siteData";

export default function FAQSection() {
  const [open, setOpen] = useState(0);

  return (
    <section className="bg-white px-4 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-4xl">
        <SectionHeader eyebrow="FAQ" title="વારંવાર પૂછાતા પ્રશ્નો" description="કન્સલ્ટેશન, ઉપચાર અને પ્રક્રિયા વિશે સામાન્ય પ્રશ્નોના સરળ જવાબ." />
        <div className="mt-10 space-y-4">
          {faqs.map((faq, index) => (
            <article key={faq.q} className="rounded-[1.5rem] border border-primary/10 bg-background shadow-sm">
              <button onClick={() => setOpen(open === index ? -1 : index)} className="flex min-h-16 w-full items-center justify-between gap-4 px-5 py-4 text-left font-heading text-xl text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent">
                {faq.q}
                <ChevronDown className={`h-5 w-5 shrink-0 transition-transform ${open === index ? "rotate-180" : ""}`} />
              </button>
              <div className={`grid transition-all duration-300 ${open === index ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                <div className="overflow-hidden">
                  <p className="px-5 pb-5 text-lg leading-8 text-foreground/70">{faq.a}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}