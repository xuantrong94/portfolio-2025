import { cn } from '@/utils/cn';
import { Sparkle } from 'lucide-react';

export default function CardHeader({
  title,
  description,
  className = '',
}: Readonly<{
  title: string;
  description: string;
  className?: string;
}>) {
  return (
    <div className={cn('flex flex-col', className)}>
      <div className="inline-flex items-center gap-2">
        <Sparkle className="mb-2 inline-block h-6 w-6 text-emerald-400" />
        <h3 className="font-serif text-3xl">{title}</h3>
      </div>
      <p className="mt-2 text-sm text-white/60 md:text-base">{description}</p>
    </div>
  );
}
