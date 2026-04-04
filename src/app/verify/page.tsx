'use client';

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { ShieldAlert, CheckCircle2, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function VerifyCode() {
  const [code, setCode] = useState('');
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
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

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    // Answer is 9Q4 W7 610
    if (code.trim().toUpperCase() === '9Q4 W7 610') {
      setStatus('success');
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
          BACK TO VOID
        </Link>

        <Card className="bg-black/40 border-[#2D005A] backdrop-blur-xl shadow-2xl">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl font-bold tracking-widest text-white uppercase">Authentication</CardTitle>
            <CardDescription className="text-[#3862F7] opacity-80">
              Enter the cosmic sequence hidden in the shadows.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <form onSubmit={handleVerify} className="space-y-4">
              <div className="space-y-2">
                <Input
                  type="text"
                  placeholder="CODE SEQUENCE"
                  value={code}
                  onChange={(e) => {
                    setCode(e.target.value);
                    if (status !== 'idle') setStatus('idle');
                  }}
                  className="bg-black/60 border-[#2D005A] text-white text-center tracking-widest focus:ring-[#3862F7] placeholder:text-[#2D005A]/50"
                  autoFocus
                />
              </div>
              <Button 
                type="submit" 
                className="w-full bg-[#3862F7] hover:bg-[#3862F7]/80 text-white font-bold tracking-widest transition-all duration-300"
              >
                VERIFY CIPHER
              </Button>
            </form>

            {status === 'success' && (
              <Alert className="bg-green-900/20 border-green-500/50 text-green-400">
                <CheckCircle2 className="h-4 w-4" />
                <AlertTitle>Success!</AlertTitle>
                <AlertDescription>
                  Congrats ch 3 completed. The transmission is clear.
                </AlertDescription>
              </Alert>
            )}

            {status === 'error' && (
              <Alert variant="destructive" className="bg-red-900/20 border-red-500/50">
                <ShieldAlert className="h-4 w-4" />
                <AlertTitle>Access Denied</AlertTitle>
                <AlertDescription>
                  Incorrect code sequence. The void rejects your input.
                </AlertDescription>
              </Alert>
            )}
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
