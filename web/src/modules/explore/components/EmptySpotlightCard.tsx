interface EmptySpotlightCardProps {
  rank: number;
  /** "Token data offline". */
  offline: string;
  /** The "Market cap" label. */
  marketCap: string;
  /** The curve line with a dash for its figure ("—% curve"). */
  curve: string;
  /** Whether assistive tech reads this card's offline note: only the first card of the first copy says it. */
  spoken: boolean;
}

/**
 * A spotlight card with no token in it (the owner's call, 2 Dec 2026): the size and shape of a TokenCard, with a
 * dashed tile for its art, the offline note where its name was, and dashes for its market cap, change and curve.
 */
export function EmptySpotlightCard({ rank, offline, marketCap, curve, spoken }: EmptySpotlightCardProps) {
  return (
    <div
      data-testid="empty-card"
      className="relative flex h-[172px] w-[272px] flex-none flex-col justify-between overflow-hidden rounded-xl border border-dashed border-line-strong bg-surface p-4 max-md:w-[248px]"
    >
      <div className="flex min-w-0 items-center gap-3">
        <span className="size-11 flex-none rounded-[10px] border border-dashed border-line-strong" aria-hidden />
        <span className="flex min-w-0 flex-1 flex-col gap-2">
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium whitespace-nowrap text-warn" aria-hidden={!spoken || undefined}>
            <span className="size-1.5 flex-none rounded-full bg-warn" />
            {offline}
          </span>
          <span className="h-1.5 w-16 rounded-full bg-line" aria-hidden />
        </span>
        <span className="self-start font-mono text-[10px] text-text-3" aria-hidden>
          {String(rank).padStart(2, "0")}
        </span>
      </div>
      <div className="flex items-end justify-between gap-3" aria-hidden>
        <div>
          <span className="text-[10px] text-text-3">{marketCap}</span>
          <div className="mt-1 font-mono text-[24px] leading-7 font-semibold tracking-[-0.05em] text-text-3">$—</div>
        </div>
        <div className="flex flex-col items-end gap-1">
          <span className="h-[25px] w-[72px] border-b border-dashed border-line-strong" />
          <span className="font-mono text-[11px] font-medium text-text-3">—%</span>
        </div>
      </div>
      <div className="flex min-w-0 items-center gap-2 border-t border-line pt-2.5" aria-hidden>
        <span className="h-[3px] flex-1 rounded-full bg-track" />
        <span className="font-mono text-[10px] whitespace-nowrap text-text-3">{curve}</span>
      </div>
    </div>
  );
}
