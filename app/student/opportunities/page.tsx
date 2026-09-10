"use client";

import {
  ArrowLeft,
  ArrowRight,
  BriefcaseBusiness,
  CheckCircle2,
  ChevronRight,
  Clock3,
  MapPin,
  Menu,
  Shield,
  Sparkles,
  Target,
  TrendingUp,
  X,
  Zap,
} from "lucide-react";
import { useState } from "react";

const opportunities = [
  {
    title: "Cybersecurity Intern",
    company: "SecureTech Labs",
    location: "Bhubaneswar / Remote",
    type: "Internship",
    match: 78,
    domain: "Cybersecurity",
    skills: ["Python", "Linux", "Networking", "Git"],
    missing: ["Penetration Testing"],
    reason:
      "Strong alignment with your programming background. Adding penetration testing would significantly improve your profile.",
  },
  {
    title: "Security Analyst Intern",
    company: "CyberShield Technologies",
    location: "Remote",
    type: "Internship",
    match: 71,
    domain: "Cybersecurity",
    skills: ["Python", "Linux", "Git"],
    missing: ["Penetration Testing", "OWASP"],
    reason:
      "Your software and technical foundation provides a good starting point for an entry-level security role.",
  },
  {
    title: "Junior Application Security Trainee",
    company: "DigitalSecure",
    location: "Bengaluru / Hybrid",
    type: "Trainee",
    match: 64,
    domain: "Application Security",
    skills: ["C++", "JavaScript", "Git"],
    missing: ["Web Security", "Burp Suite"],
    reason:
      "Your programming and web development skills can transfer well into application security.",
  },
];

export default function OpportunitiesPage() {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [selected, setSelected] = useState(0);

  const opportunity = opportunities[selected];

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
              <NavItem
                href="/student"
                icon={<TrendingUp size={18} />}
                label="Dashboard"
              />

              <NavItem
                href="/resume"
                icon={<BriefcaseBusiness size={18} />}
                label="Resume Analysis"
              />

              <NavItem
                href="/student/skills"
                icon={<Sparkles size={18} />}
                label="Skill Intelligence"
              />

              <NavItem
                href="/student/roadmap"
                icon={<Zap size={18} />}
                label="Learning Roadmap"
              />

              <NavItem
                href="/student/opportunities"
                icon={<Target size={18} />}
                label="Opportunities"
                active
              />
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
              <NavItem
                href="/student"
                icon={<TrendingUp size={18} />}
                label="Dashboard"
              />

              <NavItem
                href="/resume"
                icon={<BriefcaseBusiness size={18} />}
                label="Resume Analysis"
              />

              <NavItem
                href="/student/skills"
                icon={<Sparkles size={18} />}
                label="Skill Intelligence"
              />

              <NavItem
                href="/student/roadmap"
                icon={<Zap size={18} />}
                label="Learning Roadmap"
              />

              <NavItem
                href="/student/opportunities"
                icon={<Target size={18} />}
                label="Opportunities"
                active
              />
            </nav>

            <div className="mt-12 rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Matching Engine
              </p>

              <p className="mt-2 text-sm font-medium">
                Opportunity Intelligence
              </p>

              <p className="mt-1 text-xs leading-5 text-slate-500">
                Profile → Skills → Compatibility → Opportunity
              </p>
            </div>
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
                    Opportunity Matching
                  </p>

                  <p className="hidden text-xs text-slate-500 sm:block">
                    Find opportunities aligned with your skills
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

          <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8 lg:px-10">
            {/* Hero */}
            <section className="mb-8">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600">
                <Sparkles size={14} />
                AI Opportunity Intelligence
              </div>

              <h1 className="max-w-3xl text-3xl font-bold tracking-tight sm:text-4xl">
                Opportunities that match your potential.
              </h1>

              <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-500">
                SkillBridge compares your current skill profile with
                opportunity requirements and highlights where you fit,
                where you have gaps, and how to improve your compatibility.
              </p>
            </section>

            {/* Summary cards */}
            <section className="grid gap-4 sm:grid-cols-3">
              <SummaryCard
                icon={<Target size={19} />}
                label="Best Match"
                value="78%"
                description="Strong potential"
              />

              <SummaryCard
                icon={<BriefcaseBusiness size={19} />}
                label="Opportunities"
                value="3"
                description="Recommended for you"
              />

              <SummaryCard
                icon={<Zap size={19} />}
                label="Critical Skill"
                value="1"
                description="Skill to prioritize"
              />
            </section>

            {/* Main area */}
            <section className="mt-6 grid gap-6 xl:grid-cols-[1fr_1.15fr]">
              {/* Opportunity list */}
              <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
                <div className="mb-5">
                  <p className="text-sm font-semibold">
                    Recommended Opportunities
                  </p>

                  <p className="mt-1 text-xs text-slate-500">
                    Ranked by skill compatibility
                  </p>
                </div>

                <div className="space-y-3">
                  {opportunities.map((item, index) => {
                    const active = index === selected;

                    return (
                      <button
                        key={item.title}
                        onClick={() => setSelected(index)}
                        className={`w-full rounded-xl border p-4 text-left transition ${
                          active
                            ? "border-slate-900 bg-slate-50"
                            : "border-slate-200 hover:bg-slate-50"
                        }`}
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex min-w-0 gap-3">
                            <div
                              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${
                                active
                                  ? "bg-slate-900 text-white"
                                  : "bg-slate-100 text-slate-700"
                              }`}
                            >
                              <BriefcaseBusiness size={18} />
                            </div>

                            <div className="min-w-0">
                              <p className="truncate text-sm font-semibold">
                                {item.title}
                              </p>

                              <p className="mt-1 text-xs text-slate-500">
                                {item.company}
                              </p>
                            </div>
                          </div>

                          <div className="shrink-0 text-right">
                            <p className="text-lg font-bold">
                              {item.match}%
                            </p>

                            <p className="text-[10px] text-slate-400">
                              match
                            </p>
                          </div>
                        </div>

                        <div className="mt-4 flex items-center justify-between">
                          <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-semibold text-slate-600">
                            {item.type}
                          </span>

                          <ChevronRight
                            size={15}
                            className="text-slate-400"
                          />
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Selected opportunity */}
              <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7">
                <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-slate-900 text-white">
                      <Shield size={23} />
                    </div>

                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Recommended Opportunity
                      </p>

                      <h2 className="mt-1 text-xl font-bold">
                        {opportunity.title}
                      </h2>

                      <p className="mt-1 text-sm text-slate-500">
                        {opportunity.company}
                      </p>
                    </div>
                  </div>

                  <div className="rounded-xl border border-slate-200 px-4 py-3">
                    <p className="text-xs text-slate-400">
                      Compatibility
                    </p>

                    <p className="mt-1 text-2xl font-bold">
                      {opportunity.match}%
                    </p>
                  </div>
                </div>

                {/* Metadata */}
                <div className="mt-6 flex flex-wrap gap-2">
                  <MetaTag
                    icon={<MapPin size={13} />}
                    text={opportunity.location}
                  />

                  <MetaTag
                    icon={<Clock3 size={13} />}
                    text={opportunity.type}
                  />

                  <MetaTag
                    icon={<Shield size={13} />}
                    text={opportunity.domain}
                  />
                </div>

                {/* Why match */}
                <div className="mt-7 rounded-xl bg-slate-50 p-5">
                  <div className="flex items-center gap-2">
                    <Sparkles size={16} />
                    <p className="text-sm font-semibold">
                      Why this matches you
                    </p>
                  </div>

                  <p className="mt-3 text-sm leading-6 text-slate-600">
                    {opportunity.reason}
                  </p>
                </div>

                {/* Matching skills */}
                <div className="mt-7">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Skills you bring
                  </p>

                  <div className="mt-3 flex flex-wrap gap-2">
                    {opportunity.skills.map((skill) => (
                      <span
                        key={skill}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium"
                      >
                        <CheckCircle2 size={13} />
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Missing skills */}
                <div className="mt-6">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Skills to improve
                  </p>

                  <div className="mt-3 flex flex-wrap gap-2">
                    {opportunity.missing.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg bg-slate-900 px-3 py-2 text-xs font-medium text-white"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* CTA */}
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <a
                    href="/student/roadmap"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
                  >
                    Improve Match
                    <ArrowRight size={17} />
                  </a>

                  <button
                    onClick={() => setSelected(selected)}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                  >
                    View Opportunity
                    <ChevronRight size={17} />
                  </button>
                </div>
              </div>
            </section>

            {/* Intelligence explanation */}
            <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 sm:p-7">
              <div className="grid gap-7 md:grid-cols-3">
                <IntelligenceCard
                  number="01"
                  title="Understand"
                  description="Your resume is converted into a structured skill profile."
                />

                <IntelligenceCard
                  number="02"
                  title="Compare"
                  description="Your skills are compared against opportunity requirements."
                />

                <IntelligenceCard
                  number="03"
                  title="Improve"
                  description="Skill gaps are converted into actionable learning priorities."
                />
              </div>
            </section>

            {/* Final CTA */}
            <section className="mt-8 overflow-hidden rounded-2xl bg-slate-900 p-7 text-white sm:p-9">
              <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                <div>
                  <div className="mb-3 flex items-center gap-2 text-slate-400">
                    <Zap size={15} />
                    <span className="text-xs font-semibold uppercase tracking-wider">
                      SkillBridge Intelligence
                    </span>
                  </div>

                  <h2 className="text-2xl font-bold tracking-tight">
                    Improve your match. Unlock more opportunities.
                  </h2>

                  <p className="mt-2 max-w-xl text-sm leading-6 text-slate-400">
                    Follow your personalized learning roadmap to close the
                    highest-impact skill gaps.
                  </p>
                </div>

                <a
                  href="/student/roadmap"
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-100"
                >
                  Open Roadmap
                  <ArrowRight size={17} />
                </a>
              </div>
            </section>

            <footer className="py-8 text-center text-xs text-slate-400">
              SkillBridge • SIH 2026 • Opportunity Intelligence
            </footer>
          </div>
        </main>
      </div>
    </div>
  );
}

function NavItem({
  href,
  icon,
  label,
  active = false,
}: {
  href: string;
  icon: React.ReactNode;
  label: string;
  active?: boolean;
}) {
  return (
    <a
      href={href}
      className={`flex items-center gap-3 rounded-xl px-4 py-3 transition ${
        active
          ? "bg-slate-900 font-medium text-white"
          : "text-slate-600 hover:bg-slate-100"
      }`}
    >
      {icon}
      {label}
    </a>
  );
}

function SummaryCard({
  icon,
  label,
  value,
  description,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  description: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5">
      <div className="mb-5 flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100">
        {icon}
      </div>

      <p className="text-xs font-medium text-slate-500">{label}</p>

      <p className="mt-1 text-3xl font-bold tracking-tight">{value}</p>

      <p className="mt-2 text-xs text-slate-400">{description}</p>
    </div>
  );
}

function MetaTag({
  icon,
  text,
}: {
  icon: React.ReactNode;
  text: string;
}) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-600">
      {icon}
      {text}
    </span>
  );
}

function IntelligenceCard({
  number,
  title,
  description,
}: {
  number: string;
  title: string;
  description: string;
}) {
  return (
    <div>
      <div className="mb-4 flex h-9 w-9 items-center justify-center rounded-lg bg-slate-900 text-xs font-bold text-white">
        {number}
      </div>

      <p className="text-sm font-semibold">{title}</p>

      <p className="mt-2 text-xs leading-5 text-slate-500">
        {description}
      </p>
    </div>
  );
}
