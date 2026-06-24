"use client"; 

import React, { useState } from "react";

export default function InteractiveShuffler() {
  const images = [
    { 
      title: "Advanced Diagnostic Radiology Labs", 
      desc: "State-of-the-art diagnostic imaging workflows.", 
      src: "/images/radiology.png" // Path to your radiology lab image asset
    },
    { 
      title: "24/7 ICU Cardiac Emergency Care", 
      desc: "Immediate responses powered by expert on-site cardiologists.", 
      src: "/images/cardiac.png" // Path to your ICU image asset
    },
    { 
      title: "Pharmacy ", 
      desc: "Worry-free customer services available here", 
      src: "/images/pharmacy.png" // Path to your robotic pharmacy image asset
    }
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  const handleShuffle = () => {
    setActiveIndex((prev) => (prev + 1) % images.length);
  };

  return (
    <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-8 min-h-[220px]">
      <div className="max-w-xl space-y-3">
        <span className="px-3 py-1 bg-blue-500/20 text-blue-300 text-xs font-bold uppercase rounded-full tracking-widest">Featured Infrastructure</span>
        <h2 className="text-3xl font-black tracking-tight transition-all duration-300">{images[activeIndex].title}</h2>
        <p className="text-slate-300 text-base font-medium transition-all duration-300">{images[activeIndex].desc}</p>
        <button 
          type="button"
          onClick={handleShuffle}
          className="mt-4 px-5 py-2.5 bg-white text-blue-950 hover:bg-blue-50 font-bold rounded-xl transition-all text-sm shadow-md active:scale-95"
        >
          Shuffle Services 🔄
        </button>
      </div>
      
      {/* Visual Image Display Box Container */}
      <div className="w-full md:w-80 h-44 bg-slate-800 rounded-2xl shadow-inner border border-white/10 overflow-hidden relative transition-all duration-500">
        <img 
          src={images[activeIndex].src} 
          alt={images[activeIndex].title} 
          className="absolute inset-0 w-full h-full object-cover object-center transition-all duration-500"
          onError={(e) => {
            (e.target as HTMLElement).style.display = 'none';
          }}
        />
        <div className="absolute inset-0 flex items-center justify-center font-semibold text-xs tracking-wider text-white/30 text-center p-4 -z-10 bg-blue-900/40">
          Loading {images[activeIndex].title} View...
        </div>
      </div>
    </div>
  );
}