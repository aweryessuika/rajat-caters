"use client";

import { useId, useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Plus, Search, X } from "lucide-react";
import { MENU, SIGNATURES, type Dish, type MenuCategory, type MenuGroup } from "@/lib/content";
import { useEnquiry } from "@/components/EnquiryContext";
import { Eyebrow, FadeUp, WordReveal } from "@/components/ui/Reveal";
import Cta from "@/components/ui/Cta";
import DietMark from "@/components/ui/DietMark";

/** Signatures are searchable alongside the menu, with their real veg / non-veg mark. */
const SIGNATURE_DISHES = SIGNATURES.map((s) => ({
  dish: { id: s.id, name: s.name, note: s.desc, veg: s.veg } satisfies Dish,
  where: `House signature · ${s.cuisine}`,
}));

function DishRow({ dish, where }: { dish: Dish; where?: string }) {
  const { has, toggle } = useEnquiry();
  const picked = has(dish.id);
  const detailed = Boolean(dish.note || where);
  return (
    <li className={`group flex items-start gap-3 border-b border-ink/10 transition-colors duration-300 hover:border-gold-deep/50 ${detailed ? "py-4" : "py-2.5"}`}>
      {dish.veg === undefined ? (
        <span aria-hidden="true" className="mt-[0.7em] size-3.5 shrink-0" />
      ) : (
        <DietMark veg={dish.veg} className="mt-[0.7em]" />
      )}
      <div className="min-w-0 flex-1">
        <p
          className={`font-display font-normal leading-tight tracking-tight transition-colors duration-300 ${
            detailed ? "text-2xl md:text-[28px]" : "text-xl md:text-2xl"
          } ${picked ? "text-gold-deep" : "text-ink group-hover:text-gold-deep"}`}
        >
          {dish.name}
        </p>
        {dish.note && <p className="mt-1 max-w-md text-sm leading-relaxed text-ink/70">{dish.note}</p>}
        {where && <p className="mt-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-ink/65">{where}</p>}
      </div>
      <button
        type="button"
        aria-pressed={picked}
        aria-label={`${picked ? "Remove" : "Add"} ${dish.name} ${picked ? "from" : "to"} your enquiry`}
        onClick={() => toggle({ id: dish.id, name: dish.name })}
        className={`-mr-2 flex size-11 shrink-0 items-center justify-center transition-transform duration-150 ease-out active:scale-90 ${detailed ? "-mt-1" : "-my-1.5"}`}
      >
        <span
          className={`flex size-8 items-center justify-center rounded-full border transition-[background-color,border-color,color] duration-300 ${
            picked ? "border-gold-deep bg-gold-deep text-paper" : "border-ink/25 text-ink/70 group-hover:border-gold-deep group-hover:text-gold-deep"
          }`}
        >
          {picked ? <Check className="size-4" strokeWidth={2} /> : <Plus className="size-4" strokeWidth={1.75} />}
        </span>
      </button>
    </li>
  );
}

/** Long lists open at a readable length; the rest is one tap away. */
const PREVIEW = 8;

function Group({ group, wide }: { group: MenuGroup; wide: boolean }) {
  const [expanded, setExpanded] = useState(false);
  const listId = useId();
  const long = group.dishes.length > PREVIEW + 2;
  const shown = long && !expanded ? group.dishes.slice(0, PREVIEW) : group.dishes;
  return (
    <section aria-label={group.title} className={wide ? "md:col-span-2 md:max-w-3xl" : ""}>
      <div className="flex items-end justify-between gap-4 border-b border-ink/30 pb-3">
        <h3 className="font-display text-3xl font-light italic text-gold-deep">{group.title}</h3>
        <span className="flex shrink-0 items-center gap-3 pb-1">
          {group.pick && (
            <span className="bg-gold px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-navy">{group.pick}</span>
          )}
          <span className="eyebrow text-ink/60">{String(group.dishes.length).padStart(2, "0")}</span>
        </span>
      </div>
      <ul id={listId}>
        {shown.map((dish) => (
          <DishRow key={dish.id} dish={dish} />
        ))}
      </ul>
      {long && (
        <button
          type="button"
          aria-expanded={expanded}
          aria-controls={listId}
          onClick={() => setExpanded((v) => !v)}
          className="group/more mt-4 inline-flex min-h-11 items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-gold-deep transition-transform duration-150 active:scale-[0.97]"
        >
          <span className="h-px w-6 bg-gold-deep transition-[width] duration-300 group-hover/more:w-10" />
          {expanded ? "Show fewer" : `Show all ${group.dishes.length}`}
        </button>
      )}
    </section>
  );
}

function Groups({ category }: { category: MenuCategory }) {
  return (
    <div className="grid gap-x-16 gap-y-14 md:grid-cols-2">
      {category.groups.map((group) => (
        <Group key={group.title} group={group} wide={category.groups.length === 1} />
      ))}
    </div>
  );
}

export default function Menu() {
  const [activeId, setActiveId] = useState<string>(MENU[0].id);
  const [query, setQuery] = useState("");
  const searchId = useId();
  const active = MENU.find((c) => c.id === activeId) ?? MENU[0];

  const q = query.trim().toLowerCase();
  const results = useMemo(() => {
    if (!q) return [];
    const matches = (dish: Dish) => `${dish.name} ${dish.note ?? ""}`.toLowerCase().includes(q);
    return [
      ...SIGNATURE_DISHES.filter((r) => matches(r.dish)),
      ...MENU.flatMap((cat) =>
        cat.groups.flatMap((g) => g.dishes.filter(matches).map((dish) => ({ dish, where: `${cat.label} · ${g.title}` }))),
      ),
    ];
  }, [q]);

  return (
    <section id="menu" className="relative z-10 border-t border-ink/10 bg-paper-2/60 px-6 py-28 md:px-14 md:py-44">
      <div className="mx-auto max-w-[1400px]">
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div>
            <FadeUp>
              <Eyebrow>The Celebration Menu</Eyebrow>
            </FadeUp>
            <WordReveal
              text="A table worth gathering around."
              emphasis={["gathering"]}
              emphasisClassName="italic text-gold-deep"
              className="mt-6 max-w-3xl font-display text-[clamp(2.6rem,6vw,5.4rem)] font-light leading-[0.98] tracking-tight"
            />
            <FadeUp delay={0.15}>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-ink/75 md:text-lg">
                Over 200 dishes, veg and non-veg, course by course. Each course shows what a standard package includes. Tap <span className="font-semibold text-gold-deep">+</span> on anything you love and we will build your menu around it.
              </p>
            </FadeUp>
          </div>

          <FadeUp delay={0.2} className="w-full md:max-w-xs">
            <label htmlFor={searchId} className="eyebrow mb-2 block text-ink/60">
              Search dishes
            </label>
            <div className="relative">
              <Search aria-hidden="true" className="pointer-events-none absolute left-0 top-1/2 size-4 -translate-y-1/2 text-ink/50" strokeWidth={1.75} />
              <input
                id={searchId}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Biryani, kulfi, chaat…"
                autoComplete="off"
                className="h-12 w-full border-0 border-b border-ink/30 bg-transparent pl-7 pr-9 text-base text-ink outline-none transition-colors duration-200 placeholder:text-ink/45 focus:border-gold-deep"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="absolute right-0 top-1/2 flex size-11 -translate-y-1/2 items-center justify-center text-ink/60 transition-transform duration-150 active:scale-90"
                >
                  <X className="size-4" strokeWidth={1.75} />
                </button>
              )}
            </div>
          </FadeUp>
        </div>

        {/* Tabs */}
        {!q && (
          <div className="mt-14 md:mt-20">
            <div role="tablist" aria-label="Menu categories" className="no-scrollbar -mx-6 flex gap-5 overflow-x-auto scroll-px-6 px-6 [mask-image:linear-gradient(90deg,transparent,#000_24px,#000_calc(100%-40px),transparent)] md:mx-0 md:flex-wrap md:gap-x-9 md:gap-y-0 md:px-0 md:[mask-image:none]">
              {MENU.map((cat) => {
                const selected = cat.id === activeId;
                return (
                  <button
                    key={cat.id}
                    role="tab"
                    id={`tab-${cat.id}`}
                    aria-selected={selected}
                    aria-controls={`panel-${cat.id}`}
                    tabIndex={selected ? 0 : -1}
                    onClick={(e) => {
                      setActiveId(cat.id);
                      e.currentTarget.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
                    }}
                    onKeyDown={(e) => {
                      const i = MENU.findIndex((c) => c.id === activeId);
                      if (e.key === "ArrowRight") setActiveId(MENU[(i + 1) % MENU.length].id);
                      if (e.key === "ArrowLeft") setActiveId(MENU[(i - 1 + MENU.length) % MENU.length].id);
                    }}
                    className={`relative shrink-0 whitespace-nowrap px-1 py-4 font-display text-[1.7rem] font-light tracking-tight transition-colors duration-300 active:scale-[0.98] md:text-4xl ${
                      selected ? "italic text-ink" : "text-ink/40 hover:text-ink/75"
                    }`}
                  >
                    {cat.label}
                    {selected && <motion.span layoutId="menu-tab-underline" className="absolute inset-x-0 bottom-0 h-px bg-gold-deep" transition={{ type: "spring", duration: 0.5, bounce: 0.15 }} />}
                  </button>
                );
              })}
            </div>
            <div className="h-px w-full bg-ink/15" />
          </div>
        )}

        <div className="mt-12 md:mt-16" aria-live="polite">
          {q ? (
            <div>
              <p className="eyebrow mb-8 text-ink/60">
                [ {results.length} {results.length === 1 ? "result" : "results"} for “{query.trim()}” ]
              </p>
              {results.length > 0 ? (
                <ul className="grid gap-x-16 md:grid-cols-2">
                  {results.map(({ dish, where }) => (
                    <DishRow key={dish.id} dish={dish} where={where} />
                  ))}
                </ul>
              ) : (
                <div className="max-w-xl border border-dashed border-ink/25 p-8">
                  <p className="font-display text-3xl font-light italic">Not on the list? We can still make it.</p>
                  <p className="mt-3 text-ink/75">Every menu is customised. Tell us the dish and we will cook it for your event.</p>
                  <div className="mt-6">
                    <Cta href="#enquire" variant="outline-ink">
                      Ask us
                    </Cta>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                role="tabpanel"
                id={`panel-${active.id}`}
                aria-labelledby={`tab-${active.id}`}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.38, ease: [0.23, 1, 0.32, 1] }}
              >
                {/* Each course opens on a photo from the Rajat Caterers shoots. */}
                <figure className="relative mb-12 aspect-[4/3] w-full overflow-hidden bg-navy sm:aspect-[16/9] md:mb-16 md:aspect-[21/8]">
                  <motion.div
                    initial={{ scale: 1.06 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 1.1, ease: [0.23, 1, 0.32, 1] }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={active.photo.src}
                      alt={active.photo.alt}
                      fill
                      sizes="(max-width: 1400px) 100vw, 1400px"
                      className="object-cover"
                      style={{ objectPosition: active.photo.position }}
                    />
                  </motion.div>
                  <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-navy/85 via-navy/20 to-transparent" />
                  <div aria-hidden="true" className="absolute inset-0 ring-1 ring-inset ring-gold/30" />
                  <figcaption className="absolute inset-x-0 bottom-0 flex flex-col gap-2 p-6 md:flex-row md:items-end md:justify-between md:p-10">
                    <span className="max-w-xl font-display text-2xl font-light italic leading-snug text-paper md:text-3xl">{active.blurb}</span>
                    <span className="eyebrow shrink-0 text-gold-soft/90">
                      [ {active.groups.reduce((n, g) => n + g.dishes.length, 0)} dishes ]
                    </span>
                  </figcaption>
                </figure>
                <Groups category={active} />
              </motion.div>
            </AnimatePresence>
          )}
        </div>

        <FadeUp className="mt-20 flex flex-col items-start gap-6 border-t border-ink/15 pt-10 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col gap-3 text-sm text-ink/75">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <span className="flex items-center gap-2">
                <DietMark veg /> Vegetarian
              </span>
              <span className="flex items-center gap-2">
                <DietMark veg={false} /> Non-vegetarian
              </span>
            </div>
            <span>Package counts are a starting point. Every menu is customised to your guests.</span>
          </div>
          <Cta href="#enquire">Request a tailored menu</Cta>
        </FadeUp>
      </div>
    </section>
  );
}
