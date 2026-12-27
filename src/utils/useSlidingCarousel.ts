import { useCallback, useEffect, useRef, useState } from 'react';
import type { TransitionEvent } from 'react';

interface UseSlidingCarouselOptions {
  itemCount: number;
  resetKey?: string | number;
  enabled?: boolean;
}

export function useSlidingCarousel({
  itemCount,
  resetKey,
  enabled = true,
}: UseSlidingCarouselOptions) {
  const [index, setIndex] = useState(0);
  const [animate, setAnimate] = useState(true);
  const [cycleKey, setCycleKey] = useState(0);
  const rafRef1 = useRef<number | null>(null);
  const rafRef2 = useRef<number | null>(null);
  const prevResetRef = useRef(resetKey);

  const clearRafs = useCallback(() => {
    if (rafRef1.current !== null) {
      cancelAnimationFrame(rafRef1.current);
      rafRef1.current = null;
    }
    if (rafRef2.current !== null) {
      cancelAnimationFrame(rafRef2.current);
      rafRef2.current = null;
    }
  }, []);

  useEffect(() => clearRafs, [clearRafs]);

  useEffect(() => {
    if (prevResetRef.current !== resetKey) {
      prevResetRef.current = resetKey;
      clearRafs();
      setAnimate(false);
      setIndex(0);
      setCycleKey((k) => k + 1);
      rafRef1.current = requestAnimationFrame(() => {
        rafRef2.current = requestAnimationFrame(() => {
          setAnimate(true);
        });
      });
    }
  }, [resetKey, clearRafs]);

  const scheduleEnableAnimate = useCallback(
    (cb?: () => void) => {
      clearRafs();
      rafRef1.current = requestAnimationFrame(() => {
        rafRef2.current = requestAnimationFrame(() => {
          setAnimate(true);
          cb?.();
        });
      });
    },
    [clearRafs]
  );

  const next = useCallback(() => {
    if (!enabled || itemCount <= 1) return;
    setAnimate(true);
    setIndex((prev) => {
      if (prev >= itemCount) {
        return prev;
      }
      return prev + 1;
    });
    setCycleKey((k) => k + 1);
  }, [enabled, itemCount]);

  const prev = useCallback(() => {
    if (!enabled || itemCount <= 1) return;
    setCycleKey((k) => k + 1);
    if (index === 0) {
      clearRafs();
      setAnimate(false);
      setIndex(itemCount);
      scheduleEnableAnimate(() => {
        setIndex(itemCount - 1);
      });
    } else {
      setAnimate(true);
      setIndex((curr) => Math.max(0, curr - 1));
    }
  }, [enabled, itemCount, index, clearRafs, scheduleEnableAnimate]);

  const handleTransitionEnd = useCallback(
    (e: TransitionEvent<HTMLDivElement>) => {
      if (e.target !== e.currentTarget || e.propertyName !== 'transform') return;
      if (!enabled || itemCount <= 1) return;
      if (index >= itemCount) {
        setAnimate(false);
        setIndex(0);
        scheduleEnableAnimate();
      }
    },
    [enabled, itemCount, index, scheduleEnableAnimate]
  );

  const resetCycle = useCallback(() => {
    setCycleKey((k) => k + 1);
  }, []);

  return {
    index,
    animate,
    cycleKey,
    next,
    prev,
    handleTransitionEnd,
    resetCycle,
  };
}
