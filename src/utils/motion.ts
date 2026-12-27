/**
 * Temporary global switch to pause all JS-driven animations, smooth scrolling,
 * physics simulations, and auto-advancing sliders across the site.
 *
 * Set back to `false` (and remove `data-animations-disabled="true"` on <html>
 * in src/layouts/SiteLayout.astro) to re-enable all animations.
 */
export const ANIMATIONS_DISABLED = false;

export function isMotionDisabled(): boolean {
  if (ANIMATIONS_DISABLED) return true;
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}
