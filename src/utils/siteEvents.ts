import type Lenis from 'lenis';

export const BOOKING_REQUEST_EVENT = 'cadence:booking-request';

export interface BookingRequestDetail {
  contextLabel: string;
  subtitle?: string;
}

declare global {
  interface Window {
    cadenceLenis?: Lenis;
  }
}

export function requestBooking(contextLabel: string, subtitle?: string) {
  window.dispatchEvent(
    new CustomEvent<BookingRequestDetail>(BOOKING_REQUEST_EVENT, {
      detail: {
        contextLabel,
        ...(subtitle === undefined ? {} : { subtitle }),
      },
    })
  );
}

export function navigateToSection(sectionId: string) {
  if (window.cadenceLenis) {
    if (sectionId === 'top') {
      window.cadenceLenis.scrollTo(0);
      return;
    }

    const target = document.getElementById(sectionId);
    if (target) {
      window.cadenceLenis.scrollTo(target, { offset: -32 });
    }
    return;
  }

  const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ? 'auto'
    : 'smooth';

  if (sectionId === 'top') {
    window.scrollTo({ top: 0, behavior });
    return;
  }

  const target = document.getElementById(sectionId);
  if (!target) {
    return;
  }

  const targetTop = target.getBoundingClientRect().top + window.scrollY - 32;
  window.scrollTo({ top: targetTop, behavior });
}
