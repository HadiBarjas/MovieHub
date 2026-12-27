"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

type AuthMode = "login" | "signup";

export default function LoginPage() {
  const router = useRouter();
  const { login, signup } = useAuth();
  const [mode, setMode] = useState<AuthMode>("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError("");

    const result =
      mode === "login"
        ? login(email, password)
        : signup(name, email, password);

    if (!result.ok) {
      setError(result.error ?? "Something went wrong.");
      return;
    }

    router.push("/");
  };

  const switchMode = (nextMode: AuthMode) => {
    setMode(nextMode);
    setShowPassword(false);
    setError("");
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#050509] px-4 py-10">
      {/* Ambient Accent Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 left-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#8b5cf6]/20 blur-[120px]"
      />

      <div className="relative w-full max-w-md rounded-3xl border border-white/[0.08] bg-[#0b0c10]/90 p-7 shadow-2xl backdrop-blur-xl sm:p-8">
        <div className="mb-6 text-center">
          <Link href="/" className="inline-block text-2xl font-bold tracking-tight text-white">
            Movie<span className="text-[#8b5cf6]">Hub</span>
          </Link>
          <p className="mt-1.5 text-xs text-zinc-400">
            {mode === "login"
              ? "Sign in to access your profile and watchlist"
              : "Create an account to save your personal profile"}
          </p>
        </div>

        {/* Mode Switcher */}
        <div className="mb-6 grid grid-cols-2 rounded-2xl border border-white/[0.06] bg-white/[0.03] p-1">
          <button
            type="button"
            onClick={() => switchMode("login")}
            className={`cursor-pointer rounded-xl py-2 text-xs font-semibold transition ${
              mode === "login"
                ? "bg-[#8b5cf6] text-white shadow-[0_4px_16px_rgba(var(--accent-rgb),0.4)]"
                : "text-zinc-400 hover:text-white"
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => switchMode("signup")}
            className={`cursor-pointer rounded-xl py-2 text-xs font-semibold transition ${
              mode === "signup"
                ? "bg-[#8b5cf6] text-white shadow-[0_4px_16px_rgba(var(--accent-rgb),0.4)]"
                : "text-zinc-400 hover:text-white"
            }`}
          >
            Sign Up
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === "signup" && (
            <input
              type="text"
              name="username"
              autoComplete="nickname"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter username"
              className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 outline-none transition focus:border-[#8b5cf6]"
            />
          )}

          <input
            type={mode === "login" ? "text" : "email"}
            name="email"
            autoComplete={mode === "login" ? "username" : "email"}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={mode === "login" ? "Email or username" : "Enter email"}
            className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 outline-none transition focus:border-[#8b5cf6]"
          />

          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              autoComplete={mode === "login" ? "current-password" : "new-password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              className="w-full rounded-xl border border-white/10 bg-white/[0.04] py-2.5 pr-10 pl-3.5 text-sm text-white placeholder-zinc-500 outline-none transition focus:border-[#8b5cf6]"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer text-zinc-400 transition hover:text-white"
            >
              {showPassword ? (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4">
                  <path d="M17.94 17.94A10.94 10.94 0 0 1 12 20c-7 0-11-8-11-8a21.77 21.77 0 0 1 5.06-6.94M9.9 4.24A10.94 10.94 0 0 1 12 4c7 0 11 8 11 8a21.8 21.8 0 0 1-3.17 4.53M1 1l22 22" />
                  <path d="M14.12 14.12a3 3 0 1 1-4.24-4.24" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8Z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              )}
            </button>
          </div>

          {error && (
            <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-3.5 py-2.5 text-xs text-rose-300">
              {error}
            </div>
          )}

          <button
            type="submit"
            className="w-full cursor-pointer rounded-xl bg-[#8b5cf6] py-2.5 text-sm font-semibold text-white shadow-[0_6px_22px_rgba(var(--accent-rgb),0.45)] transition hover:brightness-110"
          >
            {mode === "login" ? "Sign In" : "Create Account"}
          </button>
        </form>

        <div className="mt-5 text-center">
          <Link
            href="/"
            className="text-xs text-zinc-500 transition hover:text-zinc-300"
          >
            ← Back to MovieHub
          </Link>
        </div>
      </div>
    </div>
  );
}
