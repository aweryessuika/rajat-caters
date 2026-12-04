"use client";

import { useEffect, useRef } from "react";

/** How many words are "in flight" at once: higher = a softer, wider wave. */
const SOFTNESS = 3.2;
/** Follow factor per frame: the wave trails the scroll slightly so it feels inked in, never jittery. */
const FOLLOW = 0.16;

/**
 * A paragraph that inks itself in, word by word, as it moves through the reading zone.
 * One scroll measurement drives a single --p custom property per word (0 hidden → 1 normal text);
 * the look (opacity, blur, lift, a gold glint on the words being revealed) lives in globals.css.
 * A plain copy of the sentence stays in the DOM for screen readers; the split words are hidden from them.
 */
export default function ScrubText({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const words = text.split(" ");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const spans = Array.from(el.querySelectorAll<HTMLSpanElement>(".scrub-word"));
    const n = spans.length;
    const last = new Float32Array(n).fill(-1);

    const paint = (reveal: number) => {
      const head = reveal * (n + SOFTNESS);
      for (let i = 0; i < n; i++) {
        const local = Math.min(1, Math.max(0, (head - i) / SOFTNESS));
        const rounded = Math.round(local * 100) / 100;
        if (rounded === last[i]) continue;
        last[i] = rounded;
        spans[i].style.setProperty("--p", String(rounded));
        spans[i].dataset.state = rounded >= 1 ? "done" : rounded <= 0 ? "idle" : "live";
      }
    };

    if (reduced.matches) {
      paint(1);
      return;
    }

    let target = 0;
    let shown = 0;
    let frame = 0;
    let visible = false;

    const measure = () => {
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // Starts as the first line enters the lower part of the screen, finishes once the last line passes 58%.
      const start = vh * 0.9;
      const end = vh * 0.58;
      const travel = start - end + r.height;
      target = Math.min(1, Math.max(0, (start - r.top) / travel));
    };

    const tick = () => {
      shown += (target - shown) * FOLLOW;
      if (Math.abs(target - shown) < 0.0005) shown = target;
      paint(shown);
      frame = shown === target ? 0 : requestAnimationFrame(tick);
    };

    const onScroll = () => {
      if (!visible) return;
      measure();
      if (!frame) frame = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) onScroll();
      },
      { rootMargin: "20% 0px 20% 0px" },
    );
    io.observe(el);

    measure();
    shown = target;
    paint(shown);

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [text]);

  return (
    <p ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((w, i) => (
          <span key={`${w}-${i}`}>
            {i > 0 && " "}
            <span className="scrub-word">{w}</span>
          </span>
        ))}
      </span>
    </p>
  );
}
