/**
 * Shared mutable scroll state read by the R3F scene every frame
 * (avoids re-rendering React on scroll).
 */
export const scrollState = {
  /** 0 at page top → 1 once the hero section has scrolled out of view. */
  heroProgress: 0,
  /** raw scrollY in px */
  y: 0,
  /** lenis velocity, for subtle effects */
  velocity: 0,
}
