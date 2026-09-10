"use client";

import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  CheckCircle2,
  ChevronRight,
  FileText,
  GraduationCap,
  Lightbulb,
  Menu,
  Target,
  TrendingUp,
  X,
} from "lucide-react";

type Recommendation = {
  skill: string;
  priority: string;
  recommendation: string;
};

type SkillGap = {
  skill: string;
  priority: string;
  reason: string;
};

type AnalysisResult = {
  filename_processed: string;

  student_profile: {
    experience_level: string;
    specialization: string;
    extracted_skills: string[];
    industry_domains: string[];
    projects: string[];
  };

  job_profile: {
    experience_level: string;
    industry_domains: string[];
    preferred_skills: string[];
    required_skills: string[];
  };

  analytics: {
    career_readiness_score: number;
    experience_alignment: number;
    job_experience: string;
    match_score: number;
    matched_skills: string[];
    missing_preferred_skills: string[];
    missing_required_skills: string[];
    preferred_skill_coverage: number;
    readiness_level: string;
    recommendations: Recommendation[];
    required_skill_coverage: number;
    skill_gaps: SkillGap[];
    student_experience: string;
  };
};

const demoResult: AnalysisResult = {
  filename_processed: "shiv_shankar_samal_resume.pdf",

  student_profile: {
    experience_level: "Student",
    specialization: "Computer Science & Engineering",
    extracted_skills: [
      "c",
      "c++",
      "python",
      "java",
      "html5",
      "css3",
      "javascript",
      "git",
      "github",
      "matlab",
      "circuit simulation",
      "autocad",
      "embedded c",
      "data structures",
      "algorithms",
    ],
    industry_domains: [
      "Energy Management",
      "Smart Home Automation",
      "Civil Engineering",
      "Mapping & Navigation",
    ],
    projects: [
      "Smart Home Power Monitoring & Control System",
      "Campus Pathway Optimization & Mapping Tool",
    ],
  },

  job_profile: {
    experience_level: "Not specified",
    industry_domains: ["Cybersecurity"],
    preferred_skills: [],
    required_skills: ["penetration testing"],
  },

  analytics: {
    career_readiness_score: 25.5,
    experience_alignment: 70,
    job_experience: "Not specified",
    match_score: 20,
    matched_skills: [],
    missing_preferred_skills: [],
    missing_required_skills: ["penetration testing"],
    preferred_skill_coverage: 100,
    readiness_level: "Significant Skill Gap",
    recommendations: [
      {
        skill: "penetration testing",
        priority: "HIGH",
        recommendation:
          "Prioritize learning penetration testing because it is required for the target role.",
      },
    ],
    required_skill_coverage: 0,
    skill_gaps: [
      {
        skill: "penetration testing",
        priority: "HIGH",
        reason: "Required by the target role",
      },
    ],
    student_experience: "Student",
  },
};

export default function SkillsPage() {
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const [mobileMenu, setMobileMenu] = useState(false);

  useEffect(() => {
    const stored = sessionStorage.getItem("skillbridge_analysis");

    if (stored) {
      try {
        const parsed = JSON.parse(stored) as AnalysisResult;
        setAnalysis(parsed);
        return;
      } catch (error) {
        console.error("Failed to read stored analysis:", error);
      }
    }

    // Demo fallback so the frontend works even when Gemini quota is exhausted.
    setAnalysis(demoResult);
  }, []);

  if (!analysis) {
    return (
      <main className="min-h-screen bg-[#f7f8fa] flex items-center justify-center">
        <div className="text-center">
          <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-slate-900" />
          <p className="text-sm text-slate-500">Loading Skill Intelligence...</p>
        </div>
      </main>
    );
  }

  const {
    student_profile,
    job_profile,
    analytics,
    filename_processed,
  } = analysis;

  const readiness = Math.round(analytics.career_readiness_score);
  const match = Math.round(analytics.match_score);
  const requiredCoverage = Math.round(analytics.required_skill_coverage);
  const preferredCoverage = Math.round(analytics.preferred_skill_coverage);
  const experienceAlignment = Math.round(analytics.experience_alignment);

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
                <p className="text-xl font-bold tracking-tight">SkillBridge</p>
                <p className="text-xs text-slate-500">Skill Intelligence</p>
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
                <TrendingUp size={18} />
                Dashboard
              </a>

              <a
                href="/resume"
                className="flex items-center gap-3 rounded-xl bg-slate-900 px-4 py-3 font-medium text-white"
              >
                <FileText size={18} />
                Resume Analysis
              </a>

              <a
                href="/student/roadmap"
                className="flex items-center gap-3 rounded-xl px-4 py-3 text-slate-600 hover:bg-slate-100"
              >
                <GraduationCap size={18} />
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
              <p className="text-xl font-bold tracking-tight">SkillBridge</p>
              <p className="mt-1 text-xs text-slate-500">
                Academia × Industry
              </p>
            </div>

            <nav className="space-y-2 text-sm">
              <a
                href="/student"
                className="flex items-center gap-3 rounded-xl px-4 py-3 text-slate-600 transition hover:bg-slate-100"
              >
                <TrendingUp size={18} />
                Dashboard
              </a>

              <a
                href="/resume"
                className="flex items-center gap-3 rounded-xl bg-slate-900 px-4 py-3 font-medium text-white"
              >
                <FileText size={18} />
                Resume Analysis
              </a>

              <a
                href="/student/roadmap"
                className="flex items-center gap-3 rounded-xl px-4 py-3 text-slate-600 transition hover:bg-slate-100"
              >
                <GraduationCap size={18} />
                Learning Roadmap
              </a>
            </nav>

            <div className="mt-12 rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                AI Engine
              </p>
              <p className="mt-2 text-sm font-medium">
                Skill Intelligence Engine
              </p>
              <p className="mt-1 text-xs leading-5 text-slate-500">
                Resume → Skills → Matching → Gaps → Roadmap
              </p>
            </div>
          </div>
        </aside>

        {/* Main content */}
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
                  <p className="text-sm font-semibold">Skill Intelligence</p>
                  <p className="hidden text-xs text-slate-500 sm:block">
                    AI-powered career alignment analysis
                  </p>
                </div>
              </div>

              <a
                href="/resume"
                className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-700 transition hover:bg-slate-50"
              >
                <ArrowLeft size={15} />
                <span className="hidden sm:inline">New Analysis</span>
              </a>
            </div>
          </header>

          <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8 lg:px-10">
            {/* Hero */}
            <section className="mb-8">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600">
                <CheckCircle2 size={14} />
                Analysis Complete
              </div>

              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Your Skill Intelligence Report
              </h1>

              <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
                We analyzed your resume against the target opportunity to
                identify your strengths, skill gaps, and career readiness.
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                <FileText size={14} />
                <span>{filename_processed}</span>
                <span>•</span>
                <span>{student_profile.specialization}</span>
              </div>
            </section>

            {/* KPI cards */}
            <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <MetricCard
                icon={<Target size={19} />}
                label="Career Readiness"
                value={`${readiness}%`}
                description={analytics.readiness_level}
              />

              <MetricCard
                icon={<Briefcase size={19} />}
                label="Opportunity Match"
                value={`${match}%`}
                description="Overall skill compatibility"
              />

              <MetricCard
                icon={<CheckCircle2 size={19} />}
                label="Required Coverage"
                value={`${requiredCoverage}%`}
                description={`${analytics.missing_required_skills.length} critical gap(s)`}
              />

              <MetricCard
                icon={<TrendingUp size={19} />}
                label="Experience Alignment"
                value={`${experienceAlignment}%`}
                description="Experience compatibility"
              />
            </section>

            {/* Main analytics */}
            <section className="mt-6 grid gap-6 xl:grid-cols-3">
              {/* Readiness */}
              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <div className="mb-6">
                  <p className="text-sm font-semibold">Career Readiness</p>
                  <p className="mt-1 text-xs text-slate-500">
                    Transparent weighted readiness score
                  </p>
                </div>

                <div className="flex justify-center">
                  <ScoreRing score={readiness} />
                </div>

                <div className="mt-6 rounded-xl bg-slate-50 p-4 text-center">
                  <p className="text-sm font-semibold">
                    {analytics.readiness_level}
                  </p>
                  <p className="mt-1 text-xs leading-5 text-slate-500">
                    Your current profile needs targeted skill development for
                    the selected opportunity.
                  </p>
                </div>
              </div>

              {/* Coverage */}
              <div className="rounded-2xl border border-slate-200 bg-white p-6 xl:col-span-2">
                <div className="mb-7">
                  <p className="text-sm font-semibold">Skill Coverage</p>
                  <p className="mt-1 text-xs text-slate-500">
                    How your profile aligns with opportunity requirements
                  </p>
                </div>

                <div className="space-y-7">
                  <CoverageBar
                    label="Required Skills"
                    value={requiredCoverage}
                    detail={`${job_profile.required_skills.length} required skill(s)`}
                  />

                  <CoverageBar
                    label="Preferred Skills"
                    value={preferredCoverage}
                    detail={`${job_profile.preferred_skills.length} preferred skill(s)`}
                  />

                  <CoverageBar
                    label="Experience Alignment"
                    value={experienceAlignment}
                    detail={analytics.job_experience}
                  />
                </div>

                <div className="mt-8 grid gap-4 border-t border-slate-100 pt-6 sm:grid-cols-3">
                  <MiniStat
                    label="Matched"
                    value={analytics.matched_skills.length}
                  />

                  <MiniStat
                    label="Required Gaps"
                    value={analytics.missing_required_skills.length}
                  />

                  <MiniStat
                    label="Your Skills"
                    value={student_profile.extracted_skills.length}
                  />
                </div>
              </div>
            </section>

            {/* Target opportunity */}
            <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 sm:p-7">
              <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
                <div>
                  <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-600">
                    <Briefcase size={14} />
                    Target Opportunity
                  </div>

                  <h2 className="text-xl font-bold">
                    {job_profile.industry_domains[0] || "Industry Opportunity"}
                  </h2>

                  <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
                    Your profile has been evaluated against the skills required
                    for this industry opportunity.
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200 px-4 py-3">
                  <p className="text-xs text-slate-400">Match Score</p>
                  <p className="mt-1 text-2xl font-bold">{match}%</p>
                </div>
              </div>

              <div className="mt-7">
                <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Required Skills
                </p>

                <div className="flex flex-wrap gap-2">
                  {job_profile.required_skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </section>

            {/* Skill intelligence */}
            <section className="mt-6 grid gap-6 lg:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <div className="mb-6 flex items-start justify-between">
                  <div>
                    <p className="text-sm font-semibold">Skill Intelligence</p>
                    <p className="mt-1 text-xs text-slate-500">
                      Skills extracted from your resume
                    </p>
                  </div>

                  <div className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-semibold">
                    {student_profile.extracted_skills.length} Skills
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {student_profile.extracted_skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-700"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <div className="mb-6">
                  <p className="text-sm font-semibold">Industry Alignment</p>
                  <p className="mt-1 text-xs text-slate-500">
                    Domains detected from your academic and project profile
                  </p>
                </div>

                <div className="space-y-3">
                  {student_profile.industry_domains.map((domain) => (
                    <div
                      key={domain}
                      className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 px-4 py-3"
                    >
                      <span className="text-sm font-medium">{domain}</span>
                      <ChevronRight size={16} className="text-slate-400" />
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Skill gaps */}
            <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 sm:p-7">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                <div>
                  <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-600">
                    <Target size={14} />
                    Skill Gap Intelligence
                  </div>

                  <h2 className="text-xl font-bold">
                    What is holding your profile back?
                  </h2>

                  <p className="mt-2 text-sm text-slate-500">
                    Prioritized gaps based on the target opportunity.
                  </p>
                </div>

                <div className="text-left sm:text-right">
                  <p className="text-3xl font-bold">
                    {analytics.skill_gaps.length}
                  </p>
                  <p className="text-xs text-slate-500">identified gap(s)</p>
                </div>
              </div>

              <div className="mt-7 space-y-3">
                {analytics.skill_gaps.length > 0 ? (
                  analytics.skill_gaps.map((gap) => (
                    <div
                      key={gap.skill}
                      className="flex flex-col gap-4 rounded-xl border border-slate-200 p-4 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div className="flex items-start gap-3">
                        <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100">
                          <Target size={17} />
                        </div>

                        <div>
                          <p className="text-sm font-semibold capitalize">
                            {gap.skill}
                          </p>
                          <p className="mt-1 text-xs text-slate-500">
                            {gap.reason}
                          </p>
                        </div>
                      </div>

                      <span className="w-fit rounded-full bg-slate-900 px-3 py-1.5 text-[11px] font-bold tracking-wide text-white">
                        {gap.priority}
                      </span>
                    </div>
                  ))
                ) : (
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 text-sm text-slate-600">
                    No significant skill gaps detected.
                  </div>
                )}
              </div>
            </section>

            {/* Recommendations */}
            <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 sm:p-7">
              <div className="mb-7">
                <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-600">
                  <Lightbulb size={14} />
                  AI Learning Priorities
                </div>

                <h2 className="text-xl font-bold">
                  Your recommended next steps
                </h2>

                <p className="mt-2 text-sm text-slate-500">
                  Recommendations are generated from the detected skill gaps.
                </p>
              </div>

              <div className="space-y-3">
                {analytics.recommendations.length > 0 ? (
                  analytics.recommendations.map((item, index) => (
                    <div
                      key={`${item.skill}-${index}`}
                      className="flex gap-4 rounded-xl border border-slate-200 p-4"
                    >
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-900 text-sm font-bold text-white">
                        {index + 1}
                      </div>

                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <p className="text-sm font-semibold capitalize">
                            Learn {item.skill}
                          </p>

                          <span className="rounded-full bg-slate-100 px-2 py-1 text-[10px] font-bold tracking-wide text-slate-600">
                            {item.priority}
                          </span>
                        </div>

                        <p className="mt-1 text-xs leading-5 text-slate-500">
                          {item.recommendation}
                        </p>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 text-sm text-slate-600">
                    Your current profile has no immediate learning
                    recommendations.
                  </div>
                )}
              </div>
            </section>

            {/* Projects */}
            <section className="mt-6 grid gap-6 lg:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <div className="mb-6">
                  <p className="text-sm font-semibold">Projects Detected</p>
                  <p className="mt-1 text-xs text-slate-500">
                    Projects identified from your resume
                  </p>
                </div>

                <div className="space-y-3">
                  {student_profile.projects.map((project) => (
                    <div
                      key={project}
                      className="flex gap-3 rounded-xl bg-slate-50 p-4"
                    >
                      <div className="mt-0.5">
                        <CheckCircle2 size={17} />
                      </div>

                      <p className="text-sm font-medium leading-6">
                        {project}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <div className="mb-6">
                  <p className="text-sm font-semibold">Student Profile</p>
                  <p className="mt-1 text-xs text-slate-500">
                    Extracted profile intelligence
                  </p>
                </div>

                <div className="space-y-4">
                  <ProfileRow
                    label="Experience Level"
                    value={student_profile.experience_level}
                  />

                  <ProfileRow
                    label="Specialization"
                    value={student_profile.specialization}
                  />

                  <ProfileRow
                    label="Industry Domains"
                    value={`${student_profile.industry_domains.length} detected`}
                  />

                  <ProfileRow
                    label="Projects"
                    value={`${student_profile.projects.length} detected`}
                  />
                </div>
              </div>
            </section>

            {/* CTA */}
            <section className="mt-8 overflow-hidden rounded-2xl bg-slate-900 p-7 text-white sm:p-9">
              <div className="flex flex-col gap-7 md:flex-row md:items-center md:justify-between">
                <div>
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Next Stage
                  </p>

                  <h2 className="text-2xl font-bold tracking-tight">
                    Turn your skill gaps into a roadmap.
                  </h2>

                  <p className="mt-2 max-w-xl text-sm leading-6 text-slate-400">
                    Build a focused learning path based on the skills required
                    by your target opportunity.
                  </p>
                </div>

                <a
                  href="/student/roadmap"
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-100"
                >
                  View Learning Roadmap
                  <ArrowRight size={17} />
                </a>
              </div>
            </section>

            <footer className="py-8 text-center text-xs text-slate-400">
              SkillBridge • SIH 2026 • Skill Intelligence Engine
            </footer>
          </div>
        </main>
      </div>
    </div>
  );
}

function MetricCard({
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
      <div className="mb-5 flex items-center justify-between">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100">
          {icon}
        </div>

        <span className="text-xs text-slate-400">AI Analysis</span>
      </div>

      <p className="text-xs font-medium text-slate-500">{label}</p>

      <p className="mt-1 text-3xl font-bold tracking-tight">{value}</p>

      <p className="mt-2 text-xs text-slate-400">{description}</p>
    </div>
  );
}

function ScoreRing({ score }: { score: number }) {
  const radius = 67;
  const circumference = 2 * Math.PI * radius;
  const progress = circumference - (score / 100) * circumference;

  return (
    <div className="relative h-44 w-44">
      <svg
        className="h-full w-full -rotate-90"
        viewBox="0 0 160 160"
      >
        <circle
          cx="80"
          cy="80"
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth="11"
          className="text-slate-100"
        />

        <circle
          cx="80"
          cy="80"
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth="11"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={progress}
          className="text-slate-900 transition-all duration-700"
        />
      </svg>

      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-4xl font-bold tracking-tight">{score}%</span>
        <span className="mt-1 text-xs text-slate-400">Readiness</span>
      </div>
    </div>
  );
}

function CoverageBar({
  label,
  value,
  detail,
}: {
  label: string;
  value: number;
  detail: string;
}) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold">{label}</p>
          <p className="mt-0.5 text-xs text-slate-400">{detail}</p>
        </div>

        <span className="text-sm font-bold">{value}%</span>
      </div>

      <div className="h-2 overflow-hidden rounded-full bg-slate-100">
        <div
          className="h-full rounded-full bg-slate-900 transition-all duration-700"
          style={{ width: `${Math.min(Math.max(value, 0), 100)}%` }}
        />
      </div>
    </div>
  );
}

function MiniStat({
  label,
  value,
}: {
  label: string;
  value: number;
}) {
  return (
    <div>
      <p className="text-2xl font-bold">{value}</p>
      <p className="mt-1 text-xs text-slate-400">{label}</p>
    </div>
  );
}

function ProfileRow({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-3 last:border-0 last:pb-0">
      <span className="text-xs text-slate-400">{label}</span>
      <span className="text-right text-sm font-medium">{value}</span>
    </div>
  );
}
