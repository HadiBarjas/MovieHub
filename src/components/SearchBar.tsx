// From Uiverse.io by DipeshPun91 - https://uiverse.io/DipeshPun91/light-mayfly-18
// MIT License, Copyright (c) DipeshPun91 (Dipesh Pun)

"use client";

import { useEffect, useRef, useState } from "react";
import { SearchDropdown } from "@/components/SearchDropdown";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  onClear?: () => void;
}

/** Adapted Uiverse.io search bar with live suggestion dropdown and submit-to-results. */
export function SearchBar({ value, onChange, onSubmit, onClear }: SearchBarProps) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onDocDown = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onDocDown);
    return () => document.removeEventListener("mousedown", onDocDown);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!value.trim()) return;
    setOpen(false);
    onSubmit();
  };

  return (
    <div ref={wrapRef} className="relative w-full max-w-[420px]">
      <form onSubmit={handleSubmit} className="uiverse-search-bar">
        <div className="uiverse-search-input-wrap">
          <button
            type="submit"
            aria-label="Search"
            className="flex shrink-0 cursor-pointer items-center"
          >
            <svg
              className="uiverse-search-icon"
              width="18px"
              height="18px"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path fill="none" d="M0 0h24v24H0z" />
              <path d="M15.5 14h-.79l-.28-.27A6.518 6.518 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" />
            </svg>
          </button>
          <input
            className="uiverse-search-input"
            id="search-input"
            placeholder="Search..."
            type="text"
            autoComplete="off"
            value={value}
            onFocus={() => setOpen(true)}
            onChange={(e) => {
              onChange(e.target.value);
              setOpen(true);
            }}
          />
          {value && (
            <button
              type="button"
              onClick={() => {
                onChange("");
                setOpen(false);
                onClear?.();
              }}
              className="cursor-pointer text-[11px] text-zinc-400 transition hover:text-white"
            >
              Clear
            </button>
          )}
        </div>
      </form>

      <SearchDropdown
        query={value}
        isOpen={open}
        onClose={() => setOpen(false)}
        onViewAll={() => {
          setOpen(false);
          onSubmit();
        }}
      />
    </div>
  );
}
