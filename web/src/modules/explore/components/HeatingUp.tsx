"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef } from "react";
import { fmt } from "@/shared/i18n/config";
import { useI18n } from "@/shared/i18n/I18nProvider";
import { cn } from "@/shared/lib/cn";
import { IconButton } from "@/shared/ui/IconButton";
import { useAutoScroll } from "../hooks/useAutoScroll";
import { EmptySpotlightCard } from "./EmptySpotlightCard";

/** Enough copies that the row stays full on ultrawide screens while it loops. */
const COPIES = 3;
/** Empty cards in each copy: one more than the worker's full set, so a copy is always wider than the screen. */
const SLOTS = 6;

/**
 * In the spotlight, cut off from token data (the owner's call, 2 Dec 2026): the row still glides on its own and
 * loops, but every card is empty and says its token data is offline, so the gap is plain. The row is a focusable
 * marquee: hover, keyboard focus, touch and the wheel pause it, and Previous and Next step one card. To show tokens
 * again, render TokenCard here from the Explore data's `heating`, which the page still loads.
 */
export function HeatingUp() {
  const { t } = useI18n();
  const scrollerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const { step } = useAutoScroll(scrollerRef, trackRef);
  const curve = fmt(t.heating.curve, { pct: "—" });

  return (
    <section aria-labelledby="hot-title" className="flex flex-col gap-4">
      <div className="flex flex-wrap items-end gap-2">
        <div className="flex min-w-0 flex-[1_1_240px] flex-col gap-0.5">
          <h2 id="hot-title" className="m-0 font-display text-[21px] leading-7 font-bold tracking-[-0.02em]">
            {t.heating.title}
          </h2>
          <span className="text-[12px] text-text-3">{t.heating.subtitle}</span>
        </div>
        <button
          type="button"
          className="inline-flex h-9 items-center gap-1 rounded-[10px] bg-transparent px-2.5 text-[14px] text-text-2 max-md:-mr-2.5"
        >
          {t.heating.viewAll}
          <ChevronRight size={16} strokeWidth={2} />
        </button>
        {/* Phones swipe the row instead. */}
        <IconButton label={t.heating.previous} className="max-md:hidden" onClick={() => step(-1)}>
          <ChevronLeft size={18} strokeWidth={1.8} />
        </IconButton>
        <IconButton label={t.heating.next} className="max-md:hidden" onClick={() => step(1)}>
          <ChevronRight size={18} strokeWidth={1.8} />
        </IconButton>
      </div>
      <div
        ref={scrollerRef}
        role="marquee"
        aria-label={t.heating.title}
        tabIndex={0}
        data-testid="heating-cards"
        className="-mx-1 -my-2 overflow-x-auto rounded-xl px-1 py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        <div ref={trackRef} className="flex w-max gap-4 max-md:gap-3">
          {Array.from({ length: COPIES }, (_, copy) => (
            <div
              key={copy}
              className={cn("flex gap-4 max-md:gap-3", copy > 0 && "motion-reduce:hidden")}
              aria-hidden={copy > 0 || undefined}
              inert={copy > 0}
            >
              {Array.from({ length: SLOTS }, (_, slot) => (
                <EmptySpotlightCard
                  key={slot}
                  rank={slot + 1}
                  offline={t.heating.offline}
                  marketCap={t.table.marketCap}
                  curve={curve}
                  spoken={copy === 0 && slot === 0}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
