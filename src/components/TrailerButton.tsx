"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

interface TrailerButtonProps {
  trailerKey?: string | null;
  title: string;
}

/** Button + portal modal player for the official TMDB YouTube trailer. */
export function TrailerButton({ trailerKey, title }: TrailerButtonProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  if (!trailerKey) return null;

  const modal =
    open && typeof document !== "undefined"
      ? createPortal(
          <div
            style={{ position: "fixed", inset: 0, zIndex: 10000 }}
            className="flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl overflow-hidden rounded-2xl border border-white/15 bg-[#0b0c10] shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
                <p className="truncate text-xs font-semibold text-white sm:text-sm">
                  {title} — Official Trailer
                </p>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-white/10 text-xs text-white transition hover:bg-white/20"
                >
                  ✕
                </button>
              </div>
              <div className="relative h-[220px] w-full bg-black sm:h-[430px]">
                <iframe
                  src={`https://www.youtube.com/embed/${trailerKey}?autoplay=1&rel=0`}
                  title={`${title} Trailer`}
                  allow="autoplay; encrypted-media; picture-in-picture"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              </div>
            </div>
          </div>,
          document.body,
        )
      : null;

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-2.5 text-xs font-medium text-zinc-200 transition hover:border-[#8b5cf6] hover:bg-white/10 hover:text-white"
      >
        <span className="text-[10px] text-[#a78bfa]">▶</span>
        <span>Watch Trailer</span>
      </button>

      {modal}
    </>
  );
}
