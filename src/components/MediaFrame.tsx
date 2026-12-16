import { useState } from 'react';
import { Activity } from 'lucide-react';

interface MediaFrameProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  fallbackLabel?: string;
}

export function MediaFrame({
  src,
  alt,
  className = '',
  imgClassName = 'w-full h-full object-cover',
  fallbackLabel,
}: MediaFrameProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#1C88BA]/25 via-slate-200 to-[#FF5400]/20 text-slate-700 p-4 ${className}`}
        role="img"
        aria-label={alt}
      >
        <Activity className="w-6 h-6 mb-2 text-[#FF5400]" aria-hidden="true" />
        <span className="text-xs font-medium text-center">{fallbackLabel || alt}</span>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={imgClassName}
      />
    </div>
  );
}
