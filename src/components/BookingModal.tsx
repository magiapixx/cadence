import { useEffect, useRef, useState } from 'react';
import { Check, X } from 'lucide-react';
import { validateBookingForm } from '../utils/grangerState';

interface BookingModalProps {
  isOpen: boolean;
  contextLabel: string;
  subtitle?: string;
  onClose: () => void;
}

export function BookingModal({
  isOpen,
  contextLabel,
  subtitle,
  onClose,
}: BookingModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({});
  const [submitted, setSubmitted] = useState(false);
  const [isShaking, setIsShaking] = useState(false);

  const nameInputRef = useRef<HTMLInputElement | null>(null);
  const emailInputRef = useRef<HTMLInputElement | null>(null);
  const shakeTimerRef = useRef<number | null>(null);
  const backdropMouseDownRef = useRef(false);

  useEffect(() => {
    if (!isOpen) return;
    setSubmitted(false);
    setErrors({});
    setIsShaking(false);

    const lenis = window.cadenceLenis;
    lenis?.stop();

    const focusTimer = window.setTimeout(() => {
      nameInputRef.current?.focus();
    }, 40);

    return () => {
      window.clearTimeout(focusTimer);
      if (shakeTimerRef.current !== null) {
        window.clearTimeout(shakeTimerRef.current);
        shakeTimerRef.current = null;
      }
      lenis?.start();
    };
  }, [isOpen, contextLabel]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const triggerShake = () => {
    if (shakeTimerRef.current !== null) {
      window.clearTimeout(shakeTimerRef.current);
    }
    setIsShaking(false);
    window.requestAnimationFrame(() => {
      setIsShaking(true);
      shakeTimerRef.current = window.setTimeout(() => {
        setIsShaking(false);
        shakeTimerRef.current = null;
      }, 360);
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = validateBookingForm({ name, email, contextLabel });
    if (!result.valid) {
      setErrors(result.errors);
      triggerShake();
      if (result.errors.name) {
        nameInputRef.current?.focus();
      } else if (result.errors.email) {
        emailInputRef.current?.focus();
      }
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const handleBackdropMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    backdropMouseDownRef.current = e.target === e.currentTarget;
  };

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (backdropMouseDownRef.current && e.target === e.currentTarget) {
      onClose();
    }
    backdropMouseDownRef.current = false;
  };

  return (
    <div
      data-lenis-prevent
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto p-4 bg-[#0A0A0A]/65 backdrop-blur-xs pointer-events-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onMouseDown={handleBackdropMouseDown}
      onClick={handleBackdropClick}
    >
      <div
        className={`${
          isShaking ? 'animate-shake' : 'animate-modal-pop'
        } w-full max-w-md bg-white rounded-2xl p-8 sm:p-9 shadow-2xl text-[#0A0A0A] pointer-events-auto`}
      >
        <div className="flex items-start justify-between gap-4 pb-6">
          <div>
            <p className="text-xs font-medium text-neutral-500">
              Cadence Padel Club
            </p>
            <h3
              id="booking-modal-title"
              className="font-display text-2xl font-medium tracking-tight mt-1.5"
            >
              {contextLabel}
            </h3>
            {subtitle && (
              <p className="text-xs text-neutral-500 mt-1">{subtitle}</p>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="press-feedback w-8 h-8 rounded-full bg-neutral-100 flex items-center justify-center text-neutral-500 hover:text-[#0A0A0A] cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {submitted ? (
          <div className="animate-crossfade py-8 text-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-[#C7F711] text-[#0A0A0A] mx-auto flex items-center justify-center">
              <Check className="w-5 h-5 stroke-[2.2]" aria-hidden="true" />
            </div>
            <h4 className="font-display text-xl font-medium">
              Court Request Received
            </h4>
            <p className="text-sm text-neutral-600 leading-relaxed">
              We sent confirmation details for{' '}
              <span className="font-medium text-[#0A0A0A]">{contextLabel}</span>{' '}
              to <span className="font-medium text-[#0A0A0A]">{email}</span>.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="press-feedback mt-3 px-7 py-2.5 rounded-full bg-[#0A0A0A] text-white text-xs font-semibold hover:bg-neutral-800 cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="pt-6 space-y-5">
            <div>
              <label
                htmlFor="cadence-name"
                className="block text-xs font-medium text-neutral-600 mb-1"
              >
                Full Name
              </label>
              <input
                ref={nameInputRef}
                id="cadence-name"
                name="name"
                type="text"
                autoComplete="name"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                }}
                placeholder="Jordan Avery"
                className="w-full px-4 py-3 rounded-xl bg-[#F5F6F2] text-base sm:text-sm text-[#0A0A0A] caret-[#0A0A0A] placeholder:text-neutral-400 focus:outline-none focus:bg-neutral-200/75 transition-colors"
              />
              {errors.name && (
                <p className="mt-1.5 text-xs text-red-600">{errors.name}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="cadence-email"
                className="block text-xs font-medium text-neutral-600 mb-1"
              >
                Email Address
              </label>
              <input
                ref={emailInputRef}
                id="cadence-email"
                name="email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                }}
                placeholder="jordan@example.com"
                className="w-full px-4 py-3 rounded-xl bg-[#F5F6F2] text-base sm:text-sm text-[#0A0A0A] caret-[#0A0A0A] placeholder:text-neutral-400 focus:outline-none focus:bg-neutral-200/75 transition-colors"
              />
              {errors.email && (
                <p className="mt-1.5 text-xs text-red-600">{errors.email}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="cadence-notes"
                className="block text-xs font-medium text-neutral-600 mb-1"
              >
                Level &amp; Preferred Format (Optional)
              </label>
              <input
                id="cadence-notes"
                name="notes"
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Intermediate, Americano, Private Clinic, Doubles"
                className="w-full px-4 py-3 rounded-xl bg-[#F5F6F2] text-base sm:text-sm text-[#0A0A0A] caret-[#0A0A0A] placeholder:text-neutral-400 focus:outline-none focus:bg-neutral-200/75 transition-colors"
              />
            </div>

            <div className="pt-4 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="press-feedback px-4 py-2.5 text-xs font-medium text-neutral-500 hover:text-[#0A0A0A] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="press-feedback px-6 py-3 rounded-full bg-[#C7F711] hover:bg-[#D4FF2B] text-[#0A0A0A] text-xs font-semibold cursor-pointer"
              >
                Confirm Request
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
