import { ArrowRight } from 'lucide-react';
import { isMotionDisabled } from '../utils/motion';

interface AutoPlayNextButtonProps {
  onClick: () => void;
  onAutoAdvance: () => void;
  cycleKey: number;
  paused?: boolean;
  disabled?: boolean;
  ariaLabel: string;
  arrowColorClass?: string;
}

export function AutoPlayNextButton({
  onClick,
  onAutoAdvance,
  cycleKey,
  paused = false,
  disabled = false,
  ariaLabel,
  arrowColorClass = 'text-[#C7F711]',
}: AutoPlayNextButtonProps) {
  const motionDisabled = isMotionDisabled();
  const active = !disabled && !motionDisabled;

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      className="press-feedback group relative w-11 h-11 rounded-full bg-[#0A0A0A] hover:bg-[#1D1D1D] disabled:opacity-40 flex items-center justify-center shrink-0 cursor-pointer transition-colors"
    >
      {active && (
        <svg
          viewBox="0 0 46 46"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 w-full h-full -rotate-90"
        >
          <circle
            cx="23"
            cy="23"
            r="21"
            fill="none"
            stroke="rgba(255,255,255,0.16)"
            strokeWidth="2.5"
          />
          <circle
            key={cycleKey}
            cx="23"
            cy="23"
            r="21"
            fill="none"
            stroke="#C7F711"
            strokeWidth="2.5"
            strokeLinecap="round"
            style={{ animationPlayState: paused ? 'paused' : 'running' }}
            onAnimationEnd={onAutoAdvance}
            className="animate-next-ring"
          />
        </svg>
      )}
      <ArrowRight
        key={`arrow-${cycleKey}`}
        className={`relative z-10 w-4 h-4 ${arrowColorClass} ${
          active ? 'animate-arrow-glide' : ''
        } transition-transform duration-200 group-hover:translate-x-0.5`}
        aria-hidden="true"
      />
    </button>
  );
}
