"use client";

import { useState } from "react";
import EntryButton from "@/components/EntryButton";
import { FaInstagram } from "react-icons/fa";

export default function Home() {
  const [entered, setEntered] = useState(false);

  if (!entered) {
    return (
      <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-brand-bg text-center p-4 overflow-y-auto">
        <div className="text-base sm:text-lg md:text-2xl text-brand-text mb-8 md:mb-12 tracking-wider max-w-4xl mx-auto leading-relaxed w-full font-bold">
          <div className="flex flex-col gap-3 md:hidden px-6">
            <span>THIS WEBSITE IS ONLY MADE FOR HUMAN</span>
            <span>IF YOU IDENTIFY YOUR SELF</span>
            <span>AS A HUMAN</span>
            <span>PLEASE PRESS ENTER</span>
          </div>
          <div className="hidden md:flex flex-col gap-8">
            <span>THIS WEBSITE IS ONLY MADE FOR HUMAN IF YOU IDENTIFY YOUR SELF</span>
            <span>AS A HUMAN PLEASE PRESS ENTER</span>
          </div>
        </div>
        <EntryButton onClick={() => setEntered(true)} />
      </div>
    );
  }

  return (
    <div className="relative w-full h-full flex items-center justify-center overflow-hidden bg-[#FDF6E3]">
      {/* Grid Background */}
      <div
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{
          backgroundImage: `
            linear-gradient(to right, #000 1px, transparent 1px),
            linear-gradient(to bottom, #000 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px'
        }}
      />

      {/* Corner Text Elements */}
      <div className="absolute top-8 left-8 md:top-12 md:left-12 z-20">
        <h2 className="text-xl md:text-2xl font-bold tracking-tighter border-b-2 border-black pb-1 inline-block">
          MAYURESH SAMEL
        </h2>
      </div>

      <div className="absolute top-8 right-8 md:top-12 md:right-12 z-20">
        <h2 className="text-sm md:text-base font-bold tracking-widest uppercase">
          BACKEND ENGINEER
        </h2>
      </div>

      <div className="absolute bottom-8 left-8 md:bottom-12 md:left-12 z-20 flex items-center gap-2">
        <FaInstagram className="text-xl" />
        <span className="font-bold tracking-wider">@tickman</span>
      </div>

      <div className="absolute bottom-8 right-8 md:bottom-12 md:right-12 z-20">
        <h2 className="text-sm md:text-base font-bold tracking-widest uppercase">
          DEVELOPER
        </h2>
      </div>

      {/* Center Content */}
      <div className="relative z-0 flex flex-col items-center justify-center scale-100 md:scale-110 origin-center mt-10">
        {/* Avatar */}
        <div className="relative w-64 h-64 md:w-80 md:h-80 mb-[-4rem] z-0">
          <div className="w-full h-full rounded-t-full overflow-hidden border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
            <img
              src="/profile-pic.jpg"
              alt="Mayuresh Samel"
              className="w-full h-full object-cover"
            />
          </div>
          {/* Decorative Stars */}
          <div className="absolute -top-8 -right-8 text-5xl text-brand-accent-yellow">✦</div>
          <div className="absolute top-1/2 -left-16 text-4xl text-brand-accent-yellow">✦</div>
        </div>

        {/* 3D Text Overlay */}
        <h1
          className="text-[13vw] md:text-[11vw] font-black tracking-tighter text-[#FF4D4D] relative z-10 leading-none select-none pointer-events-none"
          style={{
            textShadow: `
              2px 2px 0px #000,
              4px 4px 0px #000,
              6px 6px 0px #000,
              8px 8px 0px #000,
              10px 10px 0px rgba(0,0,0,0.2)
            `,
            WebkitTextStroke: '3px black'
          }}
        >
          TICKMAN
        </h1>
      </div>
    </div>
  );
}
