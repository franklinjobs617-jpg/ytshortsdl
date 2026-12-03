"use client";

import { Gift, X } from "lucide-react";
import { useEffect, useState } from "react";
import { trackEvent } from "@/lib/gtag";

const adventUrl = "https://onedooraday.com/?utm_source=ytshortsdl&utm_medium=referral&utm_campaign=advent_2026&utm_content=header_banner";
const dismissKey = "one-door-a-day-advent-2026-dismissed";

export default function AdventBanner() {
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    try {
      setDismissed(window.localStorage.getItem(dismissKey) === "1");
    } catch {
      // Dismissal still works for this visit when storage is unavailable.
    }
  }, []);

  function dismiss() {
    setDismissed(true);
    try {
      window.localStorage.setItem(dismissKey, "1");
    } catch {
      // Keep the in-memory dismissal.
    }
  }

  if (dismissed) return null;

  return (
    <aside aria-label="One Door a Day" className="border-b border-emerald-200 bg-emerald-50 text-emerald-950">
      <div className="mx-auto flex w-fit max-w-full items-center gap-2 pl-4 pr-2 sm:gap-3">
        <Gift aria-hidden="true" className="hidden size-4 shrink-0 sm:block" />
        <a
          href={adventUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent("advent_promo_click", { placement: "header_banner" })}
          className="rounded-sm py-2 text-sm font-semibold leading-snug underline underline-offset-2 hover:text-emerald-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
        >
          Make a free Christmas countdown with friends
        </a>
        <button
          type="button"
          aria-label="Dismiss One Door a Day banner"
          onClick={dismiss}
          className="flex size-11 shrink-0 items-center justify-center rounded-md hover:bg-emerald-100 focus-visible:outline-2 focus-visible:outline-emerald-700"
        >
          <X aria-hidden="true" className="size-4" />
        </button>
      </div>
    </aside>
  );
}
