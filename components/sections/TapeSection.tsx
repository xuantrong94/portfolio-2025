'use client';
import { Sparkle } from 'lucide-react';

const words = [
  'Performant',
  'Accessible',
  'Secure',
  'Interactive',
  'Scalable',
  'User Friendly',
  'Maintainable',
  'Search Engine Optimized',
  'Responsive',
  'Reliable',
];

export default function TapeSection() {
  return (
    <div className="overflow-hidden bg-gray-900 py-16 lg:py-32">
      <div className="relative">
        {/* Decorative background elements */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 left-1/4 h-72 w-72 animate-pulse rounded-full bg-emerald-200 opacity-20 mix-blend-multiply blur-3xl filter"></div>
          <div
            className="absolute top-0 right-1/4 h-72 w-72 animate-pulse rounded-full bg-sky-200 opacity-20 mix-blend-multiply blur-3xl filter"
            style={{ animationDelay: '1s' }}
          ></div>
        </div>

        {/* Main tape */}
        <div className="relative -mx-1 -rotate-2 transform bg-gradient-to-r from-emerald-400 via-teal-400 to-sky-400 shadow-2xl transition-transform duration-700 ease-out hover:rotate-0">
          {/* Shine effect overlay */}
          <div className="animate-shine absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-20"></div>

          {/* Top edge highlight */}
          <div className="absolute top-0 right-0 left-0 h-1 bg-gradient-to-r from-transparent via-white to-transparent opacity-60"></div>

          <div className="flex mask-[linear-gradient(to_right,transparent,black_5%,black_95%,transparent)]">
            {/* First set of words */}
            <div className="flex flex-none animate-[scroll_30s_linear_infinite] gap-6 px-3 py-4">
              {[...words, ...words].map((word, idx) => (
                <div
                  key={`${word}-${idx}`}
                  className="group inline-flex items-center gap-4"
                >
                  <span className="text-base font-black tracking-wide text-gray-900 uppercase transition-transform duration-300 group-hover:scale-110 lg:text-lg">
                    {word}
                  </span>
                  <Sparkle
                    className="size-6 -rotate-12 text-gray-900 transition-all duration-300 group-hover:scale-125 group-hover:rotate-12 lg:size-7"
                    fill="currentColor"
                  />
                </div>
              ))}
            </div>

            {/* Second set for seamless loop */}
            <div className="flex flex-none animate-[scroll_30s_linear_infinite] gap-6 px-3 py-4">
              {[...words, ...words].map((word, idx) => (
                <div
                  key={`${word}-${idx}-dup`}
                  className="group inline-flex items-center gap-4"
                >
                  <span className="text-base font-black tracking-wide text-gray-900 uppercase transition-transform duration-300 group-hover:scale-110 lg:text-lg">
                    {word}
                  </span>
                  <Sparkle
                    className="size-6 -rotate-12 text-gray-900 transition-all duration-300 group-hover:scale-125 group-hover:rotate-12 lg:size-7"
                    fill="currentColor"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Bottom edge shadow */}
          <div className="absolute right-0 bottom-0 left-0 h-1 bg-gradient-to-r from-transparent via-black to-transparent opacity-20"></div>
        </div>
      </div>

      <style jsx>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        @keyframes shine {
          0% {
            transform: translateX(-100%) skewX(-15deg);
          }
          100% {
            transform: translateX(200%) skewX(-15deg);
          }
        }

        .animate-shine {
          animation: shine 3s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
