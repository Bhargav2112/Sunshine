import React from "react";
import { motion } from "framer-motion";
import { CheckCircle2, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { benefits, whatsappLink } from "./siteData";
import VideoSlider from "./VideoSlider";

export default function HeroSection() {
  return (
    <section id="home" className="relative px-4 pb-20 pt-32 md:px-8 md:pb-28 md:pt-40">
      <div className="absolute left-[-10%] top-24 h-72 w-72 rounded-full bg-secondary blur-3xl" />
      <div className="absolute right-[-8%] top-44 h-80 w-80 rounded-full bg-accent/20 blur-3xl" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[0.92fr_1.08fr]">

        {/* Text Content */}
        <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.75 }}>
          <p className="mb-5 inline-flex rounded-full border border-accent/40 bg-white/60 px-4 py-2 text-sm font-semibold tracking-[0.22em] text-primary shadow-sm backdrop-blur-xl">
            THE GOLDEN BALANCE
          </p>
          <h1 className="font-heading text-4xl leading-[1.14] text-primary md:text-6xl xl:text-7xl">
            આયુર્વેદથી સ્વસ્થ જીવન તરફ વિશ્વાસભર્યો માર્ગ
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-9 text-foreground/80 md:text-xl">
            ડૉ. ચંદ્રિકા દ્વારા વ્યક્તિગત આયુર્વેદિક કન્સલ્ટેશન, પ્રાકૃતિક ઉપચાર અને જીવનશૈલી માર્ગદર્શન—તમારા શરીરપ્રકૃતિ મુજબ.
          </p>

          <div className="mt-7 grid gap-3 sm:grid-cols-2">
            {benefits.map((benefit) => (
              <div key={benefit} className="flex items-center gap-3 border-b border-primary/10 pb-3 text-lg text-foreground/80">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-accent" />
                <span>{benefit}</span>
              </div>
            ))}
          </div>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <Button asChild className="h-14 rounded-full bg-primary px-8 text-base text-primary-foreground shadow-xl shadow-primary/25 hover:bg-primary/90">
              <a href="#booking">Free Consultation</a>
            </Button>
            <Button asChild variant="outline" className="h-14 rounded-full border-accent/60 bg-white/60 px-8 text-base text-primary backdrop-blur-xl hover:bg-accent/10">
              <a href={whatsappLink} target="_blank" rel="noreferrer">
                <MessageCircle className="mr-2 h-5 w-5" />WhatsApp Support
              </a>
            </Button>
          </div>
        </motion.div>

        {/* Video Slider */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="flex justify-center lg:justify-end"
        >
          <VideoSlider />
        </motion.div>

      </div>
    </section>
  );
}