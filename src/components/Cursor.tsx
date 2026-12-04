"use client";

import { useEffect, useRef } from "react";

/** Anything you can click or tap: the ring opens up around it. */
const INTERACTIVE = 'a, button, [role="tab"], [role="button"], summary, label, input[type="range"], [data-cursor="hover"]';
/** Places where the system cursor is the right tool (typing, native pickers): the custom cursor steps aside. */
const NATIVE = 'input:not([type="range"]):not([type="checkbox"]):not([type="radio"]), textarea, select, [contenteditable="true"], iframe';

/** How quickly the ring catches the dot each frame (0–1). Lower = a longer, silkier trail. */
const FOLLOW = 0.2;

/**
 * A quiet, brand-coloured cursor for mouse users: a gold point that sits exactly under the pointer
 * (no lag, so aiming never feels off) and a hairline gold ring that trails it with a little inertia.
 * Over links and buttons the ring opens and the point fades; pressing tightens the ring.
 * Touch devices never see it; under reduced motion the ring stops trailing and simply follows.
 */
export default function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!fine.matches) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dot = dotRef.current;
    const ring = ringRef.current;
    const root = rootRef.current;
    if (!dot || !ring || !root) return;

    document.documentElement.classList.add("has-custom-cursor");

    let x = -100;
    let y = -100;
    let rx = -100;
    let ry = -100;
    let frame = 0;
    let seen = false;

    const place = () => {
      dot.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
    };

    const tick = () => {
      rx += (x - rx) * FOLLOW;
      ry += (y - ry) * FOLLOW;
      if (Math.abs(x - rx) < 0.1 && Math.abs(y - ry) < 0.1) {
        rx = x;
        ry = y;
      }
      place();
      frame = rx === x && ry === y ? 0 : requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x = e.clientX;
      y = e.clientY;
      if (!seen || reduced) {
        // First sighting (or reduced motion): no trail flying in from the corner.
        seen = true;
        rx = x;
        ry = y;
      }
      const target = e.target instanceof Element ? e.target : null;
      root.dataset.state = target?.closest(NATIVE) ? "native" : target?.closest(INTERACTIVE) ? "hover" : "idle";
      root.dataset.visible = "true";
      dot.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      if (!frame) frame = requestAnimationFrame(tick);
    };

    const onDown = () => (root.dataset.pressed = "true");
    const onUp = () => (root.dataset.pressed = "false");
    const onLeave = () => (root.dataset.visible = "false");

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    window.addEventListener("blur", onLeave);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("blur", onLeave);
      document.documentElement.classList.remove("has-custom-cursor");
    };
  }, []);

  return (
    <div ref={rootRef} aria-hidden="true" className="cursor-root" data-state="idle" data-visible="false" data-pressed="false">
      <div ref={ringRef} className="cursor-anchor">
        <span className="cursor-ring" />
      </div>
      <div ref={dotRef} className="cursor-anchor">
        <span className="cursor-dot" />
      </div>
    </div>
  );
}
