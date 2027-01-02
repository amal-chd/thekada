import { useEffect } from "react";
import type Lenis from "lenis";
import "./kada-kit.css";

/**
 * Eased wheel scrolling for every Kada website (the feel thekada.in had).
 * Touch keeps native momentum; reduced-motion users get plain scrolling;
 * nested scroll areas (menus, sheets, code blocks) scroll on their own.
 * Call once from the app root.
 */
export function useSmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Phones and tablets scroll natively, so they never download this.
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const win = window as unknown as { lenis?: Lenis };
    let lenis: Lenis | undefined;
    let gone = false;
    // Re-measure as lazy routes and images change the page height.
    const ro = new ResizeObserver(() => lenis?.resize());

    import("lenis").then(({ default: SmoothScroll }) => {
      if (gone) return;
      lenis = new SmoothScroll({
        // Follow-the-wheel smoothing (lerp) rather than a fixed 1.1s glide: still
        // eased, but the page settles within ~0.5s of the last wheel tick
        // instead of drifting on for well over a second.
        lerp: 0.14,
        smoothWheel: true,
        allowNestedScroll: true,
        // Ease to in-page anchors ("#contact-sales") instead of jumping.
        anchors: { offset: -72 },
        autoRaf: true,
      });
      win.lenis = lenis;
      ro.observe(document.body);
    });

    return () => {
      gone = true;
      ro.disconnect();
      lenis?.destroy();
      delete win.lenis;
    };
  }, []);
}
