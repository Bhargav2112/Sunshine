import React, { useState, useRef } from "react";
import { motion } from "framer-motion";
import SectionHeader from "./SectionHeader";
import { treatments } from "./siteData";

const LOGO_URL = "https://media.base44.com/images/public/6a267f3aec39e8acf4de314a/97a2958b1_SunshinenewLogoPNG.png";

// Position treatments evenly around a circle
function getRadialPositions(count, radiusPercent) {
  return Array.from({ length: count }, (_, i) => {
    const angle = ((360 / count) * i - 90) * (Math.PI / 180);

    return {
      x: 50 + radiusPercent * Math.cos(angle),
      y: 50 + radiusPercent * Math.sin(angle),
    };
  });
}

function TreatmentCard({
  item,
  style,
  isHovered,
  onHover,
  onLeave,
  index,
}) {
  const Icon = item.icon;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.7 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      style={style}
      className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer"
    >
      <div
        className={`
          flex flex-col items-center gap-2
          rounded-2xl border
          px-4 py-3
          text-center
          bg-white
          shadow-md
          transition-all duration-300
          ${
            isHovered
              ? "border-accent scale-110 shadow-[0_0_24px_rgba(200,163,82,0.45)]"
              : "border-primary/10 hover:border-accent/50"
          }
        `}
        style={{
          minWidth: "130px",
          maxWidth: "150px",
        }}
      >
        <div
          className={`flex h-10 w-10 items-center justify-center rounded-xl ${
            isHovered
              ? "bg-accent text-primary"
              : "bg-secondary text-accent"
          }`}
        >
          <Icon className="h-5 w-5" />
        </div>

        <p className="font-heading text-sm leading-tight text-primary">
          {item.title}
        </p>
      </div>
    </motion.div>
  );
}

// Desktop circular layout
function RadialDesktop() {
  const [hovered, setHovered] = useState(null);

  const containerSize = 900;
  const positions = getRadialPositions(
    treatments.length,
    43
  );

  return (
    <div
      className="relative mx-auto hidden lg:block"
      style={{
        width: containerSize,
        height: containerSize,
      }}
    >
      {/* Connection Lines */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        viewBox="0 0 100 100"
      >
        {positions.map((pos, i) => (
          <line
            key={i}
            x1="50"
            y1="50"
            x2={pos.x}
            y2={pos.y}
            stroke="hsl(var(--accent))"
            strokeWidth="0.18"
            strokeOpacity={hovered === i ? "0.9" : "0.25"}
            strokeDasharray="1 1"
          />
        ))}
      </svg>

      {/* Center Logo */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8, x: "-50%", y: "-50%" }}
        whileInView={{ opacity: 1, scale: 1, x: "-50%", y: "-50%" }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="absolute z-20"
        style={{
          top: "50%",
          left: "50%",
        }}
      >
        <div
          className="
            h-56
            w-56
            rounded-full
            bg-white
            border-2
            border-accent/30
            flex
            items-center
            justify-center
            overflow-hidden
            shadow-[0_25px_80px_rgba(19,73,42,0.25)]
          "
        >
          <img
            src={LOGO_URL}
            alt="Sunshine Ayurveda Logo"
            className="w-[140%] h-[140%] object-contain"
          />
        </div>
      </motion.div>

      {/* Cards */}
      {treatments.map((item, i) => (
        <TreatmentCard
          key={item.title}
          item={item}
          index={i}
          isHovered={hovered === i}
          onHover={() => setHovered(i)}
          onLeave={() => setHovered(null)}
          style={{
            left: `${positions[i].x}%`,
            top: `${positions[i].y}%`,
            zIndex: 10,
          }}
        />
      ))}
    </div>
  );
}

// Mobile Layout
function MobileLayout() {
  const scrollRef = useRef(null);

  return (
    <div className="flex flex-col items-center gap-8 lg:hidden">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="
          h-40
          w-40
          rounded-full
          bg-white
          border-2
          border-accent/30
          flex
          items-center
          justify-center
          overflow-hidden
          shadow-[0_20px_70px_rgba(19,73,42,0.2)]
        "
      >
        <img
          src={LOGO_URL}
          alt="Sunshine Ayurveda Logo"
          className="w-[135%] h-[135%] object-contain"
        />
      </motion.div>

      <div
        ref={scrollRef}
        className="
          flex gap-4
          overflow-x-auto
          pb-4
          w-full
          snap-x snap-mandatory
          px-4
        "
      >
        {treatments.map((item, index) => {
          const Icon = item.icon;

          return (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.4,
                delay: index * 0.04,
              }}
              className="snap-center flex-shrink-0"
            >
              <div
                className="
                  flex flex-col items-center gap-2
                  rounded-2xl border
                  border-primary/10
                  bg-white
                  p-5
                  shadow-md
                  hover:border-accent
                  transition-all
                  duration-300
                "
                style={{
                  minWidth: "130px",
                }}
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary text-accent">
                  <Icon className="h-6 w-6" />
                </div>

                <p className="font-heading text-sm text-primary text-center leading-tight">
                  {item.title}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>

      <p className="text-xs text-foreground/50">
        ← સ્વાઇપ કરો →
      </p>
    </div>
  );
}

export default function TreatmentsRadial() {
  return (
    <section
      id="treatments"
      className="px-4 py-20 md:px-8 md:py-28 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="What We Treat"
          title="અમે કઈ સમસ્યાઓમાં માર્ગદર્શન આપીએ છીએ"
          description="આયુર્વેદિક દૃષ્ટિકોણથી મૂળ કારણ સમજવું, શરીરપ્રકૃતિ મુજબ ઉપચાર અને હેલ્ધી રૂટિન બનાવવું."
        />

        <div className="mt-12 flex justify-center">
          <RadialDesktop />
          <MobileLayout />
        </div>
      </div>
    </section>
  );
}