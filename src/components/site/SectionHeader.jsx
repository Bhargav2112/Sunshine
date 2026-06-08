import React from "react";
import { motion } from "framer-motion";

export default function SectionHeader({ eyebrow, title, description, centered = true }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.65, ease: "easeOut" }}
      className={`${centered ? "mx-auto text-center" : ""} max-w-3xl`}
    >
      {eyebrow && <p className="mb-3 text-sm font-semibold uppercase tracking-[0.28em] text-accent">{eyebrow}</p>}
      <h2 className="font-heading text-3xl leading-tight text-primary md:text-5xl">{title}</h2>
      {description && <p className="mt-5 text-lg leading-8 text-foreground/75">{description}</p>}
    </motion.div>
  );
}