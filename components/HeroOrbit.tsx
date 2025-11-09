import { cn } from '@/utils/cn';
import { PropsWithChildren } from 'react';

export default function HeroOrbit({
  children,
  size,
  rotation,
  shouldOrbit = false,
  duration,
  shouldSpin = false,
  spinDuration = 10,
}: PropsWithChildren<{
  size: number;
  rotation: number;
  duration: number;
  shouldSpin?: boolean;
  spinDuration?: number;
  shouldOrbit?: boolean;
}>) {
  return (
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
      <div
        className={cn(shouldOrbit === true ? 'animate-spin' : '')}
        style={{ animationDuration: `${duration}s` }}
      >
        <div
          className="flex items-start justify-start"
          style={{
            height: `${size}px`,
            width: `${size}px`,
            transform: `rotate(${rotation}deg)`,
          }}
        >
          <div
            className={cn(shouldSpin === true ? 'animate-spin' : '')}
            style={{ animationDuration: `${spinDuration}s` }}
          >
            <div
              className="inline-flex"
              style={{
                transform: `rotate(${rotation * -1}deg)`,
              }}
            >
              {children}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
