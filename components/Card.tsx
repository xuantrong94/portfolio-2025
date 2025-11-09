import { cn } from '@/utils/cn';
import ImgGrain from '@/assets/images/texture/ImgGrain.jpg';
import { PropsWithChildren } from 'react';
export default function Card({
  className = '',
  children,
}: PropsWithChildren<{
  readonly className?: string;
}>) {
  return (
    <div
      className={cn(
        `relative z-10 mb-8 overflow-hidden rounded-3xl bg-gray-800 p-6 after:pointer-events-none after:absolute after:inset-0 after:-z-10 after:rounded-3xl after:outline after:-outline-offset-2 after:outline-white/20 after:content-['']`,
        className
      )}
    >
      <div
        className="absolute inset-0 -z-10 opacity-5"
        style={{
          backgroundImage: `url(${ImgGrain.src})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      ></div>
      {children}
    </div>
  );
}
