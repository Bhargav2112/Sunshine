import React, { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const shorts = [
  { id: "52Sl1ocvgo8", title: "Ayurveda Short 1" },
  { id: "fZD22deuyeU", title: "Ayurveda Short 2" },
  { id: "Ju8U7HQDlpo", title: "Ayurveda Short 3" },
  { id: "04Nm1oaik0A", title: "Ayurveda Short 4" },
  { id: "anyzcZM173Y", title: "Ayurveda Short 5" },
  { id: "8mrMD4CexQI", title: "Ayurveda Short 6" },
];

export default function VideoSlider() {
  const [current, setCurrent] = useState(0);
  const touchStart = useRef(0);
  const total = shorts.length;

  const goNext = () => setCurrent((prev) => (prev + 1) % total);
  const goPrev = () => setCurrent((prev) => (prev - 1 + total) % total);

  return (
    <div className="relative w-full max-w-sm mx-auto lg:mx-0">
      {/* Main video frame */}
      <div
        className="relative overflow-hidden rounded-[2.5rem] shadow-[0_30px_90px_rgba(19,73,42,0.25)] bg-black"
        onTouchStart={(e) => { touchStart.current = e.touches[0].clientX; }}
        onTouchEnd={(e) => {
          const d = touchStart.current - e.changedTouches[0].clientX;
          if (d > 45) goNext();
          if (d < -45) goPrev();
        }}
      >
        {/* 9:16 aspect ratio for Shorts */}
        <div className="relative w-full" style={{ paddingBottom: "177.78%" }}>
          {shorts.map((short, index) => (
            <div
              key={short.id}
              className={`absolute inset-0 transition-opacity duration-700 ${index === current ? "opacity-100 z-10" : "opacity-0 z-0"}`}
            >
              {/* Only render iframe when active or adjacent for performance */}
              {Math.abs(index - current) <= 1 && (
                <iframe
                  src={`https://www.youtube.com/embed/${short.id}?autoplay=${index === current ? 1 : 0}&mute=1&loop=1&playlist=${short.id}&controls=1&rel=0&modestbranding=1`}
                  title={short.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  loading="lazy"
                  className="absolute inset-0 w-full h-full border-0"
                />
              )}
            </div>
          ))}
        </div>

        {/* Dot indicators */}
        <div className="absolute top-4 left-1/2 -translate-x-1/2 flex gap-1.5 z-20">
          {shorts.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrent(index)}
              className={`h-1.5 rounded-full transition-all duration-300 ${index === current ? "w-6 bg-white" : "w-1.5 bg-white/50"}`}
              aria-label={`Go to video ${index + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Arrow navigation */}
      <button
        onClick={goPrev}
        className="absolute left-[-20px] top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full bg-white text-primary shadow-xl hover:bg-accent/20 transition z-20"
        aria-label="Previous"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button
        onClick={goNext}
        className="absolute right-[-20px] top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full bg-white text-primary shadow-xl hover:bg-accent/20 transition z-20"
        aria-label="Next"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      {/* Counter */}
      <div className="absolute -bottom-5 right-8 rounded-3xl border border-white/70 bg-white/85 px-4 py-2 shadow-[0_24px_60px_rgba(19,73,42,0.2)] backdrop-blur-2xl z-20">
        <p className="font-heading text-primary text-sm font-bold">{current + 1} / {total}</p>
        <p className="text-xs text-foreground/65">Ayurveda Reels</p>
      </div>
    </div>
  );
}