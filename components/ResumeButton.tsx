'use client';

import { Download, Eye, FileText } from 'lucide-react';
import { useState } from 'react';

interface ResumeButtonProps {
  readonly variant?: 'view' | 'download' | 'both';
  readonly className?: string;
  readonly showIcon?: boolean;
}

export default function ResumeButton({
  variant = 'both',
  className = '',
  showIcon = true,
}: ResumeButtonProps) {
  const [isHovered, setIsHovered] = useState(false);
  const resumePath = '/docs/NGUYEN-XUAN-TRONG-WEB_DEV-2025.pdf';

  const handleView = () => {
    window.open(resumePath, '_blank', 'noopener,noreferrer');
  };

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = resumePath;
    link.download = 'NGUYEN-XUAN-TRONG-WEB_DEV-2025.pdf';
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  if (variant === 'view') {
    return (
      <button
        onClick={handleView}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className={`inline-flex transform cursor-pointer items-center justify-center gap-2 rounded-xl border border-white/20 bg-linear-to-r from-emerald-500 to-teal-500 px-6 py-3 text-sm font-medium text-white shadow-lg transition-all duration-300 ease-in-out hover:scale-105 hover:from-emerald-600 hover:to-teal-600 hover:shadow-xl focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 focus:ring-offset-gray-900 focus:outline-none ${className} `}
        aria-label="View Resume"
      >
        {showIcon && (
          <Eye
            size={18}
            className={`transition-transform duration-200 ${isHovered ? 'scale-110' : ''}`}
          />
        )}
        View Resume
      </button>
    );
  }

  if (variant === 'download') {
    return (
      <button
        onClick={handleDownload}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className={`inline-flex transform items-center justify-center gap-2 rounded-xl border border-white/20 bg-linear-to-r from-blue-500 to-indigo-500 px-6 py-3 text-sm font-medium text-white shadow-lg transition-all duration-300 ease-in-out hover:scale-105 hover:from-blue-600 hover:to-indigo-600 hover:shadow-xl focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-gray-900 focus:outline-none ${className} `}
        aria-label="Download Resume"
      >
        {showIcon && (
          <Download
            size={18}
            className={`transition-transform duration-200 ${isHovered ? 'translateY(-1)' : ''}`}
          />
        )}
        Download Resume
      </button>
    );
  }

  // Default: both buttons
  return (
    <div className={`flex gap-3 ${className}`}>
      <button
        onClick={handleView}
        className="inline-flex transform items-center justify-center gap-2 rounded-xl border border-white/20 bg-linear-to-r from-emerald-500 to-teal-500 px-4 py-2.5 text-sm font-medium text-white shadow-lg transition-all duration-300 ease-in-out hover:scale-105 hover:from-emerald-600 hover:to-teal-600 hover:shadow-xl focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 focus:ring-offset-gray-900 focus:outline-none"
        aria-label="View Resume"
      >
        {showIcon && <Eye size={16} />}
        <span className="hidden sm:inline">View</span>
        <FileText
          size={16}
          className="sm:hidden"
        />
      </button>

      <button
        onClick={handleDownload}
        className="inline-flex transform items-center justify-center gap-2 rounded-xl border border-white/20 bg-linear-to-r from-blue-500 to-indigo-500 px-4 py-2.5 text-sm font-medium text-white shadow-lg transition-all duration-300 ease-in-out hover:scale-105 hover:from-blue-600 hover:to-indigo-600 hover:shadow-xl focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-gray-900 focus:outline-none"
        aria-label="Download Resume"
      >
        {showIcon && <Download size={16} />}
        <span className="hidden sm:inline">Download</span>
        <Download
          size={16}
          className="sm:hidden"
        />
      </button>
    </div>
  );
}
