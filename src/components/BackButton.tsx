"use client";

import { useRouter } from "next/navigation";

/** Navigates back to the previous page or falls back reliably to Home. */
export function BackButton() {
  const router = useRouter();

  const handleBack = () => {
    const prevUrl = window.location.href;
    const sameOriginReferrer =
      typeof document !== "undefined" &&
      document.referrer.startsWith(window.location.origin);

    if (sameOriginReferrer || (window.history.state && window.history.state.idx > 0)) {
      router.back();
      setTimeout(() => {
        if (window.location.href === prevUrl) {
          router.push("/");
        }
      }, 150);
    } else {
      router.push("/");
    }
  };

  return (
    <button
      type="button"
      onClick={handleBack}
      className="relative z-20 mb-8 inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs text-zinc-300 backdrop-blur transition hover:border-white/30 hover:text-white"
    >
      ← Back
    </button>
  );
}
