"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Expand, Pause, Play, X } from "lucide-react";
import { GALLERY, frameSrc, type GalleryItem } from "@/lib/content";
import { lockScroll, unlockScroll } from "@/lib/scroll";
import { Eyebrow, FadeUp, WordReveal } from "@/components/ui/Reveal";

function Card({ item, index, onOpen }: { item: GalleryItem; index: number; onOpen: (i: number) => void }) {
  return (
    <li className="w-[78vw] max-w-[460px] shrink-0 md:w-[30vw]">
      <button
        type="button"
        onClick={() => onOpen(index)}
        aria-label={`Open photo: ${item.title}`}
        className="group relative block w-full text-left"
      >
        <span className="relative block aspect-[4/5] overflow-hidden bg-navy">
          <Image
            src={frameSrc(item.frame)}
            alt={item.caption}
            fill
            sizes="(max-width: 768px) 78vw, 30vw"
            draggable={false}
            className="object-cover transition-transform duration-[900ms] ease-out-expo group-hover:scale-[1.05]"
            style={{ objectPosition: item.position }}
          />
          <span aria-hidden="true" className="absolute inset-0 ring-1 ring-inset ring-gold/30" />
          <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-navy/70 to-transparent" />
          <span
            aria-hidden="true"
            className="absolute right-4 top-4 flex size-10 items-center justify-center bg-paper/90 text-ink opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
          >
            <Expand className="size-4" strokeWidth={1.5} />
          </span>
        </span>
        <span className="mt-5 flex items-baseline gap-4">
          <span className="eyebrow text-gold-deep">0{index + 1}</span>
          <span className="font-display text-2xl font-normal leading-tight md:text-3xl">{item.title}</span>
        </span>
      </button>
    </li>
  );
}

/** Autoplay speed in px per second: one full loop of six cards takes a little over a minute. */
const AUTO_SPEED = 38;

/**
 * The self-moving photo strip, now hands-on: it drifts on its own, and you can grab it (mouse),
 * swipe it (touch), flick it (momentum that settles back into the drift), scroll it sideways on a
 * trackpad, or step it with the arrows. Vertical page scrolling over it is never captured
 * (touch-action: pan-y; vertical wheel passes straight through).
 */
function Strip({ paused, onOpen, stepRef }: { paused: boolean; onOpen: (i: number) => void; stepRef: React.MutableRefObject<((dir: 1 | -1) => void) | null> }) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(paused);
  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const first = track.firstElementChild as HTMLElement | null;
    let loop = first?.offsetWidth ?? 0;
    let pos = 0;
    let vel = 0; // momentum, px per frame (60fps-normalised)
    let speed = AUTO_SPEED; // current autoplay speed, eased toward its target
    let hovering = false;
    let inView = false;
    let frame = 0;
    let last = 0;
    let tween: { from: number; to: number; start: number } | null = null;

    // Drag state
    let pointerId: number | null = null;
    let startX = 0;
    let startY = 0;
    let lastX = 0;
    let lastT = 0;
    let dragging = false;
    let moved = 0;

    const wrap = (v: number) => (loop ? (((v % loop) - loop) % loop) : v);
    const paint = () => {
      track.style.transform = `translate3d(${wrap(pos)}px, 0, 0)`;
    };

    const tick = (t: number) => {
      const dt = last ? Math.min(64, t - last) : 16.7;
      last = t;
      if (tween) {
        const k = Math.min(1, (t - tween.start) / 650);
        // ease-in-out (0.77, 0, 0.175, 1) approximated with a strong cubic in-out
        const e = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
        pos = tween.from + (tween.to - tween.from) * e;
        if (k === 1) tween = null;
      } else if (!dragging) {
        if (Math.abs(vel) > 0.05) {
          pos += vel * (dt / 16.7);
          vel *= Math.pow(0.94, dt / 16.7);
        } else {
          vel = 0;
        }
        const target = pausedRef.current || hovering ? 0 : AUTO_SPEED;
        speed += (target - speed) * Math.min(1, dt / 220);
        pos -= (speed * dt) / 1000;
      }
      paint();
      frame = inView ? requestAnimationFrame(tick) : 0;
    };
    const start = () => {
      if (!frame && inView) {
        last = 0;
        frame = requestAnimationFrame(tick);
      }
    };

    const io = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      start();
    });
    io.observe(viewport);

    const ro = new ResizeObserver(() => {
      loop = first?.offsetWidth ?? loop;
    });
    if (first) ro.observe(first);

    const onDown = (e: PointerEvent) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      pointerId = e.pointerId;
      startX = lastX = e.clientX;
      startY = e.clientY;
      lastT = performance.now();
      moved = 0;
      vel = 0;
      tween = null;
    };
    const onMove = (e: PointerEvent) => {
      if (pointerId !== e.pointerId) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      if (!dragging) {
        if (Math.abs(dx) < 6 || Math.abs(dx) < Math.abs(dy)) {
          if (Math.abs(dy) > 10) pointerId = null; // a vertical swipe: leave it to the page
          return;
        }
        dragging = true;
        viewport.setPointerCapture(e.pointerId);
        viewport.dataset.dragging = "true";
      }
      const now = performance.now();
      const step = e.clientX - lastX;
      pos += step;
      moved += Math.abs(step);
      const elapsed = Math.max(1, now - lastT);
      vel = vel * 0.6 + ((step / elapsed) * 16.7) * 0.4;
      lastX = e.clientX;
      lastT = now;
      paint();
    };
    const onUp = (e: PointerEvent) => {
      if (pointerId !== e.pointerId) return;
      pointerId = null;
      if (dragging) {
        dragging = false;
        delete viewport.dataset.dragging;
        if (performance.now() - lastT > 90) vel = 0; // held still before letting go: no fling
        vel = Math.max(-60, Math.min(60, vel));
        speed = 0; // momentum first, then the drift eases back in
      }
    };
    // A drag should never also open the photo under the pointer.
    const onClickCapture = (e: MouseEvent) => {
      if (moved > 6) {
        e.preventDefault();
        e.stopPropagation();
        moved = 0;
      }
    };
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      tween = null;
      vel = 0;
      speed = 0;
      pos -= e.deltaX;
      paint();
    };
    const onEnter = (e: PointerEvent) => {
      if (e.pointerType === "mouse") hovering = true;
    };
    const onLeave = () => {
      hovering = false;
    };

    stepRef.current = (dir) => {
      const card = first?.firstElementChild as HTMLElement | null;
      const gap = first ? parseFloat(getComputedStyle(first).columnGap || "0") : 0;
      const width = (card?.offsetWidth ?? 300) + gap;
      vel = 0;
      speed = 0;
      tween = { from: pos, to: pos - dir * width, start: performance.now() };
      start();
    };

    viewport.addEventListener("pointerdown", onDown);
    viewport.addEventListener("pointermove", onMove);
    viewport.addEventListener("pointerup", onUp);
    viewport.addEventListener("pointercancel", onUp);
    viewport.addEventListener("click", onClickCapture, true);
    viewport.addEventListener("wheel", onWheel, { passive: false });
    viewport.addEventListener("pointerenter", onEnter);
    viewport.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      io.disconnect();
      ro.disconnect();
      stepRef.current = null;
      viewport.removeEventListener("pointerdown", onDown);
      viewport.removeEventListener("pointermove", onMove);
      viewport.removeEventListener("pointerup", onUp);
      viewport.removeEventListener("pointercancel", onUp);
      viewport.removeEventListener("click", onClickCapture, true);
      viewport.removeEventListener("wheel", onWheel);
      viewport.removeEventListener("pointerenter", onEnter);
      viewport.removeEventListener("pointerleave", onLeave);
    };
  }, [stepRef]);

  return (
    <div
      ref={viewportRef}
      data-cursor="hover"
      className="gallery-strip mt-14 touch-pan-y select-none overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_4%,black_96%,transparent)] motion-reduce:[mask-image:none] md:mt-20"
    >
      <div ref={trackRef} className="flex w-max will-change-transform motion-reduce:w-full motion-reduce:flex-wrap">
        {[0, 1].map((copy) => (
          <ul
            key={copy}
            aria-label={copy === 0 ? "Photo gallery" : undefined}
            aria-hidden={copy === 1 ? true : undefined}
            inert={copy === 1}
            className={`flex shrink-0 gap-5 pr-5 md:gap-8 md:pr-8 motion-reduce:flex-wrap motion-reduce:px-6 md:motion-reduce:px-14 ${copy === 1 ? "motion-reduce:hidden" : ""}`}
          >
            {GALLERY.map((g, i) => (
              <Card key={`${copy}-${i}`} item={g} index={i} onOpen={onOpen} />
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

export default function Gallery() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<number | null>(null);
  const [paused, setPaused] = useState(false);
  const stripStep = useRef<((dir: 1 | -1) => void) | null>(null);

  const close = useCallback(() => dialogRef.current?.close(), []);
  const step = useCallback((dir: 1 | -1) => {
    setOpen((prev) => (prev === null ? prev : (prev + dir + GALLERY.length) % GALLERY.length));
  }, []);

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (open !== null && !dlg.open) {
      dlg.showModal();
      lockScroll();
    }
  }, [open]);

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    const onClose = () => {
      setOpen(null);
      unlockScroll();
    };
    dlg.addEventListener("close", onClose);
    return () => dlg.removeEventListener("close", onClose);
  }, []);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, step]);

  const item = open !== null ? GALLERY[open] : null;

  return (
    <section id="gallery" className="relative z-10 overflow-hidden px-0 py-28 md:py-44">
      <div className="mx-auto flex max-w-[1400px] flex-col gap-8 px-6 md:flex-row md:items-end md:justify-between md:px-14">
        <div>
          <FadeUp>
            <Eyebrow>The Showcase</Eyebrow>
          </FadeUp>
          <WordReveal
            text="Set, seasoned and served."
            emphasis={["seasoned"]}
            emphasisClassName="italic text-gold-deep"
            className="mt-6 font-display text-[clamp(2.6rem,6vw,5.4rem)] font-light leading-[0.98] tracking-tight"
          />
        </div>
        <FadeUp delay={0.15} className="flex items-center gap-2 motion-reduce:hidden">
          <button
            type="button"
            onClick={() => stripStep.current?.(-1)}
            aria-label="Previous photos"
            className="flex size-12 items-center justify-center border border-ink/25 text-ink transition-[background-color,color,transform] duration-200 hover:bg-ink hover:text-paper active:scale-[0.95]"
          >
            <ArrowLeft className="size-4" strokeWidth={1.75} />
          </button>
          <button
            type="button"
            onClick={() => stripStep.current?.(1)}
            aria-label="Next photos"
            className="flex size-12 items-center justify-center border border-ink/25 text-ink transition-[background-color,color,transform] duration-200 hover:bg-ink hover:text-paper active:scale-[0.95]"
          >
            <ArrowRight className="size-4" strokeWidth={1.75} />
          </button>
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-pressed={paused}
            className="inline-flex min-h-12 items-center gap-3 border border-ink/25 px-5 text-[11px] font-semibold uppercase tracking-[0.24em] text-ink transition-[background-color,color,transform] duration-200 hover:bg-ink hover:text-paper active:scale-[0.97]"
          >
            {paused ? <Play className="size-4" strokeWidth={1.75} aria-hidden="true" /> : <Pause className="size-4" strokeWidth={1.75} aria-hidden="true" />}
            <span className="hidden sm:inline">{paused ? "Play" : "Pause"}</span>
          </button>
        </FadeUp>
      </div>

      <Strip paused={paused} onOpen={setOpen} stepRef={stripStep} />

      <dialog ref={dialogRef} className="lightbox" aria-label={item ? item.title : "Photo viewer"} onClick={(e) => e.target === e.currentTarget && close()}>
        {item && (
          <div className="relative flex h-full w-full flex-col items-center justify-center px-4 py-16 md:px-20">
            <button type="button" onClick={close} aria-label="Close photo" className="absolute right-3 top-3 flex size-12 items-center justify-center text-white transition-transform duration-200 hover:text-gold active:scale-90 md:right-6 md:top-6">
              <X className="size-7" strokeWidth={1.25} />
            </button>
            <div className="relative aspect-video w-full max-w-6xl overflow-hidden bg-navy">
              <Image key={item.frame} src={frameSrc(item.frame)} alt={item.caption} fill sizes="100vw" className="object-contain" priority />
            </div>
            <div className="mt-6 flex w-full max-w-6xl items-end justify-between gap-6">
              <div>
                <p className="eyebrow text-gold">
                  [ {String((open ?? 0) + 1).padStart(2, "0")} / {String(GALLERY.length).padStart(2, "0")} ]
                </p>
                <p className="mt-2 font-display text-3xl font-light md:text-4xl">{item.title}</p>
                <p className="mt-1 text-sm text-white/70">{item.caption}</p>
              </div>
              <div className="flex gap-2">
                <button type="button" onClick={() => step(-1)} aria-label="Previous photo" className="flex size-12 items-center justify-center border border-white/30 transition-[background-color,color,transform] duration-200 hover:bg-white hover:text-navy active:scale-95">
                  <ArrowLeft className="size-5" strokeWidth={1.5} />
                </button>
                <button type="button" onClick={() => step(1)} aria-label="Next photo" className="flex size-12 items-center justify-center border border-white/30 transition-[background-color,color,transform] duration-200 hover:bg-white hover:text-navy active:scale-95">
                  <ArrowRight className="size-5" strokeWidth={1.5} />
                </button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
