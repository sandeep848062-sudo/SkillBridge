"use client";

import {
  ArrowLeft,
  Eye,
  EyeOff,
  LockKeyhole,
  LogIn,
  Mail,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { FormEvent, useState } from "react";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setError("");

    if (!email.trim() || !password.trim()) {
      setError("Please enter your email and password.");
      return;
    }

    /*
      Temporary frontend-only login flow.

      Real authentication will be connected to your
      teammate's backend API once the authentication
      endpoint contract is available.
    */

    setLoading(true);

    setTimeout(() => {
      setLoading(false);

      sessionStorage.setItem("skillbridge_logged_in", "true");

      if (rememberMe) {
        localStorage.setItem("skillbridge_remember_me", "true");
      }

      window.location.href = "/student";
    }, 800);
  }

  return (
    <main className="min-h-screen bg-[#f7f8fa] text-slate-900">
      <div className="grid min-h-screen lg:grid-cols-2">
        {/* Left side */}
        <section className="hidden bg-slate-950 px-10 py-10 text-white lg:flex lg:flex-col lg:justify-between xl:px-16">
          <div>
            <a
              href="/"
              className="inline-flex items-center gap-2 text-sm font-semibold text-white"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-500">
                <Sparkles size={18} />
              </div>

              SkillBridge
            </a>
          </div>

          <div className="max-w-xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-300">
              <ShieldCheck size={14} />
              AI-powered career intelligence
            </div>

            <h1 className="text-4xl font-bold leading-tight xl:text-5xl">
              Turn your skills into your next opportunity.
            </h1>

            <p className="mt-6 max-w-lg text-base leading-7 text-slate-400">
              SkillBridge connects your skills with industry
              requirements, identifies critical gaps, and creates
              actionable learning roadmaps.
            </p>

            <div className="mt-10 grid grid-cols-3 gap-3">
              <Feature
                value="AI"
                label="Skill Intelligence"
              />

              <Feature
                value="Gap"
                label="Skill Analysis"
              />

              <Feature
                value="Roadmap"
                label="Personalized Growth"
              />
            </div>
          </div>

          <p className="text-xs text-slate-500">
            SkillBridge • SIH 2026 Prototype
          </p>
        </section>

        {/* Right side */}
        <section className="flex min-h-screen items-center justify-center px-5 py-10 sm:px-8">
          <div className="w-full max-w-md">
            {/* Mobile brand */}
            <div className="mb-10 lg:hidden">
              <a
                href="/"
                className="inline-flex items-center gap-2 text-lg font-bold"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white">
                  <Sparkles size={18} />
                </div>

                SkillBridge
              </a>
            </div>

            {/* Back */}
            <a
              href="/"
              className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-slate-900"
            >
              <ArrowLeft size={16} />
              Back to home
            </a>

            {/* Heading */}
            <div className="mb-8">
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-indigo-600">
                Welcome back
              </p>

              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Sign in to SkillBridge
              </h2>

              <p className="mt-3 text-sm leading-6 text-slate-500">
                Continue your skill intelligence and career journey.
              </p>
            </div>

            {/* Login card */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <form
                onSubmit={handleSubmit}
                className="space-y-5"
              >
                {/* Email */}
                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-medium text-slate-700"
                  >
                    Email address
                  </label>

                  <div className="relative">
                    <Mail
                      size={18}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                    />

                    <input
                      id="email"
                      type="email"
                      value={email}
                      onChange={(event) =>
                        setEmail(event.target.value)
                      }
                      placeholder="you@example.com"
                      autoComplete="email"
                      className="h-12 w-full rounded-xl border border-slate-200 bg-white pl-11 pr-4 text-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
                    />
                  </div>
                </div>

                {/* Password */}
                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <label
                      htmlFor="password"
                      className="block text-sm font-medium text-slate-700"
                    >
                      Password
                    </label>

                    <a
                      href="/forgot-password"
                      className="text-xs font-semibold text-indigo-600 transition hover:text-indigo-700"
                    >
                      Forgot password?
                    </a>
                  </div>

                  <div className="relative">
                    <LockKeyhole
                      size={18}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                    />

                    <input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(event) =>
                        setPassword(event.target.value)
                      }
                      placeholder="Enter your password"
                      autoComplete="current-password"
                      className="h-12 w-full rounded-xl border border-slate-200 bg-white pl-11 pr-12 text-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
                    />

                    <button
                      type="button"
                      onClick={() =>
                        setShowPassword(!showPassword)
                      }
                      aria-label={
                        showPassword
                          ? "Hide password"
                          : "Show password"
                      }
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-slate-700"
                    >
                      {showPassword ? (
                        <EyeOff size={18} />
                      ) : (
                        <Eye size={18} />
                      )}
                    </button>
                  </div>
                </div>

                {/* Remember me */}
                <label className="flex cursor-pointer items-center gap-3">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(event) =>
                      setRememberMe(event.target.checked)
                    }
                    className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                  />

                  <span className="text-sm text-slate-600">
                    Remember me
                  </span>
                </label>

                {/* Error */}
                {error && (
                  <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
                    {error}
                  </div>
                )}

                {/* Submit */}
                <button
                  type="submit"
                  disabled={loading}
                  className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-slate-950 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading ? (
                    <>
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                      Signing in...
                    </>
                  ) : (
                    <>
                      <LogIn size={17} />
                      Sign in
                    </>
                  )}
                </button>
              </form>

              {/* Register */}
              <div className="mt-7 border-t border-slate-100 pt-6 text-center">
                <p className="text-sm text-slate-500">
                  Don't have an account?{" "}
                  <a
                    href="/register"
                    className="font-semibold text-indigo-600 transition hover:text-indigo-700"
                  >
                    Create one
                  </a>
                </p>
              </div>
            </div>

            {/* Security note */}
            <div className="mt-6 flex items-start gap-3 rounded-xl border border-slate-200 bg-white/70 p-4">
              <ShieldCheck
                size={18}
                className="mt-0.5 shrink-0 text-emerald-600"
              />

              <p className="text-xs leading-5 text-slate-500">
                Your authentication will be securely handled by
                the SkillBridge backend when the production
                authentication service is connected.
              </p>
            </div>

            <p className="mt-8 text-center text-xs text-slate-400">
              © 2026 SkillBridge
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}

function Feature({
  value,
  label,
}: {
  value: string;
  label: string;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
      <p className="text-sm font-bold text-white">
        {value}
      </p>

      <p className="mt-1 text-xs leading-5 text-slate-500">
        {label}
      </p>
    </div>
  );
}