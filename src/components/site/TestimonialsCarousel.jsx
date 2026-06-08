import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Star } from "lucide-react";
import SectionHeader from "./SectionHeader";
import { testimonials } from "./siteData";

export default function TestimonialsCarousel() {
  const [active, setActive] = useState(0);
  const touchStart = useRef(0);

  const goNext = () => setActive((prev) => (prev + 1) % testimonials.length);
  const goPrev = () => setActive((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  useEffect(() => {
    const timer = setInterval(goNext, 4200);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="px-4 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeader eyebrow="Testimonials" title="દર્દીઓનો વિશ્વાસ અને અનુભવ" description="સાચા માર્ગદર્શન, કાળજીપૂર્વકની વાતચીત અને સતત સપોર્ટથી દર્દીઓમાં વિશ્વાસ વધે છે." />
        <div
          className="mt-12 overflow-hidden rounded-[2.2rem] border border-accent/20 bg-white/70 p-4 shadow-[0_30px_90px_rgba(19,73,42,0.12)] backdrop-blur-xl"
          onTouchStart={(event) => { touchStart.current = event.touches[0].clientX; }}
          onTouchEnd={(event) => {
            const distance = touchStart.current - event.changedTouches[0].clientX;
            if (distance > 45) goNext();
            if (distance < -45) goPrev();
          }}
        >
          <div className="flex transition-transform duration-700 ease-out" style={{ transform: `translateX(-${active * 100}%)` }}>
            {testimonials.map((review) => (
              <article key={review.name} className="min-w-full p-4 md:p-10">
                <div className="mx-auto max-w-3xl text-center">
                  <div className="flex justify-center gap-1 text-accent">
                    {[1, 2, 3, 4, 5].map((star) => <Star key={star} className="h-5 w-5 fill-current" />)}
                  </div>
                  <p className="mt-7 font-heading text-2xl leading-relaxed text-primary md:text-4xl">“{review.text}”</p>
                  <p className="mt-7 text-lg font-bold text-foreground/70">{review.name}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
        <div className="mt-6 flex justify-center gap-3">
          {testimonials.map((item, index) => (
            <button key={item.name} onClick={() => setActive(index)} className={`h-3 rounded-full transition-all ${active === index ? "w-10 bg-primary" : "w-3 bg-primary/25"}`} aria-label={`Show review ${index + 1}`} />
          ))}
        </div>
      </div>
    </section>
  );
}