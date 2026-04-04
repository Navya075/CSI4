'use client';

import React, { useState, useEffect } from 'react';
import { Trophy, Sparkles, Star, Rocket } from 'lucide-react';
import Link from 'next/link';

export default function SuccessPage() {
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
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/20 rounded-full blur-[150px] pointer-events-none animate-pulse" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-purple-600/20 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative z-10 text-center space-y-12 animate-in fade-in zoom-in duration-1000">
        <div className="flex justify-center space-x-4 mb-8">
          <Sparkles className="w-12 h-12 text-yellow-400 animate-bounce delay-100" />
          <Trophy className="w-20 h-20 text-[#3862F7] animate-pulse" />
          <Sparkles className="w-12 h-12 text-yellow-400 animate-bounce delay-300" />
        </div>

        <div className="space-y-6">
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter uppercase cosmic-heading">
            CONGRATS
          </h1>
          <h2 className="text-2xl md:text-4xl font-light tracking-[0.3em] text-white opacity-90 uppercase">
            YOU have completed the final round
          </h2>
          <p className="text-[#3862F7] text-lg font-medium tracking-widest uppercase opacity-60 max-w-2xl mx-auto">
            You have decoded the ancient script and mastered the elements.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-8 pt-8">
          <div className="flex flex-col items-center space-y-2">
            <Rocket className="w-8 h-8 text-[#3862F7]" />
            <span className="text-[10px] uppercase tracking-[0.2em] text-white/40">Path Unlocked</span>
          </div>
          <div className="flex flex-col items-center space-y-2">
            <Star className="w-8 h-8 text-[#3862F7]" />
            <span className="text-[10px] uppercase tracking-[0.2em] text-white/40">Master Decoder</span>
          </div>
        </div>

        <div className="pt-16">
          <Link 
            href="/" 
            className="group relative inline-flex items-center justify-center px-12 py-4 font-bold text-white transition-all duration-300 bg-transparent border-2 border-[#3862F7] rounded-full hover:bg-[#3862F7] overflow-hidden"
          >
            <span className="relative z-10 tracking-[0.4em] uppercase text-sm">Finish Chapter</span>
            <div className="absolute inset-0 w-0 h-full transition-all duration-300 bg-[#3862F7] group-hover:w-full" />
          </Link>
        </div>
      </div>

      <footer className="absolute bottom-8 text-[#3862F7] text-[10px] uppercase tracking-[0.5em] opacity-30">
        FINAL ROUND COMPLETE // THE PATH IS OPEN
      </footer>
    </main>
  );
}
