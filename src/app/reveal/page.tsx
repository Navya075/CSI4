'use client';

import React, { useState, useEffect } from 'react';
import { Key } from 'lucide-react';
import Link from 'next/link';

export default function RevealPage() {
  const [stars, setStars] = useState<{ id: number; top: string; left: string; size: string; duration: string; delay: string }[]>([]);

  useEffect(() => {
    const generatedStars = Array.from({ length: 120 }).map((_, i) => ({
      id: i,
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      size: `${Math.random() * 2 + 1}px`,
      duration: `${Math.random() * 4 + 2}s`,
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

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#3862F7]/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 text-center space-y-12 animate-in fade-in zoom-in duration-700">
        <div className="flex justify-center mb-4">
          <div className="p-4 rounded-full bg-[#3862F7]/10 border border-[#3862F7]/20 animate-pulse">
            <Key className="w-12 h-12 text-[#3862F7]" />
          </div>
        </div>

        <div className="space-y-4 max-w-lg mx-auto">
          <h2 className="text-sm md:text-base font-light tracking-[0.2em] text-white/50 uppercase leading-relaxed">
            The final part of the code has been revealed
          </h2>
          <h1 className="text-[8rem] md:text-[12rem] font-black tracking-tighter uppercase cosmic-heading leading-none drop-shadow-[0_0_40px_rgba(92,0,184,0.4)]">
            R
          </h1>
        </div>

        <div className="pt-12">
          <Link 
            href="/success" 
            className="group relative inline-flex items-center justify-center px-10 py-3 font-bold text-white transition-all duration-300 bg-transparent border border-[#3862F7]/50 rounded-full hover:bg-[#3862F7] hover:border-[#3862F7]"
          >
            <span className="relative z-10 tracking-[0.3em] uppercase text-xs">Proceed to Completion</span>
          </Link>
        </div>
      </div>

      <footer className="absolute bottom-8 text-[#2D005A] text-[10px] uppercase tracking-[0.4em] opacity-40">
        FINAL ROUND SEQUENCE // TERMINATING CIPHER
      </footer>
    </main>
  );
}
