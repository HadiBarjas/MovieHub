// From Uiverse.io by DipeshPun91 - https://uiverse.io/DipeshPun91/light-mayfly-18
// MIT License, Copyright (c) DipeshPun91 (Dipesh Pun)

"use client";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

/** Adapted Uiverse.io search bar with MovieHub red accent theme. */
export function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <div className="uiverse-search-bar">
      <div className="uiverse-search-input-wrap">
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
        <input
          className="uiverse-search-input"
          id="search-input"
          placeholder="Search..."
          type="text"
          autoComplete="off"
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
        {value && (
          <button
            type="button"
            onClick={() => onChange("")}
            className="cursor-pointer text-[11px] text-zinc-400 transition hover:text-white"
          >
            Clear
          </button>
        )}
      </div>
    </div>
  );
}
