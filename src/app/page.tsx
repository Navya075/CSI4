import React from 'react';

export default function Home() {
  // Generating some "stars" for the background decoration
  const stars = Array.from({ length: 100 }).map((_, i) => ({
    id: i,
    top: `${Math.random() * 100}%`,
    left: `${Math.random() * 100}%`,
    size: `${Math.random() * 2 + 1}px`,
    duration: `${Math.random() * 3 + 2}s`,
    delay: `${Math.random() * 5}s`,
  }));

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
            Round 3 - SPACE
          </h1>
          <p className="text-lg md:text-xl font-light tracking-wide text-[#2D005A] opacity-60 italic">
            "Not everything is meant to be seen."
          </p>
        </div>

        <div className="pt-12">
          {/* 
            The hidden message. 
            Default color is set in CSS to match background exactly (#1D151E).
            Selection styling in globals.css makes it visible.
          */}
          <p className="hidden-text text-2xl md:text-3xl font-bold tracking-tighter transition-all duration-300">
            THE KEY IS 2
          </p>
        </div>
      </div>

      {/* Instructions Overlay (Subtle) */}
      <footer className="absolute bottom-8 text-[#2D005A] text-xs opacity-20 uppercase tracking-[0.2em] pointer-events-none">
        Deep in the void, shadows reveal the truth.
      </footer>
    </main>
  );
}
