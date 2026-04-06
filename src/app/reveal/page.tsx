'use client';

import React, { useState, useEffect } from 'react';
import { Sparkles, Star, Rocket } from 'lucide-react';

export default function RevealPage() {
  const [stars, setStars] = useState<{ id: number; top: string; left: string; size: string; duration: string; delay: string }[]>([]);

  useEffect(() => {
    const generatedStars = Array.from({ length: 150 }).map((_, i) => ({
      id: i,
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      size: `${Math.random() * 3 + 1}px`,
      duration: `${Math.random() * 3 + 2}s`,
      delay: `${Math.random() * 5}s`,
    }));
    setStars(generatedStars);
  }, []);

  return (
    <main className="relative min-h-screen flex flex-col items-center justify-center p-4 overflow-hidden">
      {/* Background decoration */}
      <div className="stars-container fixed inset-0">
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

      {/* Galactic Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[150px] pointer-events-none animate-pulse" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-purple-600/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative z-10 text-center space-y-12 animate-in fade-in zoom-in duration-1000">
        <div className="flex justify-center space-x-6 mb-8">
          <Sparkles className="w-10 h-10 text-yellow-400/60 animate-bounce delay-100" />
          <Star className="w-12 h-12 text-[#3862F7] animate-pulse" />
          <Sparkles className="w-10 h-10 text-yellow-400/60 animate-bounce delay-300" />
        </div>

        <div className="space-y-8">
           <p className="text-sm md:text-base font-light tracking-[0.3em] text-white/50 uppercase">
            The final part of the code has been revealed
          </p>
          
          <h1 className="text-8xl md:text-[12rem] font-black tracking-tighter uppercase cosmic-heading animate-pulse">
            R
          </h1>

          <p className="text-[#3862F7] text-lg md:text-xl font-medium tracking-[0.4em] uppercase opacity-80 max-w-2xl mx-auto">
            YOU HAVE MASTERED ALL 5 ELEMENTS.
          </p>
        </div>

        <div className="flex justify-center gap-12 pt-12">
          <div className="flex flex-col items-center space-y-3">
            <Rocket className="w-8 h-8 text-[#3862F7] opacity-50" />
            <span className="text-[10px] uppercase tracking-[0.3em] text-white/30">Journey Complete</span>
          </div>
        </div>
      </div>

      <footer className="absolute bottom-8 text-[#3862F7] text-[10px] uppercase tracking-[0.6em] opacity-20">
        FINAL SEQUENCE IDENTIFIED // VOID STABILIZED
      </footer>
    </main>
  );
}
