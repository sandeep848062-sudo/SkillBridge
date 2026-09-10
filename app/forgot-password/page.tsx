"use client";

import { FormEvent, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Mail,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    const cleanEmail = email.trim();

    if (!cleanEmail) {
      setError("Please enter your email address.");
      return;
    }

    if (!/^\S+@\S+\.\S+$/.test(cleanEmail)) {
      setError("Please enter a valid email address.");
      return;
    }

    setLoading(true);

    // Temporary frontend-only flow.
    // This will be connected to the backend later.
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 800);
  }

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <div className="grid min-h-screen lg:grid-cols-[1.05fr_0.95fr]">

        {/* Left branding panel */}
        <section className="relative hidden overflow-hidden bg-slate-950 px-10 py-10 text-white lg:flex lg:flex-col lg:justify-between xl:px-16">
          <div className="absolute -right-32 -top-32 h-80 w-80 rounded-full bg-indigo-500/20 blur-3xl" />
          <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl" />

          <div className="relative">
            <a
              href="/"
              className="inline-flex items-center gap-2 text-lg font-semibold tracking-tight"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-slate-950">
                <Sparkles size={18} />
              </span>
              SkillBridge
            </a>
          </div>

          <div className="relative max-w-xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-300">
              <ShieldCheck size={14} />
              Secure account recovery
            </div>

            <h1 className="text-4xl font-semibold leading-tight tracking-tight xl:text-5xl">
              Get back to your
              <span className="block text-indigo-300">
                skill journey.
              </span>
            </h1>

            <p className="mt-6 max-w-lg text-base leading-7 text-slate-400">
              Recover access to your SkillBridge account and continue
              building your skills, improving your industry alignment,
              and discovering new opportunities.
            </p>

            <div className="mt-10 grid gap-3">
              {[
                "Your account stays protected",
                "Recovery will be handled securely",
                "Continue your personalized career journey",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 text-sm text-slate-300"
                >
                  <CheckCircle2 size={17} className="text-indigo-300" />
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="relative text-xs text-slate-500">
            SkillBridge • SIH 2026 Prototype
          </div>
        </section>

        {/* Right form */}
        <section className="flex min-h-screen items-center justify-center px-6 py-10 sm:px-10">
          <div className="w-full max-w-md">

            {/* Mobile logo */}
            <a
              href="/"
              className="mb-10 inline-flex items-center gap-2 text-lg font-semibold tracking-tight lg:hidden"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-950 text-white">
                <Sparkles size={18} />
              </span>
              SkillBridge
            </a>

            {!submitted ? (
              <>
                <div className="mb-8">
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
                    <Mail size={23} />
                  </div>

                  <h2 className="text-3xl font-semibold tracking-tight text-slate-950">
                    Forgot your password?
                  </h2>

                  <p className="mt-3 text-sm leading-6 text-slate-500">
                    Enter the email address associated with your SkillBridge
                    account. We&apos;ll send instructions to reset your password.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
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
                        onChange={(event) => setEmail(event.target.value)}
                        placeholder="you@example.com"
                        className="w-full rounded-xl border border-slate-200 bg-white py-3.5 pl-11 pr-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
                      />
                    </div>
                  </div>

                  {error && (
                    <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
                      {error}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-slate-950 px-4 py-3.5 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {loading ? (
                      "Sending..."
                    ) : (
                      <>
                        Send reset instructions
                        <ArrowRight size={17} />
                      </>
                    )}
                  </button>
                </form>

                <div className="mt-8 text-center">
                  <a
                    href="/login"
                    className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition hover:text-slate-950"
                  >
                    <ArrowLeft size={16} />
                    Back to login
                  </a>
                </div>

                <p className="mt-10 text-center text-xs leading-5 text-slate-400">
                  Password recovery is currently a frontend prototype.
                  Backend email recovery will be connected during integration.
                </p>
              </>
            ) : (
              <div className="text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
                  <CheckCircle2 size={30} />
                </div>

                <h2 className="mt-6 text-3xl font-semibold tracking-tight text-slate-950">
                  Check your email
                </h2>

                <p className="mx-auto mt-4 max-w-sm text-sm leading-6 text-slate-500">
                  If an account exists for{" "}
                  <span className="font-medium text-slate-700">
                    {email.trim()}
                  </span>
                  , password reset instructions will be sent there.
                </p>

                <a
                  href="/login"
                  className="mt-8 inline-flex items-center justify-center gap-2 rounded-xl bg-slate-950 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-slate-800"
                >
                  Back to login
                  <ArrowRight size={17} />
                </a>

                <p className="mt-6 text-xs text-slate-400">
                  Didn&apos;t receive anything? Check your spam folder.
                </p>
              </div>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}