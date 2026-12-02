import { render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { HeatingUp } from "../components/HeatingUp";

afterEach(() => {
  vi.unstubAllGlobals();
});

/** jsdom has no IntersectionObserver; the glide only needs it to pause off screen. */
const observe = () => vi.stubGlobal("IntersectionObserver", class { observe() {} disconnect() {} });
const OFF = "Token data offline";

describe("In the spotlight, cut off from token data (2 Dec 2026)", () => {
  it("glides a focusable row of empty cards: three copies of six, the two loop copies hidden and inert", () => {
    observe();
    const { container } = render(<HeatingUp />);
    const row = screen.getByRole("marquee", { name: "In the spotlight" });
    expect(row).toHaveAttribute("tabindex", "0");
    expect(container.querySelectorAll('[data-testid="empty-card"]')).toHaveLength(18);
    expect(container.querySelectorAll("[inert]")).toHaveLength(2);
    expect(screen.queryAllByRole("link")).toHaveLength(0);
  });

  it("shows no token: no art and no figure, every card says the data is offline, read aloud once", () => {
    observe();
    const { container } = render(<HeatingUp />);
    expect(container.querySelectorAll("img")).toHaveLength(0);
    expect(container.textContent).not.toMatch(/\$\d|\d%/);
    for (const card of container.querySelectorAll('[data-testid="empty-card"]')) expect(card).toHaveTextContent(OFF);
    // The element that holds the words (its column also reads OFF, since the bar beside it is empty).
    const notes = [...container.querySelectorAll("span")].filter((s) => [...s.childNodes].some((n) => n.nodeType === Node.TEXT_NODE && n.textContent === OFF));
    expect(notes).toHaveLength(18);
    expect(notes.filter((s) => !s.closest('[aria-hidden="true"]'))).toHaveLength(1);
  });

  it("keeps Previous and Next to step the row", () => {
    observe();
    render(<HeatingUp />);
    expect(screen.getByRole("button", { name: "Previous" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Next" })).toBeInTheDocument();
  });
});
