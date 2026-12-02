"use client";

import { cn } from "@/shared/lib/cn";

interface TickerTapeProps {
  /** Accessible name of the marquee ("Live ticker"). */
  label: string;
  /** The chip saying the token data is off ("Token data offline"). */
  offline: string;
  className?: string;
}

/** Empty slots per run: about 140 px each, so one run outruns the 1,600 px bar and the loop never shows a gap. */
const SLOTS = 12;
/** The offline chip leads each run and comes back after every 6 slots, so the gap is never out of sight for long. */
const LABEL_EVERY = 6;

/** One empty slot, shaped like a token's: a dashed tile for its art, a blank for its ticker, and dashes for its figures. */
function Slot() {
  return (
    <span className="inline-flex flex-none items-center gap-2 border-r border-line pr-5" aria-hidden>
      <span className="size-4 flex-none rounded border border-dashed border-line-strong" />
      <span className="h-1.5 w-9 flex-none rounded-full bg-line" />
      <span className="font-mono text-[11px] text-text-3">$—</span>
      <span className="font-mono text-[11px] text-text-3">—%</span>
    </span>
  );
}

/** The chip that says what's missing; only the first one in the page is read aloud. */
function Offline({ text, hidden }: { text: string; hidden: boolean }) {
  return (
    <span className="inline-flex flex-none items-center gap-2 border-r border-line pr-5 font-mono text-[11px] font-medium whitespace-nowrap text-warn" aria-hidden={hidden}>
      <span className="size-1.5 flex-none rounded-full bg-warn" />
      {text}
    </span>
  );
}

function TapeRun({ offline, hidden = false }: { offline: string; hidden?: boolean }) {
  const chips = [];
  for (let i = 0; i < SLOTS; i += 1) {
    if (i % LABEL_EVERY === 0) chips.push(<Offline key={`offline-${i}`} text={offline} hidden={hidden || i > 0} />);
    chips.push(<Slot key={`slot-${i}`} />);
  }
  return (
    <div className="flex flex-none items-center gap-5 pr-5" aria-hidden={hidden} inert={hidden}>
      {chips}
    </div>
  );
}

/**
 * Right-to-left marquee, cut off from token data (the owner's call, 2 Dec 2026): it still flies, but every slot is
 * empty and a "Token data offline" chip leads each run and returns every 6 slots, so the gap is plain to see. The run
 * renders twice and slides by -50% for a seamless loop; hover or keyboard focus pauses it; the edges fade out. The
 * shell's feed (/api/live/shell) still brings the tape, so showing tokens again only means rendering it here.
 */
export function TickerTape({ label, offline, className }: TickerTapeProps) {
  return (
    <div role="marquee" aria-label={label} tabIndex={0} className={cn("tk-tape h-9 min-w-0 flex-1", className)}>
      <div className="h-full overflow-hidden px-2 [mask-image:linear-gradient(90deg,transparent,#000_28px,#000_calc(100%-28px),transparent)]">
        <div className="tk-marquee flex h-full w-max items-center">
          <TapeRun offline={offline} />
          <TapeRun offline={offline} hidden />
        </div>
      </div>
    </div>
  );
}
