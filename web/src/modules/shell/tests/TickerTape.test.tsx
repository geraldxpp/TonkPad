import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { TickerTape } from "../components/TickerTape";

/**
 * The ticker tape cut off from token data (2 Dec 2026): it still flies, but every slot is empty and an offline chip
 * says so. Read aloud: the marquee's name and one "Token data offline", never the decorative slots or the loop's copy.
 */

const LABEL = "Live ticker";
const OFF = "Token data offline";

describe("the ticker tape", () => {
  it("is a focusable, moving marquee named Live ticker that says its token data is offline", () => {
    render(<TickerTape label={LABEL} offline={OFF} />);
    const tape = screen.getByRole("marquee", { name: LABEL });
    expect(tape).toHaveAttribute("tabindex", "0");
    expect(tape.querySelector(".tk-marquee")).not.toBeNull();
    expect(tape).toHaveTextContent(OFF);
  });

  it("shows no token at all: no art, no ticker, no figure, only empty slots and dashes", () => {
    const { container } = render(<TickerTape label={LABEL} offline={OFF} />);
    expect(container.querySelectorAll("img")).toHaveLength(0);
    const text = container.textContent ?? "";
    expect(text).not.toMatch(/\d/);
    expect(text).toContain("$—");
    expect(text).toContain("—%");
  });

  it("shows the offline chip in every run, but reads it aloud once", () => {
    const { container } = render(<TickerTape label={LABEL} offline={OFF} />);
    const runs = container.querySelectorAll(".tk-marquee > div");
    expect(runs).toHaveLength(2);
    expect(runs[1]).toHaveAttribute("aria-hidden", "true");
    expect(runs[1].hasAttribute("inert")).toBe(true);
    for (const run of runs) expect(run.textContent?.split(OFF).length).toBe(3);
    const spoken = [...container.querySelectorAll("span")].filter((s) => s.textContent === OFF && !s.closest('[aria-hidden="true"]'));
    expect(spoken).toHaveLength(1);
  });
});
