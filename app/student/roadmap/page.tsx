"use client";

import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock3,
  Code2,
  Lock,
  Menu,
  Shield,
  Target,
  Terminal,
  X,
  Zap,
} from "lucide-react";

const roadmap = [
  {
    stage: "01",
    title: "Security Foundations",
    duration: "1–2 weeks",
    description:
      "Build the networking and security fundamentals needed before starting penetration testing.",
    topics: [
      "Computer Networks",
      "TCP/IP & HTTP",
      "Linux Fundamentals",
      "Web Security Basics",
    ],
    icon: BookOpen,
  },
  {
    stage: "02",
    title: "Penetration Testing",
    duration: "3–4 weeks",
    description:
      "Learn the core methodology used to identify and validate vulnerabilities in systems and applications.",
    topics: [
      "Reconnaissance",
      "Vulnerability Assessment",
      "Web Application Testing",
      "Burp Suite Fundamentals",
    ],
    icon: Terminal,
  },
  {
    stage: "03",
    title: "Practical Security",
    duration: "2–3 weeks",
    description:
      "Apply your knowledge through controlled labs, vulnerability analysis, and security projects.",
    topics: [
      "CTF Practice",
      "OWASP Top 10",
      "Security Reporting",
      "Portfolio Project",
    ],
    icon: Shield,
  },
];

export default function RoadmapPage() {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [completed, setCompleted] = useState<number[]>([]);

  function toggleStage(index: number) {
    setCompleted((current) =>
      current.includes(index)
        ? current.filter((item) => item !== index)
        : [...current, index]
    );
  }

  const progress = Math.round((completed.length / roadmap.length) * 100);

  return (
    <div className="min-h-screen bg-[#f7f8fa] text-slate-900">
      {/* Mobile menu */}
      {mobileMenu && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-black/30"
            onClick={() => setMobileMenu(false)}
          />

          <aside className="relative h-full w-72 bg-white p-6 shadow-xl">
            <div className="mb-8 flex items-center justify-between">
              <div>
                <p className="text-xl font-bold tracking-tight">
                  SkillBridge
                </p>
                <p className="text-xs text-slate-500">
                  Skill Intelligence
                </p>
              </div>

              <button
                onClick={() => setMobileMenu(false)}
                className="rounded-lg p-2 hover:bg-slate-100"
              >
                <X size={20} />
              </button>
            </div>

            <nav className="space-y-2 text-sm">
              <a
                href="/student"
                className="flex items-center gap-3 rounded-xl px-4 py-3 text-slate-600 hover:bg-slate-100"
              >
                <Target size={18} />
                Dashboard
              </a>

              <a
                href="/resume"
                className="flex items-center gap-3 rounded-xl px-4 py-3 text-slate-600 hover:bg-slate-100"
              >
                <BookOpen size={18} />
                Resume Analysis
              </a>

              <a
                href="/student/roadmap"
                className="flex items-center gap-3 rounded-xl bg-slate-900 px-4 py-3 font-medium text-white"
              >
                <Zap size={18} />
                Learning Roadmap
              </a>
            </nav>
          </aside>
        </div>
      )}

      <div className="flex min-h-screen">
        {/* Desktop sidebar */}
        <aside className="hidden w-64 shrink-0 border-r border-slate-200 bg-white lg:block">
          <div className="sticky top-0 p-6">
            <div className="mb-10">
              <p className="text-xl font-bold tracking-tight">
                SkillBridge
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Academia × Industry
              </p>
            </div>

            <nav className="space-y-2 text-sm">
              <a
                href="/student"
                className="flex items-center gap-3 rounded-xl px-4 py-3 text-slate-600 transition hover:bg-slate-100"
              >
                <Target size={18} />
                Dashboard
              </a>

              <a
                href="/resume"
                className="flex items-center gap-3 rounded-xl px-4 py-3 text-slate-600 transition hover:bg-slate-100"
              >
                <BookOpen size={18} />
                Resume Analysis
              </a>

              <a
                href="/student/skills"
                className="flex items-center gap-3 rounded-xl px-4 py-3 text-slate-600 transition hover:bg-slate-100"
              >
                <Shield size={18} />
                Skill Intelligence
              </a>

              <a
                href="/student/roadmap"
                className="flex items-center gap-3 rounded-xl bg-slate-900 px-4 py-3 font-medium text-white"
              >
                <Zap size={18} />
                Learning Roadmap
              </a>
            </nav>
          </div>
        </aside>

        {/* Main */}
        <main className="min-w-0 flex-1">
          {/* Header */}
          <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur">
            <div className="flex h-16 items-center justify-between px-5 sm:px-8 lg:px-10">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setMobileMenu(true)}
                  className="rounded-lg p-2 hover:bg-slate-100 lg:hidden"
                >
                  <Menu size={21} />
                </button>

                <div>
                  <p className="text-sm font-semibold">
                    Learning Roadmap
                  </p>
                  <p className="hidden text-xs text-slate-500 sm:block">
                    Personalized skill development plan
                  </p>
                </div>
              </div>

              <a
                href="/student/skills"
                className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-700 transition hover:bg-slate-50"
              >
                <ArrowLeft size={15} />
                <span className="hidden sm:inline">
                  Skill Intelligence
                </span>
              </a>
            </div>
          </header>

          <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8 lg:px-10">
            {/* Hero */}
            <section className="mb-8">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600">
                <Zap size={14} />
                AI-Powered Learning Path
              </div>

              <h1 className="max-w-3xl text-3xl font-bold tracking-tight sm:text-4xl">
                From skill gap to opportunity ready.
              </h1>

              <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-500">
                Your roadmap is generated from the skills required by your
                target opportunity. Focus on the highest-impact skills first.
              </p>
            </section>

            {/* Target card */}
            <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7">
              <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-slate-900 text-white">
                    <Shield size={23} />
                  </div>

                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Target Skill
                    </p>

                    <h2 className="mt-1 text-xl font-bold capitalize">
                      Penetration Testing
                    </h2>

                    <p className="mt-1 text-sm text-slate-500">
                      Required for the selected Cybersecurity opportunity
                    </p>
                  </div>
                </div>

                <div className="rounded-xl border border-slate-200 px-5 py-4">
                  <div className="flex items-center gap-2 text-xs text-slate-400">
                    <Clock3 size={14} />
                    Estimated path
                  </div>

                  <p className="mt-1 text-lg font-bold">
                    6–9 weeks
                  </p>
                </div>
              </div>
            </section>

            {/* Progress */}
            <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm font-semibold">
                    Roadmap Progress
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    Complete each stage to build opportunity readiness.
                  </p>
                </div>

                <div className="text-left sm:text-right">
                  <p className="text-2xl font-bold">{progress}%</p>
                  <p className="text-xs text-slate-400">
                    {completed.length} of {roadmap.length} stages
                  </p>
                </div>
              </div>

              <div className="mt-5 h-2 overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full bg-slate-900 transition-all duration-500"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </section>

            {/* Roadmap */}
            <section className="mt-8">
              <div className="mb-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Personalized Roadmap
                </p>

                <h2 className="mt-1 text-2xl font-bold">
                  Your learning journey
                </h2>
              </div>

              <div className="space-y-5">
                {roadmap.map((item, index) => {
                  const Icon = item.icon;
                  const isComplete = completed.includes(index);

                  return (
                    <div
                      key={item.stage}
                      className={`rounded-2xl border bg-white p-6 transition ${
                        isComplete
                          ? "border-slate-900"
                          : "border-slate-200"
                      }`}
                    >
                      <div className="flex flex-col gap-6 md:flex-row">
                        {/* Number */}
                        <div className="flex items-start gap-4">
                          <div
                            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl font-bold ${
                              isComplete
                                ? "bg-slate-900 text-white"
                                : "bg-slate-100 text-slate-700"
                            }`}
                          >
                            {isComplete ? (
                              <CheckCircle2 size={22} />
                            ) : (
                              item.stage
                            )}
                          </div>

                          <div className="md:hidden">
                            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                              Stage {item.stage}
                            </p>

                            <h3 className="mt-1 text-lg font-bold">
                              {item.title}
                            </h3>
                          </div>
                        </div>

                        {/* Content */}
                        <div className="min-w-0 flex-1">
                          <div className="hidden md:block">
                            <div className="flex flex-wrap items-center gap-3">
                              <h3 className="text-lg font-bold">
                                {item.title}
                              </h3>

                              <span className="rounded-full bg-slate-100 px-3 py-1 text-[11px] font-semibold text-slate-600">
                                Stage {item.stage}
                              </span>
                            </div>
                          </div>

                          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
                            {item.description}
                          </p>

                          <div className="mt-5 grid gap-2 sm:grid-cols-2">
                            {item.topics.map((topic) => (
                              <div
                                key={topic}
                                className="flex items-center gap-2 rounded-lg bg-slate-50 px-3 py-2.5"
                              >
                                <Icon size={15} className="shrink-0" />
                                <span className="text-xs font-medium">
                                  {topic}
                                </span>
                              </div>
                            ))}
                          </div>

                          <div className="mt-5 flex flex-col gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:items-center sm:justify-between">
                            <div className="flex items-center gap-2 text-xs text-slate-400">
                              <Clock3 size={14} />
                              {item.duration}
                            </div>

                            <button
                              onClick={() => toggleStage(index)}
                              className={`flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-xs font-semibold transition ${
                                isComplete
                                  ? "bg-slate-100 text-slate-700 hover:bg-slate-200"
                                  : "bg-slate-900 text-white hover:bg-slate-800"
                              }`}
                            >
                              {isComplete ? (
                                <>
                                  <CheckCircle2 size={15} />
                                  Completed
                                </>
                              ) : (
                                <>
                                  Mark as Complete
                                  <ArrowRight size={15} />
                                </>
                              )}
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Why this roadmap */}
            <section className="mt-8 grid gap-5 md:grid-cols-3">
              <InfoCard
                icon={<Target size={19} />}
                title="Gap Driven"
                description="The roadmap focuses on skills your target opportunity actually requires."
              />

              <InfoCard
                icon={<Code2 size={19} />}
                title="Practical"
                description="Learning moves from fundamentals to hands-on security projects."
              />

              <InfoCard
                icon={<TrendingIcon />}
                title="Outcome Focused"
                description="The goal is measurable improvement in your industry readiness."
              />
            </section>

            {/* Final CTA */}
            <section className="mt-8 overflow-hidden rounded-2xl bg-slate-900 p-7 text-white sm:p-9">
              <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                <div>
                  <div className="mb-3 flex items-center gap-2 text-slate-400">
                    <Lock size={15} />
                    <span className="text-xs font-semibold uppercase tracking-wider">
                      Career Progression
                    </span>
                  </div>

                  <h2 className="text-2xl font-bold tracking-tight">
                    Ready for the next opportunity?
                  </h2>

                  <p className="mt-2 max-w-xl text-sm leading-6 text-slate-400">
                    Complete your skill roadmap and return to SkillBridge to
                    discover opportunities aligned with your improved profile.
                  </p>
                </div>

                <a
                  href="/student/skills"
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-100"
                >
                  Back to Intelligence
                  <ArrowRight size={17} />
                </a>
              </div>
            </section>

            <footer className="py-8 text-center text-xs text-slate-400">
              SkillBridge • SIH 2026 • Personalized Learning Roadmap
            </footer>
          </div>
        </main>
      </div>
    </div>
  );
}

function InfoCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5">
      <div className="mb-4 flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100">
        {icon}
      </div>

      <p className="text-sm font-semibold">{title}</p>

      <p className="mt-2 text-xs leading-5 text-slate-500">
        {description}
      </p>
    </div>
  );
}

function TrendingIcon() {
  return <TrendingUpIcon />;
}

function TrendingUpIcon() {
  return <Zap size={19} />;
}
