import { useState } from 'react';

interface HeadingCapsuleProps {
  src: string;
  tone?: 'light' | 'dark';
  imageClassName?: string;
  widthClass?: string;
  className?: string;
}

export function HeadingCapsule({
  src,
  tone = 'light',
  imageClassName = 'object-center',
  widthClass = 'w-[1.68em]',
  className = '',
}: HeadingCapsuleProps) {
  const [failed, setFailed] = useState(false);

  return (
    <span
      aria-hidden="true"
      className={`inline-flex align-middle ${widthClass} h-[0.76em] mx-[0.14em] -translate-y-[0.06em] rounded-full overflow-hidden shrink-0 ${
        tone === 'dark'
          ? 'bg-white/10 ring-1 ring-white/25 shadow-[0_6px_20px_rgba(0,0,0,0.32)]'
          : 'bg-neutral-200 ring-1 ring-[#0A0A0A]/10 shadow-[0_4px_14px_rgba(10,10,10,0.08)]'
      } ${className}`}
    >
      {!failed ? (
        <img
          src={src}
          alt=""
          width={240}
          height={134}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className={`w-full h-full object-cover ${imageClassName} transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-110`}
        />
      ) : (
        <span
          className={`w-full h-full ${
            tone === 'dark'
              ? 'bg-gradient-to-r from-[#C7F711]/70 via-[#C7F711]/30 to-white/20'
              : 'bg-gradient-to-r from-[#0A0A0A]/15 via-[#C7F711]/55 to-[#0A0A0A]/10'
          }`}
        />
      )}
    </span>
  );
}
