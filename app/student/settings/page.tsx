"use client";

import {
  ArrowLeft,
  Check,
  LogOut,
  Moon,
  Monitor,
  Shield,
  Sun,
  Trash2,
  User,
  Database,
  Info,
} from "lucide-react";
import { useEffect, useState } from "react";

type Theme = "light" | "dark" | "system";

export default function SettingsPage() {
  const [theme, setTheme] = useState<Theme>("system");
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem(
      "skillbridge_theme"
    ) as Theme | null;

    if (
      savedTheme === "light" ||
      savedTheme === "dark" ||
      savedTheme === "system"
    ) {
      setTheme(savedTheme);
      applyTheme(savedTheme);
    } else {
      applyTheme("system");
    }
  }, []);

  function applyTheme(selectedTheme: Theme) {
    const root = document.documentElement;

    if (selectedTheme === "dark") {
      root.classList.add("dark");
      return;
    }

    if (selectedTheme === "light") {
      root.classList.remove("dark");
      return;
    }

    const prefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)"
    ).matches;

    if (prefersDark) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }

  function changeTheme(selectedTheme: Theme) {
    setTheme(selectedTheme);
    localStorage.setItem("skillbridge_theme", selectedTheme);
    applyTheme(selectedTheme);

    setSaved(true);

    setTimeout(() => {
      setSaved(false);
    }, 1500);
  }

  function clearAnalysisData() {
    sessionStorage.removeItem("skillbridge_analysis");

    alert("Your current analysis data has been cleared.");
  }

  function deleteLocalData() {
    sessionStorage.clear();
    localStorage.removeItem("skillbridge_theme");

    setShowDeleteConfirm(false);

    alert("All local SkillBridge data has been deleted.");

    window.location.href = "/";
  }

  function logout() {
    sessionStorage.clear();

    alert("You have been logged out.");

    window.location.href = "/";
  }

  return (
    <main className="min-h-screen bg-[#f7f8fa] text-slate-900 transition-colors dark:bg-[#0b1120] dark:text-slate-100">
      <div className="mx-auto max-w-5xl px-5 py-8 sm:px-8">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <a
            href="/student"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <ArrowLeft size={17} />
            Back to Dashboard
          </a>

          {saved && (
            <div className="flex items-center gap-2 rounded-full bg-emerald-50 px-4 py-2 text-sm font-medium text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400">
              <Check size={16} />
              Saved
            </div>
          )}
        </div>

        {/* Page title */}
        <div className="mb-8">
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.16em] text-indigo-600 dark:text-indigo-400">
            SkillBridge
          </p>

          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Settings
          </h1>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500 dark:text-slate-400">
            Manage your account preferences, appearance, privacy,
            and local application data.
          </p>
        </div>

        <div className="space-y-6">
          {/* Account */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-950/50 dark:text-indigo-400">
                <User size={20} />
              </div>

              <div>
                <h2 className="font-semibold">Account</h2>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Your SkillBridge profile
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-slate-100 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-950">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                    Student Account
                  </p>

                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                    Authentication will be connected to the
                    SkillBridge backend.
                  </p>
                </div>

                <span className="w-fit rounded-full bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-700 dark:bg-amber-950/40 dark:text-amber-400">
                  Prototype
                </span>
              </div>
            </div>
          </section>

          {/* Appearance */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-50 text-violet-600 dark:bg-violet-950/50 dark:text-violet-400">
                <Sun size={20} />
              </div>

              <div>
                <h2 className="font-semibold">Appearance</h2>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Choose how SkillBridge looks
                </p>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              <ThemeButton
                active={theme === "light"}
                icon={<Sun size={18} />}
                title="Light"
                description="Bright interface"
                onClick={() => changeTheme("light")}
              />

              <ThemeButton
                active={theme === "dark"}
                icon={<Moon size={18} />}
                title="Dark"
                description="Dark interface"
                onClick={() => changeTheme("dark")}
              />

              <ThemeButton
                active={theme === "system"}
                icon={<Monitor size={18} />}
                title="System"
                description="Follow device"
                onClick={() => changeTheme("system")}
              />
            </div>
          </section>

          {/* Privacy */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-400">
                <Shield size={20} />
              </div>

              <div>
                <h2 className="font-semibold">Privacy & Data</h2>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Control your locally stored SkillBridge data
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <button
                onClick={clearAnalysisData}
                className="flex w-full items-center justify-between rounded-xl border border-slate-200 p-4 text-left transition hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-800"
              >
                <div className="flex items-center gap-3">
                  <Database
                    size={19}
                    className="text-slate-500 dark:text-slate-400"
                  />

                  <div>
                    <p className="text-sm font-medium">
                      Clear Analysis Data
                    </p>

                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                      Remove the currently stored resume analysis.
                    </p>
                  </div>
                </div>

                <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                  Clear
                </span>
              </button>

              <button
                onClick={() => setShowDeleteConfirm(true)}
                className="flex w-full items-center justify-between rounded-xl border border-red-200 p-4 text-left transition hover:bg-red-50 dark:border-red-900/60 dark:hover:bg-red-950/30"
              >
                <div className="flex items-center gap-3">
                  <Trash2
                    size={19}
                    className="text-red-500"
                  />

                  <div>
                    <p className="text-sm font-medium text-red-700 dark:text-red-400">
                      Delete Local Data
                    </p>

                    <p className="mt-1 text-xs text-red-500/80 dark:text-red-400/70">
                      Remove all SkillBridge data stored in this browser.
                    </p>
                  </div>
                </div>

                <span className="text-xs font-semibold text-red-600 dark:text-red-400">
                  Delete
                </span>
              </button>
            </div>
          </section>

          {/* Account actions */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                <LogOut size={20} />
              </div>

              <div>
                <h2 className="font-semibold">Account Actions</h2>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Manage your current session
                </p>
              </div>
            </div>

            <button
              onClick={logout}
              className="flex w-full items-center justify-between rounded-xl border border-slate-200 p-4 text-left transition hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-800"
            >
              <div className="flex items-center gap-3">
                <LogOut
                  size={19}
                  className="text-slate-500 dark:text-slate-400"
                />

                <div>
                  <p className="text-sm font-medium">
                    Log Out
                  </p>

                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    End your current SkillBridge session.
                  </p>
                </div>
              </div>

              <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                Log out
              </span>
            </button>
          </section>

          {/* About */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-start gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                <Info size={20} />
              </div>

              <div>
                <h2 className="font-semibold">
                  About SkillBridge
                </h2>

                <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">
                  SkillBridge is an AI-powered skill intelligence
                  platform designed to connect student skills with
                  industry opportunities, identify critical skill
                  gaps, and generate actionable learning roadmaps.
                </p>

                <p className="mt-4 text-xs font-medium text-slate-400 dark:text-slate-500">
                  SkillBridge • SIH 2026 Prototype
                </p>
              </div>
            </div>
          </section>
        </div>

        <div className="py-8 text-center text-xs text-slate-400 dark:text-slate-600">
          Your career journey. Your skills. Your next opportunity.
        </div>
      </div>

      {/* Delete confirmation */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 px-5 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-red-100 text-red-600 dark:bg-red-950/50 dark:text-red-400">
              <Trash2 size={22} />
            </div>

            <h3 className="text-lg font-semibold">
              Delete local data?
            </h3>

            <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">
              This will remove your stored analysis, session
              information, and SkillBridge appearance preference
              from this browser. This action cannot be undone.
            </p>

            <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <button
                onClick={() => setShowDeleteConfirm(false)}
                className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                Cancel
              </button>

              <button
                onClick={deleteLocalData}
                className="rounded-xl bg-red-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700"
              >
                Delete Data
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

function ThemeButton({
  active,
  icon,
  title,
  description,
  onClick,
}: {
  active: boolean;
  icon: React.ReactNode;
  title: string;
  description: string;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`relative rounded-xl border p-4 text-left transition ${
        active
          ? "border-indigo-500 bg-indigo-50 dark:border-indigo-500 dark:bg-indigo-950/40"
          : "border-slate-200 hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-800"
      }`}
    >
      <div
        className={`mb-3 flex h-9 w-9 items-center justify-center rounded-lg ${
          active
            ? "bg-indigo-100 text-indigo-600 dark:bg-indigo-900/60 dark:text-indigo-400"
            : "bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400"
        }`}
      >
        {icon}
      </div>

      <p className="text-sm font-semibold">{title}</p>

      <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
        {description}
      </p>

      {active && (
        <div className="absolute right-3 top-3 text-indigo-600 dark:text-indigo-400">
          <Check size={16} />
        </div>
      )}
    </button>
  );
}