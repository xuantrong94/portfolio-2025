'use client';

import { PHONE } from '@/shared/constants';
import { Phone } from 'lucide-react';
import { useState } from 'react';

interface CallButtonProps {
  readonly phoneNumber?: string;
  readonly className?: string;
}

export default function CallButton({
  phoneNumber = PHONE,
  className = '',
}: CallButtonProps) {
  const [isHovered, setIsHovered] = useState(false);

  const handleCall = () => {
    window.open(`tel:${phoneNumber}`, '_self');
  };

  return (
    <button
      onClick={handleCall}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`group fixed right-6 bottom-6 z-50 flex h-14 w-14 transform items-center justify-center rounded-full border-2 border-white/20 bg-emerald-500 shadow-lg transition-all duration-300 ease-in-out hover:scale-110 hover:border-white/40 hover:bg-emerald-600 hover:shadow-xl ${className} cursor-pointer overflow-hidden`}
      aria-label={`Call ${phoneNumber}`}
      title={`Call ${phoneNumber}`}
    >
      <Phone
        size={24}
        className={`text-white transition-transform duration-200 ${isHovered ? 'rotate-12' : ''} `}
      />

      {/* Ripple effect on click */}
      <div className="absolute inset-0 scale-0 rounded-full bg-white/20 transition-transform duration-150 group-active:scale-100" />

      {/* Pulse animation */}
      <div className="absolute inset-0 animate-ping rounded-full bg-emerald-500/30" />
    </button>
  );
}
