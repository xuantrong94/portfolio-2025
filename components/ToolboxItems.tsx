import { cn } from '@/utils/cn';
import Image from 'next/image';
import { Fragment } from 'react/jsx-runtime';
export default function ToolboxItems({
  toolboxItems,
  className = '',
  itemsWrapperClassName = '',
  animationDirection = 'left',
}: {
  readonly toolboxItems: ReadonlyArray<{
    readonly title: string;
    readonly icon: string;
  }>;
  readonly className?: string;
  readonly itemsWrapperClassName?: string;
  readonly animationDirection?: 'left' | 'right';
}) {
  return (
    <div
      className={cn(
        'flex overflow-x-auto mask-[linear-gradient(to_right,transparent,black_10%,black_90%,transparent)] pb-2',
        className
      )}
    >
      <div
        className={cn(
          'flex flex-none gap-6 py-0.5 pr-6',
          animationDirection === 'left'
            ? 'animate-move-left'
            : 'animate-move-right',
          itemsWrapperClassName
        )}
      >
        {Array.from({ length: 2 }, (_, index) => (
          <Fragment key={`group-${index}`}>
            {toolboxItems.map((item, itemIndex) => (
              <div
                key={`${item.title}-${index}-${itemIndex}`}
                className="inline-flex items-center gap-4 rounded-lg px-3 py-2 outline outline-white/10"
              >
                <Image
                  src={item.icon}
                  alt={item.title}
                  className="size-10"
                  width={256}
                  height={256}
                />
                <span className="font-semibold">{item.title}</span>
              </div>
            ))}
          </Fragment>
        ))}
      </div>
    </div>
  );
}
