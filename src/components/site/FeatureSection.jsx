import React from "react";
import { motion } from "framer-motion";
import SectionHeader from "./SectionHeader";
import { features } from "./siteData";

export default function FeatureSection() {
  return (
    <section className="bg-white px-4 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeader eyebrow="Why Choose" title="Sunshine Ayurveda કેમ પસંદ કરશો?" description="દરેક કન્સલ્ટેશનમાં ક્લિનિકલ વિશ્વાસ, આયુર્વેદિક સમજ અને માનવીય કાળજીનો સંતુલિત અનુભવ." />
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.article key={feature.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.55, delay: index * 0.08 }} className="group rounded-[2rem] border border-accent/20 bg-background p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:bg-secondary hover:shadow-xl">
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg shadow-primary/20 transition group-hover:bg-accent group-hover:text-primary">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="font-heading text-2xl text-primary">{feature.title}</h3>
                <p className="mt-3 text-lg leading-8 text-foreground/70">{feature.desc}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}