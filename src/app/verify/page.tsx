'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { ShieldAlert, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function VerifyCode() {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [code, setCode] = useState('');
  const [status, setStatus] = useState<'idle' | 'error'>('idle');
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
    
    // Focus the input after hydration to avoid browser-injected attribute mismatches
    inputRef.current?.focus();
  }, []);

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    // Answer is Q28D6
    if (code.trim().toUpperCase() === 'Q28D6') {
      router.push('/reveal');
    } else {
      setStatus('error');
    }
  };

  return (
    <main className="relative min-h-screen flex flex-col items-center justify-center p-4">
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

      <div className="relative z-10 w-full max-w-md animate-float">
        <Link href="/" className="inline-flex items-center text-[#3862F7] text-sm mb-8 hover:text-white transition-colors">
          <ArrowLeft className="w-4 h-4 mr-2" />
          GO BACK
        </Link>

        <Card className="bg-black/40 border-[#2D005A] backdrop-blur-xl shadow-2xl">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl font-bold tracking-widest text-white uppercase">Enter the Key</CardTitle>
            <CardDescription className="text-[#3862F7] opacity-80">
              Enter the cosmic code you discovered in the shadows.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <form onSubmit={handleVerify} className="space-y-4">
              <div className="space-y-2">
                <Input
                  ref={inputRef}
                  type="text"
                  placeholder="TYPE THE CODE HERE"
                  value={code}
                  onChange={(e) => {
                    setCode(e.target.value);
                    if (status !== 'idle') setStatus('idle');
                  }}
                  className="bg-black/60 border-[#2D005A] text-white text-center tracking-widest focus:ring-[#3862F7] placeholder:text-[#2D005A]/50 uppercase"
                />
              </div>
              <Button 
                type="submit" 
                className="w-full bg-[#3862F7] hover:bg-[#3862F7]/80 text-white font-bold tracking-widest transition-all duration-300"
              >
                UNLOCK
              </Button>
            </form>

            {status === 'error' && (
              <Alert variant="destructive" className="bg-red-900/20 border-red-500/50 flex items-center gap-2">
                <ShieldAlert className="h-4 w-4" />
                <AlertDescription className="font-medium">
                  Incorrect code sequence.
                </AlertDescription>
              </Alert>
            )}
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
