"use client";

import React, { useState } from "react";
import Button from "../../components/ui/Button";

export default function InteractiveShuffler() {
  const images = [
    {
      title: "Advanced Diagnostic Radiology Labs",
      desc: "State-of-the-art diagnostic imaging workflows.",
      src: "/images/radiology.png",
    },
    {
      title: "24/7 ICU Cardiac Emergency Care",
      desc: "Immediate responses powered by expert on-site cardiologists.",
      src: "/images/cardiac.png",
    },
    {
      title: "Pharmacy",
      desc: "Worry-free customer services available here",
      src: "/images/pharmacy.png",
    },
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  const handleShuffle = () => {
    setActiveIndex((prev) => (prev + 1) % images.length);
  };

  return (
    <div className="relative z-10 flex min-h-[220px] flex-col items-center gap-8 md:flex-row md:justify-between">
      <div className="max-w-xl space-y-3">
        <span className="inline-block rounded-pill bg-primary-fg/15 px-3 py-1 text-caption font-bold text-primary-fg">
          Featured Infrastructure
        </span>
        <h2 className="text-h2 font-bold transition-all duration-300">
          {images[activeIndex].title}
        </h2>
        <p className="text-body font-medium text-primary-fg/70 transition-all duration-300">
          {images[activeIndex].desc}
        </p>
        <Button
          type="button"
          variant="secondary"
          size="doctor"
          icon="refresh"
          onClick={handleShuffle}
        >
          Shuffle services
        </Button>
      </div>

      {/* Visual Image Display Box Container */}
      <div className="relative h-44 w-full overflow-hidden rounded-lg border border-border bg-surface-sunken shadow-inner md:w-80">
        <img
          src={images[activeIndex].src}
          alt={images[activeIndex].title}
          className="absolute inset-0 h-full w-full object-cover object-center transition-all duration-500"
          onError={(e) => {
            (e.target as HTMLElement).style.display = "none";
          }}
        />
        <div className="absolute inset-0 -z-10 flex items-center justify-center bg-primary/40 p-4 text-center text-caption font-semibold text-primary-fg">
          Loading {images[activeIndex].title} view...
        </div>
      </div>
    </div>
  );
}