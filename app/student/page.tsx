"use client";


import {
  ArrowUpRight,
  Check,
  ChevronRight,
  Cloud,
  Code2,
  Database,
  FileText,
  LayoutDashboard,
  Menu,
  Search,
  Settings,
  Sparkles,
  Target,
  TrendingUp,
  X,
  Zap,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import StudentGuard from "./studentGuard";

type SkillGap = {
  skill: string;
  priority: string;
  reason: string;
};

type Recommendation = {
  skill: string;
  priority: string;
  recommendation: string;
};

type AnalysisResult = {
  filename_processed?: string;

  student_profile?: {
    experience_level?: string;
    specialization?: string;
    extracted_skills?: string[];
    industry_domains?: string[];
    projects?: string[];
  };

  job_profile?: {
    experience_level?: string;
    industry_domains?: string[];
    required_skills?: string[];
    preferred_skills?: string[];
  };

  analytics?: {
    career_readiness_score?: number;
    experience_alignment?: number;
    match_score?: number;
    matched_skills?: string[];
    missing_preferred_skills?: string[];
    missing_required_skills?: string[];
    preferred_skill_coverage?: number;
    required_skill_coverage?: number;
    readiness_level?: string;
    recommendations?: Recommendation[];
    skill_gaps?: SkillGap[];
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
    required_skills: ["penetration testing"],
    preferred_skills: [],
  },

  analytics: {
    career_readiness_score: 25.5,
    experience_alignment: 70,
    match_score: 20,
    matched_skills: [],
    missing_preferred_skills: [],
    missing_required_skills: ["penetration testing"],
    preferred_skill_coverage: 100,
    required_skill_coverage: 0,
    readiness_level: "Significant Skill Gap",

    recommendations: [
      {
        skill: "penetration testing",
        priority: "HIGH",
        recommendation:
          "Prioritize learning penetration testing because it is required for the target role.",
      },
    ],

    skill_gaps: [
      {
        skill: "penetration testing",
        priority: "HIGH",
        reason: "Required by the target role",
      },
    ],
  },
};

export default function StudentDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const [demoMode, setDemoMode] = useState(false);

  useEffect(() => {
    try {
      const stored = sessionStorage.getItem("skillbridge_analysis");

      if (stored) {
        const parsed = JSON.parse(stored);
        setAnalysis(parsed);
        setDemoMode(false);
      } else {
        setAnalysis(demoResult);
        setDemoMode(true);
      }
    } catch {
      setAnalysis(demoResult);
      setDemoMode(true);
    }
  }, []);

  const data = analysis ?? demoResult;

  const analytics = data.analytics ?? {};
  const student = data.student_profile ?? {};
  const job = data.job_profile ?? {};

  const readiness = Math.round(analytics.career_readiness_score ?? 0);
  const matchScore = Math.round(analytics.match_score ?? 0);
  const requiredCoverage = Math.round(
    analytics.required_skill_coverage ?? 0
  );
  const preferredCoverage = Math.round(
    analytics.preferred_skill_coverage ?? 0
  );
  const experienceAlignment = Math.round(
    analytics.experience_alignment ?? 0
  );

  const extractedSkills = student.extracted_skills ?? [];
  const matchedSkills = analytics.matched_skills ?? [];
  const missingRequired = analytics.missing_required_skills ?? [];
  const missingPreferred = analytics.missing_preferred_skills ?? [];
  const gaps = analytics.skill_gaps ?? [];

  const targetOpportunity =
    job.industry_domains?.[0] || "Industry Opportunity";

  const primaryGap =
    missingRequired[0] ||
    gaps[0]?.skill ||
    missingPreferred[0] ||
    "No critical skill gap detected";

  const primaryGapReason =
    gaps[0]?.reason ||
    "Required by the target opportunity";

  const readinessLabel =
    analytics.readiness_level ||
    (readiness >= 85
      ? "Highly Ready"
      : readiness >= 70
      ? "Job Ready"
      : readiness >= 50
      ? "Needs Improvement"
      : "Significant Skill Gap");

  const skillGroups = useMemo(() => {
    const normalized = extractedSkills.map((skill) => {
      const lower = skill.toLowerCase();

      let category = "Tools";

      if (
        [
          "python",
          "c",
          "c++",
          "java",
          "javascript",
          "embedded c",
          "html5",
          "css3",
        ].some((item) => lower.includes(item))
      ) {
        category = "Programming";
      } else if (
        [
          "machine learning",
          "scikit",
          "matlab",
          "data science",
          "nlp",
        ].some((item) => lower.includes(item))
      ) {
        category = "Data & AI";
      } else if (
        ["sql", "postgres", "mysql", "database"].some((item) =>
          lower.includes(item)
        )
      ) {
        category = "Database";
      } else if (
        ["docker", "aws", "azure", "cloud", "kubernetes", "gcp"].some(
          (item) => lower.includes(item)
        )
      ) {
        category = "Cloud & DevOps";
      }

      return {
        name: skill,
        category,
        matched: matchedSkills.some(
          (matched) => matched.toLowerCase() === lower
        ),
      };
    });

    const groups = [
      {
        title: "Programming",
        icon: Code2,
        skills: normalized.filter(
          (skill) => skill.category === "Programming"
        ),
      },
      {
        title: "Data & AI",
        icon: Sparkles,
        skills: normalized.filter(
          (skill) => skill.category === "Data & AI"
        ),
      },
      {
        title: "Database",
        icon: Database,
        skills: normalized.filter(
          (skill) => skill.category === "Database"
        ),
      },
      {
        title: "Cloud & DevOps",
        icon: Cloud,
        skills: normalized.filter(
          (skill) => skill.category === "Cloud & DevOps"
        ),
      },
      {
        title: "Tools",
        icon: Zap,
        skills: normalized.filter((skill) => skill.category === "Tools"),
      },
    ];

    return groups.filter((group) => group.skills.length > 0);
  }, [extractedSkills, matchedSkills]);

  return (
    <main className="min-h-screen bg-[#f7f8fa] text-slate-900">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <button
          className="fixed inset-0 z-40 bg-slate-950/30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
          aria-label="Close menu"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-slate-200 bg-white transition-transform duration-300 lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-20 items-center justify-between border-b border-slate-100 px-6">
          <a href="/student" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 text-white">
              <Sparkles size={19} />
            </div>

            <div>
              <p className="text-lg font-bold tracking-tight">
                SkillBridge
              </p>

              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                Student Portal
              </p>
            </div>
          </a>

          <button
            onClick={() => setSidebarOpen(false)}
            className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 lg:hidden"
            aria-label="Close sidebar"
          >
            <X size={18} />
          </button>
        </div>

        <nav className="flex-1 px-4 py-6">
          <p className="px-3 pb-3 text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400">
            Workspace
          </p>

          <div className="space-y-1">
            <NavItem
              href="/student"
              icon={LayoutDashboard}
              label="Dashboard"
              active
              onClick={() => setSidebarOpen(false)}
            />

            <NavItem
              href="/resume"
              icon={FileText}
              label="Resume Analysis"
              onClick={() => setSidebarOpen(false)}
            />

            <NavItem
              href="/student/opportunities"
              icon={Target}
              label="Opportunities"
              onClick={() => setSidebarOpen(false)}
            />

            <NavItem
              href="/student/roadmap"
              icon={TrendingUp}
              label="Learning Roadmap"
              onClick={() => setSidebarOpen(false)}
            />
          </div>

          <p className="px-3 pb-3 pt-8 text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400">
            Account
          </p>

          <a
            href="/student/settings"
            className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
          >
            <Settings size={18} />
            Settings
          </a>
        </nav>

        <div className="border-t border-slate-100 p-4">
          <div className="rounded-2xl bg-slate-50 p-4">
            <div className="mb-3 flex items-center gap-2">
              <Zap size={15} className="text-slate-700" />
              <span className="text-xs font-bold">
                Profile strength
              </span>
            </div>

            <div className="mb-2 h-1.5 overflow-hidden rounded-full bg-slate-200">
              <div
                className="h-full rounded-full bg-slate-900"
                style={{
                  width: `${Math.min(
                    100,
                    Math.max(0, Math.round(readiness * 0.9 + 15))
                  )}%`,
                }}
              />
            </div>

            <p className="text-xs text-slate-500">
              Your profile intelligence is{" "}
              <span className="font-semibold text-slate-800">
                {Math.min(
                  100,
                  Math.max(0, Math.round(readiness * 0.9 + 15))
                )}
                %
              </span>{" "}
              complete.
            </p>
          </div>
        </div>
      </aside>

      {/* Main */}
      <section className="lg:pl-64">
        {/* Topbar */}
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-slate-200 bg-white/90 px-5 backdrop-blur md:px-8">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
              aria-label="Open menu"
            >
              <Menu size={21} />
            </button>

            <div className="relative hidden sm:block">
              <Search
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                placeholder="Search opportunities..."
                className="w-64 rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-9 pr-4 text-sm outline-none transition focus:border-slate-400 focus:bg-white"
              />
            </div>
          </div>

          <div className="flex items-center gap-3">
            {demoMode && (
              <div className="hidden items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-700 sm:flex">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                Demo Analysis
              </div>
            )}

            <div className="hidden text-right sm:block">
              <p className="text-sm font-semibold">Student Profile</p>
              <p className="text-xs text-slate-400">
                {student.specialization || "Computer Science"}
              </p>
            </div>

            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-900 text-sm font-bold text-white">
              SB
            </div>
          </div>
        </header>

        <div className="mx-auto max-w-7xl px-5 py-8 md:px-8 md:py-10">
          {/* Header */}
          <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                Skill Intelligence Active
              </div>

              <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
                Career Intelligence Dashboard
              </h1>

              <p className="mt-2 max-w-2xl text-sm text-slate-500 md:text-base">
                Your skills, industry alignment, skill gaps and next
                career actions — in one place.
              </p>
            </div>

            <a
              href="/resume"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-slate-800"
            >
              <FileText size={17} />
              Analyze New Resume
            </a>
          </div>

          {/* KPI cards */}
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard
              title="Career Readiness"
              value={`${readiness}%`}
              subtitle={readinessLabel}
              icon={TrendingUp}
              highlight
            />

            <StatCard
              title="Opportunity Match"
              value={`${matchScore}%`}
              subtitle={targetOpportunity}
              icon={Target}
            />

            <StatCard
              title="Skills Detected"
              value={`${extractedSkills.length}`}
              subtitle={`Across ${skillGroups.length} categories`}
              icon={Sparkles}
            />

            <StatCard
              title="Critical Skill Gaps"
              value={`${missingRequired.length}`}
              subtitle={
                missingRequired.length > 0
                  ? "Required skills missing"
                  : "No critical gaps"
              }
              icon={Zap}
            />
          </div>

          {/* Main analytics */}
          <div className="mt-6 grid gap-6 xl:grid-cols-[1.35fr_1fr]">
            {/* Readiness */}
            <section className="rounded-3xl border border-slate-200 bg-white p-6 md:p-8">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-semibold text-slate-500">
                    Your Career Readiness
                  </p>

                  <h2 className="mt-1 text-xl font-bold">
                    Industry alignment
                  </h2>
                </div>

                <a
                  href="/student/skills"
                  className="rounded-lg p-2 text-slate-400 hover:bg-slate-50 hover:text-slate-700"
                  aria-label="View skill intelligence"
                >
                  <ArrowUpRight size={18} />
                </a>
              </div>

              <div className="mt-8 flex flex-col gap-8 md:flex-row md:items-center">
                {/* Circle */}
                <div className="relative mx-auto flex h-48 w-48 shrink-0 items-center justify-center rounded-full bg-slate-100">
                  <div
                    className="absolute inset-0 rounded-full"
                    style={{
                      background: `conic-gradient(#0f172a ${
                        readiness * 3.6
                      }deg, #e2e8f0 0deg)`,
                    }}
                  />

                  <div className="absolute inset-3 rounded-full bg-white" />

                  <div className="relative text-center">
                    <p className="text-5xl font-bold tracking-tight">
                      {readiness}
                    </p>

                    <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Readiness
                    </p>
                  </div>

                  <div className="absolute right-0 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                    <Check size={17} />
                  </div>
                </div>

                <div className="flex-1 space-y-5">
                  <ReadinessBar
                    label="Required skills"
                    value={`${requiredCoverage}%`}
                    width={`${requiredCoverage}%`}
                  />

                  <ReadinessBar
                    label="Preferred skills"
                    value={`${preferredCoverage}%`}
                    width={`${preferredCoverage}%`}
                  />

                  <ReadinessBar
                    label="Experience alignment"
                    value={`${experienceAlignment}%`}
                    width={`${experienceAlignment}%`}
                  />

                  <div className="rounded-2xl bg-slate-50 p-4">
                    <p className="text-sm font-semibold">
                      {missingRequired.length > 0
                        ? `Your biggest gap is ${primaryGap}.`
                        : "Your profile is strongly aligned."}
                    </p>

                    <p className="mt-1 text-xs leading-5 text-slate-500">
                      {missingRequired.length > 0
                        ? `${primaryGapReason}. Follow the personalized roadmap to improve your opportunity compatibility.`
                        : "Keep strengthening your skills to increase your industry readiness."}
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Opportunity */}
            <section className="rounded-3xl border border-slate-200 bg-slate-900 p-6 text-white md:p-8">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-400">
                    Opportunity Compatibility
                  </p>

                  <h2 className="mt-1 text-xl font-bold">
                    {targetOpportunity}
                  </h2>
                </div>

                <div className="rounded-xl bg-white/10 p-2">
                  <Target size={19} />
                </div>
              </div>

              <div className="mt-10 flex items-center gap-5">
                <div className="text-6xl font-bold tracking-tight">
                  {matchScore}%
                </div>

                <div>
                  <div className="mb-1 flex items-center gap-1.5 text-sm font-semibold text-amber-400">
                    <TrendingUp size={15} />

                    {matchScore >= 70
                      ? "Strong match"
                      : matchScore >= 50
                      ? "Moderate match"
                      : "Skill gap detected"}
                  </div>

                  <p className="text-xs leading-5 text-slate-400">
                    Based on your extracted skills and target opportunity
                    requirements.
                  </p>
                </div>
              </div>

              <div className="mt-10 space-y-5">
                <MatchRow
                  label="Matched skills"
                  value={`${matchedSkills.length} / ${
                    (job.required_skills?.length ?? 0) +
                    (job.preferred_skills?.length ?? 0)
                  }`}
                  percentage={
                    (job.required_skills?.length ?? 0) +
                      (job.preferred_skills?.length ?? 0) >
                    0
                      ? (matchedSkills.length /
                          ((job.required_skills?.length ?? 0) +
                            (job.preferred_skills?.length ?? 0))) *
                        100
                      : 0
                  }
                />

                <MatchRow
                  label="Required coverage"
                  value={`${requiredCoverage}%`}
                  percentage={requiredCoverage}
                />

                <MatchRow
                  label="Preferred coverage"
                  value={`${preferredCoverage}%`}
                  percentage={preferredCoverage}
                />
              </div>

              <a
                href="/student/opportunities"
                className="mt-8 flex w-full items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-bold text-slate-900 transition hover:bg-slate-100"
              >
                View opportunity details
                <ChevronRight size={16} />
              </a>
            </section>
          </div>

          {/* Skill DNA */}
          <section className="mt-6 rounded-3xl border border-slate-200 bg-white p-6 md:p-8">
            <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
              <div>
                <p className="text-sm font-semibold text-slate-500">
                  Your Skill DNA
                </p>

                <h2 className="mt-1 text-xl font-bold">
                  What you bring to the table
                </h2>
              </div>

              <p className="text-xs text-slate-400">
                {matchedSkills.length} matched ·{" "}
                {extractedSkills.length - matchedSkills.length} development
                areas
              </p>
            </div>

            <div className="mt-7 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
              {skillGroups.slice(0, 4).map((group) => {
                const Icon = group.icon;

                return (
                  <div
                    key={group.title}
                    className="rounded-2xl border border-slate-100 bg-slate-50 p-5"
                  >
                    <div className="mb-4 flex items-center gap-2.5">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-slate-700 shadow-sm">
                        <Icon size={16} />
                      </div>

                      <h3 className="text-sm font-bold">
                        {group.title}
                      </h3>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {group.skills.slice(0, 8).map((skill) => (
                        <span
                          key={skill.name}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700"
                        >
                          <Check
                            size={12}
                            className={
                              skill.matched
                                ? "text-emerald-500"
                                : "text-slate-300"
                            }
                          />

                          {skill.name}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            <a
              href="/student/skills"
              className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-slate-900"
            >
              View complete skill intelligence
              <ArrowUpRight size={16} />
            </a>
          </section>

          {/* Skill gaps + roadmap */}
          <section className="mt-6 grid gap-6 xl:grid-cols-[1fr_1.15fr]">
            {/* Gaps */}
            <div className="rounded-3xl border border-slate-200 bg-white p-6 md:p-8">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-semibold text-slate-500">
                    Skill Gap Intelligence
                  </p>

                  <h2 className="mt-1 text-xl font-bold">
                    Focus areas
                  </h2>
                </div>

                <div className="rounded-xl bg-red-50 p-2 text-red-600">
                  <Zap size={17} />
                </div>
              </div>

              <div className="mt-6 space-y-3">
                {gaps.length > 0 ? (
                  gaps.slice(0, 4).map((gap) => (
                    <div
                      key={gap.skill}
                      className="flex items-center justify-between rounded-2xl border border-slate-100 p-4"
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-bold">
                            {gap.skill}
                          </span>

                          <span
                            className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                              gap.priority.toUpperCase() === "HIGH"
                                ? "bg-red-50 text-red-600"
                                : "bg-amber-50 text-amber-600"
                            }`}
                          >
                            {gap.priority}
                          </span>
                        </div>

                        <p className="mt-1 text-xs text-slate-400">
                          {gap.reason}
                        </p>
                      </div>

                      <ChevronRight
                        size={17}
                        className="text-slate-300"
                      />
                    </div>
                  ))
                ) : (
                  <div className="rounded-2xl bg-emerald-50 p-5">
                    <p className="text-sm font-bold text-emerald-700">
                      No critical skill gaps detected.
                    </p>

                    <p className="mt-1 text-xs text-emerald-600">
                      Continue developing your existing skill portfolio.
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Roadmap */}
            <div className="rounded-3xl border border-slate-200 bg-white p-6 md:p-8">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-semibold text-slate-500">
                    Recommended next step
                  </p>

                  <h2 className="mt-1 text-xl font-bold">
                    Close your biggest skill gap
                  </h2>
                </div>

                <div className="rounded-xl bg-slate-100 p-2 text-slate-700">
                  <TrendingUp size={18} />
                </div>
              </div>

              <p className="mt-4 max-w-xl text-sm leading-6 text-slate-500">
                Your Skill Intelligence Engine identified{" "}
                <span className="font-semibold text-slate-800">
                  {primaryGap}
                </span>{" "}
                as the highest-priority improvement area for your target
                opportunity.
              </p>

              <div className="mt-6 rounded-2xl border border-slate-100 bg-slate-50 p-5">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-900 text-white">
                    <Target size={18} />
                  </div>

                  <div>
                    <p className="text-sm font-bold capitalize">
                      {primaryGap}
                    </p>

                    <p className="mt-1 text-xs leading-5 text-slate-500">
                      {analytics.recommendations?.[0]
                        ?.recommendation ||
                        "Build this skill to improve your opportunity compatibility."}
                    </p>
                  </div>
                </div>
              </div>

              <a
                href="/student/roadmap"
                className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-slate-900"
              >
                Open personalized learning roadmap
                <ArrowUpRight size={16} />
              </a>
            </div>
          </section>

          {/* Product story */}
          <section className="mt-6 overflow-hidden rounded-3xl bg-slate-900 p-6 text-white md:p-8">
            <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:items-center">
              <div>
                <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold text-slate-300">
                  <Sparkles size={13} />
                  Skill Intelligence Engine
                </div>

                <h2 className="max-w-2xl text-2xl font-bold tracking-tight md:text-3xl">
                  From resume to career action — not just a score.
                </h2>

                <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-400">
                  SkillBridge extracts skills, compares them with industry
                  requirements, identifies critical gaps and converts those
                  gaps into an actionable learning roadmap.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <PipelineStep number="01" label="Understand" />
                <PipelineStep number="02" label="Compare" />
                <PipelineStep number="03" label="Identify Gaps" />
                <PipelineStep number="04" label="Improve" />
              </div>
            </div>
          </section>

          {/* Footer */}
          <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-slate-200 pt-6 text-xs text-slate-400 md:flex-row">
            <p>SkillBridge · Academia × Industry × Opportunity</p>

            <p>Powered by Skill Intelligence</p>
          </div>
        </div>
      </section>
    </main>
  );
}

function NavItem({
  href,
  icon: Icon,
  label,
  active = false,
  onClick,
}: {
  href: string;
  icon: typeof LayoutDashboard;
  label: string;
  active?: boolean;
  onClick?: () => void;
}) {
  return (
    <a
      href={href}
      onClick={onClick}
      className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition ${
        active
          ? "bg-slate-900 font-semibold text-white"
          : "text-slate-600 hover:bg-slate-50"
      }`}
    >
      <Icon size={18} />
      {label}
    </a>
  );
}

function StatCard({
  title,
  value,
  subtitle,
  icon: Icon,
  highlight = false,
}: {
  title: string;
  value: string;
  subtitle: string;
  icon: typeof TrendingUp;
  highlight?: boolean;
}) {
  return (
    <div
      className={`rounded-2xl border p-5 ${
        highlight
          ? "border-slate-900 bg-slate-900 text-white"
          : "border-slate-200 bg-white"
      }`}
    >
      <div className="flex items-center justify-between">
        <p
          className={`text-xs font-semibold ${
            highlight ? "text-slate-400" : "text-slate-500"
          }`}
        >
          {title}
        </p>

        <Icon
          size={17}
          className={
            highlight ? "text-slate-400" : "text-slate-400"
          }
        />
      </div>

      <p className="mt-5 text-3xl font-bold tracking-tight">
        {value}
      </p>

      <p
        className={`mt-1 text-xs ${
          highlight ? "text-slate-400" : "text-slate-400"
        }`}
      >
        {subtitle}
      </p>
    </div>
  );
}

function ReadinessBar({
  label,
  value,
  width,
}: {
  label: string;
  value: string;
  width: string;
}) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between">
        <span className="text-xs font-semibold text-slate-600">
          {label}
        </span>

        <span className="text-xs font-bold text-slate-900">
          {value}
        </span>
      </div>

      <div className="h-2 overflow-hidden rounded-full bg-slate-100">
        <div
          className="h-full rounded-full bg-slate-900 transition-all duration-700"
          style={{ width }}
        />
      </div>
    </div>
  );
}

function MatchRow({
  label,
  value,
  percentage,
}: {
  label: string;
  value: string;
  percentage: number;
}) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between">
        <span className="text-xs font-medium text-slate-400">
          {label}
        </span>

        <span className="text-xs font-bold">{value}</span>
      </div>

      <div className="h-1.5 rounded-full bg-white/10">
        <div
          className="h-full rounded-full bg-white transition-all duration-700"
          style={{
            width: `${Math.min(100, Math.max(0, percentage))}%`,
          }}
        />
      </div>
    </div>
  );
}

function PipelineStep({
  number,
  label,
}: {
  number: string;
  label: string;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
      <p className="text-xs font-bold text-slate-500">{number}</p>

      <p className="mt-3 text-sm font-bold">{label}</p>
    </div>
  );
}