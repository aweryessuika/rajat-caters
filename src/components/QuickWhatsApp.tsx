"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCheck, MessageCircle } from "lucide-react";
import { BRAND } from "@/lib/content";
import { EASE, Eyebrow, FadeUp, WordReveal } from "@/components/ui/Reveal";
import RollText from "@/components/ui/RollText";

type Occasion = { id: string; label: string; plan: string };

/** Optional: picking an occasion only changes the wording. The button works without a pick. */
const OCCASIONS: readonly Occasion[] = [
  { id: "any", label: "Any event", plan: "an event" },
  { id: "wedding", label: "Wedding", plan: "a wedding" },
  { id: "destination", label: "Destination wedding", plan: "a destination wedding" },
  { id: "corporate", label: "Corporate", plan: "a corporate event" },
  { id: "party", label: "Party at home", plan: "a party at home" },
];

const messageFor = (o: Occasion) =>
  `Hello Rajat Caterers! I found you on your website. I’m planning ${o.plan} and would love to know about your menus and pricing.`;

/**
 * The shortest road to a booking: one tap opens WhatsApp with a message already written to the
 * Rajat Caterers Business number. The visitor only has to press send.
 */
export default function QuickWhatsApp() {
  const [occasion, setOccasion] = useState<Occasion>(OCCASIONS[0]);
  const groupId = useId();
  const message = messageFor(occasion);
  const href = `https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(message)}`;

  return (
    <section id="whatsapp" aria-label="Message us on WhatsApp" className="relative z-10 px-6 py-24 md:px-14 md:py-36">
      <div className="mx-auto grid max-w-[1400px] items-center gap-14 md:grid-cols-12 md:gap-12">
        <div className="md:col-span-6">
          <FadeUp>
            <Eyebrow>The quick way</Eyebrow>
          </FadeUp>
          <WordReveal
            text="One tap, and we’re talking."
            emphasis={["talking."]}
            emphasisClassName="italic text-gold-deep"
            className="mt-6 font-display text-[clamp(2.6rem,6vw,5.2rem)] font-light leading-[0.98] tracking-tight"
          />
          <FadeUp delay={0.12}>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-ink/75 md:text-lg">
              No forms to fill. Tap the button and WhatsApp opens with your message already written. Just press send, and we’ll take it from there.
            </p>
          </FadeUp>

          <FadeUp delay={0.18}>
            <p id={`${groupId}-label`} className="eyebrow mt-10 text-ink/60">
              What are you planning? <span className="normal-case tracking-normal text-ink/45">(optional)</span>
            </p>
            <div role="radiogroup" aria-labelledby={`${groupId}-label`} className="mt-4 flex flex-wrap gap-2">
              {OCCASIONS.map((o) => {
                const selected = o.id === occasion.id;
                return (
                  <button
                    key={o.id}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => setOccasion(o)}
                    className={`relative min-h-11 px-4 text-sm transition-[color,transform] duration-200 active:scale-[0.97] ${
                      selected ? "text-navy" : "text-ink/70 hover:text-ink"
                    }`}
                  >
                    {selected && (
                      <motion.span
                        layoutId={`${groupId}-pill`}
                        aria-hidden="true"
                        transition={{ type: "spring", duration: 0.45, bounce: 0.15 }}
                        className="absolute inset-0 bg-gold"
                      />
                    )}
                    {!selected && <span aria-hidden="true" className="absolute inset-0 border border-ink/15" />}
                    <span className="relative">{o.label}</span>
                  </button>
                );
              })}
            </div>
          </FadeUp>

          <FadeUp delay={0.24}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-10 flex min-h-16 w-full items-center justify-between gap-4 bg-navy px-7 text-paper transition-[background-color,transform] duration-200 ease-out hover:bg-navy-2 active:scale-[0.98] sm:inline-flex sm:w-auto sm:min-w-[22rem]"
            >
              <span className="flex items-center gap-4">
                <span className="flex size-9 items-center justify-center rounded-full bg-gold text-navy transition-transform duration-300 ease-out-expo group-hover:rotate-[-8deg] group-hover:scale-105">
                  <MessageCircle aria-hidden="true" className="size-[18px]" strokeWidth={1.75} />
                </span>
                <span className="flex flex-col items-start">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.26em]">
                    <RollText text="Message us on WhatsApp" />
                  </span>
                  <span className="mt-1 text-xs text-paper/60">{BRAND.whatsappDisplay}</span>
                </span>
              </span>
              <span aria-hidden="true" className="text-gold transition-transform duration-300 ease-out-expo group-hover:translate-x-1">
                →
              </span>
            </a>
          </FadeUp>
        </div>

        {/* Preview of exactly what will be sent */}
        <FadeUp delay={0.1} className="md:col-span-5 md:col-start-8">
          <figure aria-label="Your message, ready to send" className="relative mx-auto w-full max-w-md">
            <div aria-hidden="true" className="absolute -inset-3 -z-10 rotate-[-2deg] border border-gold/40" />
            <div className="overflow-hidden bg-[#efe6d3] shadow-[0_30px_60px_-30px_rgba(10,21,48,0.45)]">
              <div className="flex items-center gap-3 bg-navy px-5 py-4 text-paper">
                <span className="flex size-10 items-center justify-center rounded-full bg-paper/95 font-brand text-sm font-bold text-navy">RC</span>
                <span className="flex flex-col">
                  <span className="font-brand text-[15px] font-bold tracking-[0.02em]">Rajat Caterers</span>
                  <span className="text-[11px] text-paper/60">WhatsApp Business · {BRAND.whatsappDisplay}</span>
                </span>
              </div>
              <div className="relative min-h-[15rem] px-5 py-8 md:min-h-[16rem]">
                <p className="eyebrow text-center text-ink/45">[ Ready to send ]</p>
                <div className="mt-6 flex justify-end">
                  <div className="relative max-w-[88%] bg-paper px-4 pb-2 pt-3 shadow-[0_2px_0_rgba(10,21,48,0.06)]">
                    <AnimatePresence mode="popLayout" initial={false}>
                      <motion.p
                        key={occasion.id}
                        initial={{ opacity: 0, filter: "blur(4px)", y: 4 }}
                        animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
                        exit={{ opacity: 0, filter: "blur(4px)", y: -4 }}
                        transition={{ duration: 0.28, ease: EASE }}
                        className="text-[15px] leading-relaxed text-ink"
                      >
                        {message}
                      </motion.p>
                    </AnimatePresence>
                    <span className="mt-1 flex justify-end text-gold-deep">
                      <CheckCheck aria-hidden="true" className="size-4" strokeWidth={1.75} />
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <figcaption className="eyebrow mt-5 text-center text-ink/55">You can edit it before sending</figcaption>
          </figure>
        </FadeUp>
      </div>
    </section>
  );
}
