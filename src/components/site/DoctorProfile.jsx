import React from "react";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import SectionHeader from "./SectionHeader";
import { doctorHighlights } from "./siteData";

const stats = ["10+ Years Experience", "1000+ Patients", "4.9 Rating"];

export default function DoctorProfile() {
  return (
    <section id="doctor" className="bg-white px-4 py-20 md:px-8 md:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <motion.div initial={{ opacity: 0, x: -32 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="relative mx-auto w-full max-w-md">
          <div className="absolute -right-4 -top-4 h-full w-full rounded-[2.5rem] border border-accent" />
          <div className="relative overflow-hidden rounded-[2.5rem] bg-primary p-3 shadow-[0_30px_90px_rgba(19,73,42,0.25)]">
            <img src="https://media.base44.com/images/public/6a267f3aec39e8acf4de314a/6ada3d258_doctor.jpg" alt="Dr. Chandrika Ayurveda doctor portrait" loading="eager" className="h-[520px] w-full rounded-[2rem] object-cover object-top" />
          </div>
          <div className="absolute -bottom-6 right-5 flex h-28 w-28 flex-col items-center justify-center rounded-full border border-white/70 bg-accent text-center text-primary shadow-2xl">
            <span className="font-heading text-3xl">10+</span>
            <span className="text-xs font-bold uppercase tracking-wider">Years</span>
          </div>
        </motion.div>

        <div>
          <SectionHeader centered={false} eyebrow="About Doctor" title="પ્રમાણિત આયુર્વેદ નિષ્ણાત સાથે વ્યક્તિગત કાળજી" description="ડૉ. ચંદ્રિકા દરેક દર્દીના સ્વાસ્થ્ય, જીવનશૈલી અને શરીરપ્રકૃતિને સમજીને વિશ્વાસપાત્ર આયુર્વેદિક માર્ગદર્શન આપે છે." />
          <div className="mt-8 rounded-[2rem] border border-accent/25 bg-secondary/60 p-6 shadow-sm">
            <h3 className="font-heading text-3xl text-primary">Dr. Chandrika BAMS (GAU)</h3>
            <p className="mt-2 text-lg font-semibold text-foreground/70">Reg No. 21835</p>
            <p className="mt-1 text-lg text-accent">Ayurveda Expert</p>
          </div>

          <div className="mt-7 grid gap-3 sm:grid-cols-2">
            {doctorHighlights.map((item) => (
              <div key={item} className="flex items-center gap-3 rounded-2xl border border-primary/10 bg-background px-4 py-3 text-lg text-foreground/80 shadow-sm">
                <CheckCircle2 className="h-5 w-5 text-accent" />
                <span>{item}</span>
              </div>
            ))}
          </div>

          <div className="mt-8 grid gap-4 rounded-[2rem] bg-primary p-4 text-primary-foreground sm:grid-cols-3">
            {stats.map((stat) => (
              <div key={stat} className="rounded-3xl bg-white/10 p-5 text-center backdrop-blur-xl">
                <p className="font-heading text-2xl">{stat.split(" ")[0]}</p>
                <p className="mt-1 text-sm text-primary-foreground/75">{stat.replace(stat.split(" ")[0], "")}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}