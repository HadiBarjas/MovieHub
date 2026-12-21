"use client";

import { useRouter } from "next/navigation";

/** Navigates back to the previous page (preserving search query) or falls back to Home. */
export function BackButton() {
  const router = useRouter();

  const handleBack = () => {
    if (window.history.length > 1) {
      router.back();
    } else {
      router.push("/");
    }
  };

  return (
    <button
      type="button"
      onClick={handleBack}
      className="mb-8 inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs text-zinc-300 backdrop-blur transition hover:border-white/30 hover:text-white"
    >
      ← Back
    </button>
  );
}
