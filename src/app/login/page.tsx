"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { useAuth } from "@/context/AuthContext";

type AuthMode = "login" | "signup";

export default function LoginPage() {
  const router = useRouter();
  const { login, signup } = useAuth();
  const [mode, setMode] = useState<AuthMode>("login");

  const [username, setUsername] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const switchMode = (next: AuthMode) => {
    setMode(next);
    setError("");
    setShowPassword(false);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError("");

    if (mode === "signup") {
      if (!firstName.trim() || !lastName.trim()) {
        setError("Please enter both your first and last name.");
        return;
      }
      if (!phone.trim() || phone.replace(/\D/g, "").length < 8) {
        setError("Please enter a valid phone number.");
        return;
      }
    }

    const result =
      mode === "login"
        ? login(email, password)
        : signup(username, email, password);

    if (!result.ok) {
      setError(result.error ?? "Something went wrong.");
      return;
    }
    router.push("/");
  };

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#050509] px-4 py-10">
      {/* Subtle Violet Ambient Glow (no harsh top colors) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#8b5cf6]/14 blur-[140px]"
      />

      <div className="relative z-10 w-full max-w-sm text-center">
        <Link
          href="/"
          className="inline-block text-3xl font-extrabold tracking-tight text-white transition hover:opacity-90"
        >
          Movie<span className="text-[#8b5cf6]">Hub</span>
        </Link>

        {/* Smooth Sliding Mode Pill */}
        <div className="mx-auto mt-5 mb-6 grid w-56 grid-cols-2 rounded-full border border-white/10 bg-white/[0.04] p-1">
          {(["login", "signup"] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => switchMode(m)}
              className={`cursor-pointer rounded-full py-1.5 text-xs font-semibold transition-all duration-300 ${
                mode === m
                  ? "bg-[#8b5cf6] text-white shadow-[0_4px_14px_rgba(var(--accent-rgb),0.45)]"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              {m === "login" ? "Sign In" : "Sign Up"}
            </button>
          ))}
        </div>

        <form
          key={mode}
          onSubmit={handleSubmit}
          autoComplete="off"
          className="login-switch-in space-y-3 text-left"
        >
          {mode === "signup" && (
            <>
              <div className="login-pill-wrap">
                <input
                  type="text"
                  autoComplete="off"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Enter username"
                  className="login-pill-input w-full rounded-full px-5 py-3 text-sm outline-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="login-pill-wrap">
                  <input
                    type="text"
                    autoComplete="off"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="First name"
                    className="login-pill-input w-full rounded-full px-5 py-3 text-sm outline-none"
                  />
                </div>
                <div className="login-pill-wrap">
                  <input
                    type="text"
                    autoComplete="off"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    placeholder="Last name"
                    className="login-pill-input w-full rounded-full px-5 py-3 text-sm outline-none"
                  />
                </div>
              </div>
              <div className="login-pill-wrap">
                <input
                  type="tel"
                  autoComplete="off"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Phone number"
                  className="login-pill-input w-full rounded-full px-5 py-3 text-sm outline-none"
                />
              </div>
            </>
          )}

          <div className="login-pill-wrap">
            <input
              type={mode === "login" ? "text" : "email"}
              autoComplete="off"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={mode === "login" ? "Email or username" : "Enter email"}
              className="login-pill-input w-full rounded-full px-5 py-3 text-sm outline-none"
            />
          </div>

          <div className="login-pill-wrap relative">
            <input
              type={showPassword ? "text" : "password"}
              autoComplete="off"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              className="login-pill-input w-full rounded-full py-3 pr-11 pl-5 text-sm outline-none"
            />
            <button
              type="button"
              onClick={() => setShowPassword((p) => !p)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute top-1/2 right-4 -translate-y-1/2 cursor-pointer text-zinc-400 transition hover:text-white"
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
            <div className="rounded-2xl border border-rose-500/30 bg-rose-500/10 px-4 py-2.5 text-center text-xs text-rose-300">
              {error}
            </div>
          )}

          <button
            type="submit"
            className="mt-1 w-full cursor-pointer rounded-full bg-[#8b5cf6] py-3 text-sm font-semibold text-white shadow-[0_8px_28px_rgba(var(--accent-rgb),0.45)] transition duration-200 hover:brightness-110 active:scale-[0.98]"
          >
            {mode === "login" ? "Sign In" : "Create Account"}
          </button>
        </form>

        <div className="mt-6">
          <Link href="/" className="text-xs text-zinc-500 transition hover:text-zinc-300">
            ← Back to MovieHub
          </Link>
        </div>
      </div>
    </div>
  );
}
