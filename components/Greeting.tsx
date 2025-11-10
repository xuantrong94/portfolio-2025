'use client';
import { useState, useEffect } from 'react';
export default function Greeting() {
  const [loading, setLoading] = useState(true);
  const [scale, setScale] = useState(1);
  const [opacity, setOpacity] = useState(1);

  useEffect(() => {
    // Animation timeline - slower
    const scaleTimer = setTimeout(() => {
      setScale(25); // Scale up dramatically
    }, 1000);

    const fadeTimer = setTimeout(() => {
      setOpacity(0);
    }, 3500);

    const endTimer = setTimeout(() => {
      setLoading(false);
    }, 4500);

    return () => {
      clearTimeout(scaleTimer);
      clearTimeout(fadeTimer);
      clearTimeout(endTimer);
    };
  }, []);
  return (
    <>
      {loading && (
        <div
          className="fixed top-0 left-0 z-50 flex h-screen w-full items-center justify-center overflow-hidden"
          style={{
            backgroundColor: 'oklch(21% 0.034 264.665)',
            opacity: opacity,
            transition: 'opacity 1.2s ease-out',
          }}
        >
          {/* Decorative elements */}
          <div
            className="absolute top-10 left-10 h-32 w-32 rounded-full opacity-30"
            style={{
              border: '2px solid oklch(45% 0.08 264.665)',
              transform: `scale(${scale * 0.5})`,
              transition: 'transform 3s cubic-bezier(0.34, 1.56, 0.64, 1)',
            }}
          />
          <div
            className="absolute right-10 bottom-10 h-24 w-24 opacity-30"
            style={{
              border: '2px solid oklch(45% 0.08 264.665)',
              transform: `scale(${scale * 0.5}) rotate(45deg)`,
              transition: 'transform 3s cubic-bezier(0.34, 1.56, 0.64, 1)',
            }}
          />
          <div
            className="absolute top-1/2 left-20 h-2 w-2 rounded-full opacity-50"
            style={{
              backgroundColor: 'oklch(55% 0.1 264.665)',
              transform: `scale(${scale * 0.3})`,
              transition: 'transform 3s cubic-bezier(0.34, 1.56, 0.64, 1)',
            }}
          />
          <div
            className="absolute right-32 bottom-1/3 h-3 w-3 rounded-full opacity-50"
            style={{
              backgroundColor: 'oklch(55% 0.1 264.665)',
              transform: `scale(${scale * 0.3})`,
              transition: 'transform 3s cubic-bezier(0.34, 1.56, 0.64, 1)',
            }}
          />
          <div
            className="absolute top-1/4 right-1/4 h-2 w-2 rounded-full opacity-40"
            style={{
              backgroundColor: 'oklch(60% 0.12 264.665)',
              transform: `scale(${scale * 0.25})`,
              transition: 'transform 3s cubic-bezier(0.34, 1.56, 0.64, 1)',
            }}
          />

          {/* Main Text */}
          <div className="pointer-events-none relative z-10 select-none">
            <p
              className="font-serif text-4xl font-bold whitespace-nowrap"
              style={{
                color: 'oklch(85% 0.05 264.665)',
                transform: `scale(${scale})`,
                transition: 'transform 3s cubic-bezier(0.34, 1.56, 0.64, 1)',
                transformOrigin: 'center',
              }}
            >
              Xuan Trong&apos;s Portfolio
            </p>
          </div>

          {/* Additional decorative lines */}
          <div
            className="absolute top-1/2 left-0 h-0.5 w-full opacity-20"
            style={{
              background:
                'linear-gradient(to right, transparent, oklch(55% 0.1 264.665), transparent)',
              transform: `scaleX(${scale * 0.8})`,
              transition: 'transform 3s cubic-bezier(0.34, 1.56, 0.64, 1)',
            }}
          />
          <div
            className="absolute top-1/3 left-0 h-px w-full opacity-15"
            style={{
              background:
                'linear-gradient(to right, transparent, oklch(50% 0.08 264.665), transparent)',
              transform: `scaleX(${scale * 0.6})`,
              transition: 'transform 3s cubic-bezier(0.34, 1.56, 0.64, 1) 0.2s',
            }}
          />
        </div>
      )}
    </>
  );
}
