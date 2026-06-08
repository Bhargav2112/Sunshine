import React from "react";
import { motion } from "framer-motion";
import SectionHeader from "./SectionHeader";
import { processSteps } from "./siteData";

export default function ProcessTimeline() {
  return (
    <section id="process" className="bg-white px-4 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeader eyebrow="Consultation Process" title="તમારી હીલિંગ જર્ની કેવી રીતે આગળ વધે છે" description="સરળ, પારદર્શક અને સપોર્ટિવ પ્રક્રિયા—પ્રથમ વાતચીતથી લઈને નિયમિત ફોલો-અપ સુધી." />
        <div className="relative mt-16 grid gap-6 lg:grid-cols-2">
          <div className="absolute left-6 top-0 hidden h-full w-px bg-gradient-to-b from-accent via-primary to-accent lg:left-1/2 lg:block" />
          {processSteps.map((step, index) => (
            <motion.article key={step.title} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.55, delay: index * 0.06 }} className={`relative rounded-[2rem] border border-accent/20 bg-gradient-to-br from-white to-secondary p-6 shadow-[0_18px_50px_rgba(19,73,42,0.09)] transition hover:-translate-y-1 hover:shadow-2xl ${index % 2 === 1 ? "lg:mt-20" : ""}`}>
              <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-primary font-heading text-2xl text-primary-foreground shadow-xl shadow-primary/25">
                {String(index + 1).padStart(2, "0")}
              </div>
              <h3 className="font-heading text-3xl text-primary">{step.title}</h3>
              <p className="mt-3 text-lg leading-8 text-foreground/70">{step.desc}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}