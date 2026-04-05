'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Home() {
  const [stars, setStars] = useState<{ id: number; top: string; left: string; size: string; duration: string; delay: string }[]>([]);

  useEffect(() => {
    const generatedStars = Array.from({ length: 100 }).map((_, i) => ({
      id: i,
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      size: `${Math.random() * 2 + 1}px`,
      duration: `${Math.random() * 3 + 2}s`,
      delay: `${Math.random() * 5}s`,
    }));
    setStars(generatedStars);
  }, []);

  return (
    <main className="relative min-h-screen flex flex-col items-center justify-center p-4 selection:bg-[#3862F7] selection:text-white">
      {/* Dynamic Star Background */}
      <div className="stars-container">
        {stars.map((star) => (
          <div
            key={star.id}
            className="star animate-twinkle"
            style={{
              top: star.top,
              left: star.left,
              width: star.size,
              height: star.size,
              animationDuration: star.duration,
              animationDelay: star.delay,
            }}
          />
        ))}
      </div>

      {/* Galaxy Glow Elements */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-900/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-900/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Main Content Area */}
      <div className="relative z-10 text-center space-y-8 max-w-2xl animate-float">
        <div className="space-y-4">
          <h1 className="text-4xl md:text-6xl font-bold tracking-widest uppercase cosmic-heading">
            ROUND-SPACE
          </h1>
          <div className="space-y-2">
            <p className="text-lg md:text-xl font-medium tracking-wide text-white/90 italic">
              "Not everything is meant to be seen."
            </p>
            <p className="text-xs md:text-sm font-light tracking-[0.3em] text-white/40 uppercase">
              Try to uncover what lies beneath the surface.
            </p>
          </div>
        </div>

        <div className="pt-12">
          {/* 
            The hidden message. 
            Uses color: transparent from globals.css to be truly invisible until selected.
          */}
          <p className="hidden-text text-2xl md:text-4xl font-bold tracking-[0.5em] transition-all duration-300">
            Q@*D^
          </p>
        </div>

        <div className="pt-16">
          <Link 
            href="/verify" 
            className="text-[#3862F7] text-sm uppercase tracking-widest hover:text-white transition-colors duration-300 border border-[#3862F7]/30 px-6 py-2 rounded-full hover:bg-[#3862F7]/10"
          >
            Enter the Void
          </Link>
        </div>
      </div>

      {/* Instructions Overlay */}
      <footer className="absolute bottom-8 text-[#2D005A] text-xs opacity-20 uppercase tracking-[0.2em] pointer-events-none">
        Deep in the void, shadows reveal the truth.
      </footer>
    </main>
  );
}
