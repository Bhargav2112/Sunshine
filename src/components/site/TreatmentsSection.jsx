import React from "react";
import { motion } from "framer-motion";
import SectionHeader from "./SectionHeader";
import { treatments } from "./siteData";

export default function TreatmentsSection() {
  return (
    <section id="treatments" className="px-4 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeader eyebrow="What We Treat" title="અમે કઈ સમસ્યાઓમાં માર્ગદર્શન આપીએ છીએ" description="આયુર્વેદિક દૃષ્ટિકોણથી મૂળ કારણ સમજવું, શરીરપ્રકૃતિ મુજબ ઉપચાર અને હેલ્ધી રૂટિન બનાવવું." />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {treatments.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.article key={item.title} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: index * 0.04 }} className="group rounded-[1.7rem] border border-primary/10 bg-white/70 p-6 shadow-[0_12px_35px_rgba(19,73,42,0.07)] transition duration-300 hover:-translate-y-2 hover:border-accent hover:shadow-[0_26px_70px_rgba(19,73,42,0.16)]">
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-secondary text-accent transition duration-300 group-hover:scale-110 group-hover:bg-accent group-hover:text-primary">
                  <Icon className="h-7 w-7" />
                </div>
                <h3 className="font-heading text-2xl text-primary">{item.title}</h3>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}