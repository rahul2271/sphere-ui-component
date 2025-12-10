"use client";

import React, { useState } from "react";
import ParticleMorphScene from "./components/ParticleMorphScene";

export default function Home() {
  const [displayText, setDisplayText] = useState("RAHUL");
  const [inputText, setInputText] = useState("RAHUL");
  const [mode, setMode] = useState("sphere");

  const handleMorph = () => {
    const next = inputText.trim() || "RAHUL CHAUHAN";
    setDisplayText(next.toUpperCase());
    setMode("text");
  };

  const handleReset = () => {
    setMode("sphere");
  };

  return (
    <main className="min-h-screen w-full bg-gradient-to-b from-black via-neutral-950 to-black text-white flex items-center justify-center px-4">
      <div className="w-full max-w-5xl space-y-10">

        {/* HEADER */}
        <header className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <h1 className="mt-2 text-3xl md:text-4xl font-semibold tracking-tight">
              Designed & Developed by{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-fuchsia-400 to-blue-400">
                Rahul Chauhan
              </span>
            </h1>

            <p className="mt-2 text-sm md:text-base text-neutral-400 max-w-xl">
              Type anything, hit <span className="font-medium text-neutral-100">Morph</span>, 
              and watch particles rebuild themselves into your custom 3D text.
            </p>
          </div>

          {/* MODE INDICATOR */}
          <div className="inline-flex items-center gap-2 rounded-full border border-neutral-800 bg-neutral-900/60 px-3 py-1.5 text-xs text-neutral-300 backdrop-blur-md shadow-inner shadow-black/30">
            <span className="relative inline-flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-purple-500 opacity-40 animate-ping" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-purple-400" />
            </span>
            <span className="font-mono uppercase tracking-[0.2em] text-[0.65rem]">
              {mode === "sphere" ? "Sphere Mode" : "Text Mode"}
            </span>
          </div>
        </header>

        {/* CANVAS CARD */}
        <section className="relative overflow-hidden rounded-3xl border border-neutral-800 bg-neutral-950/70 shadow-[0_0_80px_rgba(139,92,246,0.22)] backdrop-blur-md transition-all">
          <div className="pointer-events-none absolute inset-x-16 -top-24 h-72 rounded-full bg-gradient-to-b from-purple-700/25 via-fuchsia-500/15 to-transparent blur-3xl" />

          <div className="relative aspect-[16/10] w-full">
            <ParticleMorphScene mode={mode} text={displayText} />
          </div>

          {/* CONTROLS */}
          <div className="relative border-t border-neutral-800/80 px-4 py-6 md:px-6 flex flex-col md:flex-row md:items-center gap-6">

            {/* INPUT */}
            <div className="flex-1 flex flex-col gap-2">
              <label className="text-xs font-medium text-neutral-300 tracking-wide">
                Text to morph
              </label>

              <input
                id="morph-input"
                className="flex-1 px-4 py-3 rounded-2xl bg-black/60 border border-neutral-700/70 backdrop-blur-sm 
                focus:border-purple-500 focus:ring-2 focus:ring-purple-500/30 outline-none text-sm 
                placeholder:text-neutral-500 transition-all shadow-inner shadow-black/30"
                value={inputText}
                onChange={(e) => setInputText(e.target.value.toUpperCase())}
                placeholder="Type anything… (RAHUL, RC TECH, DESIGNER)"
                maxLength={15}
              />

              <p className="text-[0.7rem] text-neutral-500">
                Tip: 3–10 characters morph the cleanest.
              </p>
            </div>

            {/* BUTTONS */}
            <div className="flex md:flex-col gap-3 md:items-end min-w-[180px]">

              {/* MORPH BUTTON – Gradient Glow + Smooth Press */}
              <button
                onClick={handleMorph}
                className="
                  flex-1 md:flex-none md:w-40 inline-flex items-center justify-center gap-2
                  rounded-2xl bg-gradient-to-r from-purple-500 via-fuchsia-500 to-blue-500 
                  px-5 py-3 text-sm font-semibold text-white
                  shadow-lg shadow-purple-500/30 
                  hover:brightness-110 hover:shadow-purple-500/50
                  active:scale-[0.97]
                  transition-all duration-300
                  relative overflow-hidden
                "
              >
                <span className="absolute inset-0 bg-white/10 opacity-0 hover:opacity-10 transition-opacity" />
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-white" />
                Morph Text
              </button>

              {/* RESET BUTTON – Smooth + Subtle */}
              <button
                onClick={handleReset}
                className="
                  flex-1 md:flex-none md:w-28 inline-flex items-center justify-center gap-2
                  rounded-2xl bg-neutral-900/80 border border-neutral-700 
                  px-5 py-3 text-xs font-medium text-neutral-200
                  hover:bg-neutral-800 hover:border-neutral-600
                  active:scale-[0.97]
                  transition-all duration-300
                "
              >
                <span className="h-1 w-3 rounded-full bg-neutral-500" />
                Reset
              </button>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="flex items-center justify-between text-[0.7rem] text-neutral-500 pb-8">
          <span>Built in React • Powered by RC Tech Solutions</span>
          <span className="hidden sm:inline">Use mouse / trackpad to orbit.</span>
        </footer>

      </div>
    </main>
  );
}
