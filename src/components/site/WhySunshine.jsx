import React from "react";
import SectionHeader from "./SectionHeader";
import { whySunshine } from "./siteData";

export default function WhySunshine() {
  return (
    <section className="px-4 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeader eyebrow="Why Sunshine Ayurveda" title="આયુર્વેદિક વિશ્વાસ, આધુનિક કાળજી" description="અમે સારવારને માત્ર દવા સુધી મર્યાદિત નથી રાખતા—સંતુલિત જીવન માટે સંપૂર્ણ માર્ગદર્શન આપીએ છીએ." />
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {whySunshine.map((item) => {
            const Icon = item.icon;
            return (
              <article key={item.title} className="rounded-[2rem] border border-accent/20 bg-white/70 p-7 text-center shadow-[0_18px_50px_rgba(19,73,42,0.08)] transition hover:-translate-y-2 hover:border-accent hover:shadow-2xl">
                <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-secondary text-accent">
                  <Icon className="h-7 w-7" />
                </div>
                <h3 className="font-heading text-2xl text-primary">{item.title}</h3>
                <p className="mt-3 text-lg leading-8 text-foreground/70">{item.desc}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}