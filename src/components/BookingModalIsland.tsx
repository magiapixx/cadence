import { useEffect, useState } from 'react';
import { BookingModal } from './BookingModal';
import { BOOKING_REQUEST_EVENT } from '../utils/siteEvents';
import type { BookingRequestDetail } from '../utils/siteEvents';

function isBookingRequestDetail(value: unknown): value is BookingRequestDetail {
  if (
    value === null ||
    typeof value !== 'object' ||
    !('contextLabel' in value) ||
    typeof value.contextLabel !== 'string'
  ) {
    return false;
  }

  return !('subtitle' in value) || typeof value.subtitle === 'string';
}

export function BookingModalIsland() {
  const [request, setRequest] = useState<BookingRequestDetail | null>(null);

  useEffect(() => {
    const handleBookingRequest = (event: Event) => {
      if (
        event instanceof CustomEvent &&
        isBookingRequestDetail(event.detail)
      ) {
        setRequest(event.detail);
      }
    };

    window.addEventListener(BOOKING_REQUEST_EVENT, handleBookingRequest);
    return () =>
      window.removeEventListener(BOOKING_REQUEST_EVENT, handleBookingRequest);
  }, []);

  return (
    <BookingModal
      isOpen={request !== null}
      contextLabel={request?.contextLabel ?? ''}
      subtitle={request?.subtitle}
      onClose={() => setRequest(null)}
    />
  );
}
