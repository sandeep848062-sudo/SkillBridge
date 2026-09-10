import Link from "next/link";
import {
  ArrowRight,
  BrainCircuit,
  Building2,
  CheckCircle2,
  GraduationCap,
  LineChart,
  Sparkles,
  Target,
  Users,
} from "lucide-react";

const benefits = [
  {
    icon: GraduationCap,
    title: "For Students",
    description:
      "Discover your Skill DNA, understand your career readiness, identify skill gaps, and get a personalized learning path.",
  },
  {
    icon: Building2,
    title: "For Institutions",
    description:
      "Understand student skill readiness and identify the gap between academic learning and industry requirements.",
  },
  {
    icon: Users,
    title: "For Industry",
    description:
      "Discover candidates based on relevant skills, opportunity compatibility, and career readiness.",
  },
];

const pipeline = [
  "Resume",
  "Skill Intelligence",
  "Opportunity Match",
  "Skill Gap",
  "Career Readiness",
  "Learning Roadmap",
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f8fafc] text-slate-950">
      {/* Navigation */}
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-950 text-white">
            <BrainCircuit className="h-5 w-5" />
          </div>

          <div>
            <div className="text-lg font-bold tracking-tight">SkillBridge</div>
            <div className="text-[10px] font-medium uppercase tracking-[0.2em] text-slate-500">
              Skill Intelligence
            </div>
          </div>
        </Link>

        <div className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
          <a href="#how-it-works" className="transition hover:text-slate-950">
            How it works
          </a>
          <a href="#stakeholders" className="transition hover:text-slate-950">
            For everyone
          </a>
        </div>

        <Link
          href="/student"
          className="hidden rounded-xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 sm:block"
        >
          Get started
        </Link>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute left-1/2 top-0 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-blue-100/60 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-6 pb-24 pt-16 lg:px-8 lg:pt-24">
          <div className="mx-auto max-w-4xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-600 shadow-sm">
              <Sparkles className="h-4 w-4" />
              Smart India Hackathon 2026
            </div>

            <h1 className="text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
              Turn skills into
              <span className="block text-slate-500">opportunities.</span>
            </h1>

            <p className="mx-auto mt-7 max-w-2xl text-lg leading-8 text-slate-600">
              SkillBridge uses AI-powered skill intelligence to connect student
              capabilities with industry requirements, identify skill gaps, and
              create actionable career pathways.
            </p>

            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                href="/student"
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-slate-950 px-6 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-slate-800"
              >
                Analyze my skills
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </Link>

              <a
                href="#how-it-works"
                className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                Explore the platform
              </a>
            </div>
          </div>

          {/* Pipeline */}
          <div id="how-it-works" className="mt-24">
            <div className="mb-8 text-center">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
                Skill intelligence pipeline
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight">
                From resume to career action
              </h2>
            </div>

            <div className="grid gap-3 md:grid-cols-3 lg:grid-cols-6">
              {pipeline.map((item, index) => (
                <div
                  key={item}
                  className="relative rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="mb-4 flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100 text-sm font-bold text-slate-700">
                    {String(index + 1).padStart(2, "0")}
                  </div>

                  <p className="text-sm font-semibold leading-5">{item}</p>

                  {index < pipeline.length - 1 && (
                    <ArrowRight className="absolute -right-3 top-1/2 z-10 hidden h-5 w-5 -translate-y-1/2 text-slate-400 lg:block" />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Preview card */}
          <div className="mt-16 overflow-hidden rounded-3xl border border-slate-200 bg-slate-950 p-2 shadow-2xl">
            <div className="rounded-[22px] bg-white p-6 sm:p-8">
              <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
                <div>
                  <p className="text-sm font-medium text-slate-500">
                    Your career intelligence
                  </p>
                  <h3 className="mt-1 text-2xl font-bold">
                    Understand where you stand.
                  </h3>
                </div>

                <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border-4 border-slate-900 text-sm font-bold">
                    78%
                  </div>
                  <div>
                    <p className="text-sm font-semibold">Career Readiness</p>
                    <p className="text-xs text-slate-500">Job Ready</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                {[
                  ["Skills identified", "24", "Strong profile"],
                  ["Best opportunity", "82%", "Data Science Intern"],
                  ["Skill gaps", "4", "2 high priority"],
                ].map(([label, value, note]) => (
                  <div
                    key={label}
                    className="rounded-2xl border border-slate-200 p-5"
                  >
                    <p className="text-sm text-slate-500">{label}</p>
                    <p className="mt-2 text-3xl font-bold">{value}</p>
                    <p className="mt-1 text-xs text-slate-500">{note}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stakeholders */}
      <section
        id="stakeholders"
        className="border-t border-slate-200 bg-white py-24"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
              One platform. Three stakeholders.
            </p>

            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              Connecting academia with industry.
            </h2>

            <p className="mt-4 leading-7 text-slate-600">
              SkillBridge creates a common skill language between students,
              educational institutions, and employers.
            </p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {benefits.map((benefit) => {
              const Icon = benefit.icon;

              return (
                <div
                  key={benefit.title}
                  className="rounded-3xl border border-slate-200 bg-slate-50 p-7 transition hover:-translate-y-1 hover:bg-white hover:shadow-lg"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white shadow-sm">
                    <Icon className="h-5 w-5" />
                  </div>

                  <h3 className="mt-6 text-xl font-bold">{benefit.title}</h3>

                  <p className="mt-3 text-sm leading-6 text-slate-600">
                    {benefit.description}
                  </p>

                  <div className="mt-6 flex items-center gap-2 text-xs font-semibold text-slate-700">
                    <CheckCircle2 className="h-4 w-4" />
                    Skill-driven intelligence
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-slate-950 py-24 text-white">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10">
            <Target className="h-7 w-7" />
          </div>

          <h2 className="mt-7 text-4xl font-bold tracking-tight sm:text-5xl">
            Know your skills.
            <br />
            Know your next move.
          </h2>

          <p className="mx-auto mt-5 max-w-xl leading-7 text-slate-400">
            Turn your current capabilities into a clear path toward the
            opportunities you want.
          </p>

          <Link
            href="/student"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-semibold text-slate-950 transition hover:bg-slate-200"
          >
            Start skill analysis
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 px-6 pb-10 text-center text-sm text-slate-500">
        <div className="mx-auto max-w-7xl border-t border-white/10 pt-8">
          SkillBridge · Academia–Industry Skill Intelligence Platform · SIH
          2026
        </div>
      </footer>
    </main>
  );
}