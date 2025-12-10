"use client";

import React, { useState } from "react";
import ParticleMorphScene from "./components/ParticleMorphScene";

export default function Home() {
  const [displayText, setDisplayText] = useState("RAHUL");
  const [inputText, setInputText] = useState("RAHUL");
  const [mode, setMode] = useState("sphere");

  return (
    <main className="min-h-screen w-full text-white flex items-center justify-center px-4">
      <div className="w-full max-w-4xl space-y-6">

        <ParticleMorphScene mode={mode} text={displayText} />

        <div className="flex gap-2">
          <input
            className="flex-1 px-4 py-2 rounded-full bg-neutral-900 border border-neutral-700"
            value={inputText}
            onChange={(e) => setInputText(e.target.value.toUpperCase())}
            placeholder="Type text…"
          />

          <button
            className="px-4 py-2 rounded-full bg-purple-600"
            onClick={() => {
              setDisplayText(inputText || "RC TECH");
              setMode("text");
            }}
          >
            Morph
          </button>

          <button
            className="px-4 py-2 rounded-full   bg-neutral-800 border border-neutral-600"
            onClick={() => setMode("sphere")}
          >
            Reset
          </button>
        </div>

      </div>
    </main>
  );
}
