"use client";

import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  FileText,
  Sparkles,
  Upload,
  X,
} from "lucide-react";
import { useState } from "react";
import { analyzeResume } from "../../lib/api";

export default function ResumeAnalysisPage() {
  const [fileName, setFileName] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [jobDescription, setJobDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleFileChange = (file: File | undefined) => {
    if (!file) return;

    if (file.type !== "application/pdf") {
      alert("Please upload a PDF resume.");
      return;
    }

    setSelectedFile(file);
    setFileName(file.name);
    setError("");
  };

  const handleAnalyze = async () => {
    if (!selectedFile || !jobDescription.trim()) {
      return;
    }

    try {
      setLoading(true);
      setError("");

      const result = await analyzeResume(
        selectedFile,
        jobDescription
      );

      console.log("ML ANALYSIS RESULT:", result);

      // Save the real ML result temporarily
sessionStorage.setItem(
  "skillbridge_analysis",
  JSON.stringify(result)
);
window.location.href = "/student/skills";

// Move to the Skill Intelligence page
window.location.href = "/student/skills";
    } 
    catch (err) {
      console.error(err);

      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong during analysis."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#f7f8fa] text-slate-900">
      {/* Top Navigation */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-5 md:px-8">
          <a href="/" className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900 text-white">
              <Sparkles size={17} />
            </div>

            <div>
              <p className="font-bold tracking-tight">
                SkillBridge
              </p>

              <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-slate-400">
                Skill Intelligence
              </p>
            </div>
          </a>

          <a
            href="/student"
            className="flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-slate-900"
          >
            <ArrowLeft size={16} />
            Dashboard
          </a>
        </div>
      </header>

      {/* Main Content */}
      <div className="mx-auto max-w-5xl px-5 py-10 md:px-8 md:py-14">
        {/* Page Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600">
            <Sparkles size={13} />
            AI-powered skill analysis
          </div>

          <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
            Turn your resume into
            <span className="block text-slate-500">
              actionable career intelligence.
            </span>
          </h1>

          <p className="mt-4 text-sm leading-6 text-slate-500 md:text-base">
            Upload your resume and add a target job description.
            SkillBridge will identify your skills, compare them with
            industry requirements, and show you where to improve.
          </p>
        </div>

        {/* Steps */}
        <div className="mx-auto mt-10 flex max-w-xl items-center justify-center">
          <Step
            number="01"
            label="Resume"
            active
          />

          <div className="h-px w-16 bg-slate-200 sm:w-24" />

          <Step
            number="02"
            label="Opportunity"
          />

          <div className="h-px w-16 bg-slate-200 sm:w-24" />

          <Step
            number="03"
            label="Insights"
          />
        </div>

        {/* Main Card */}
        <div className="mt-10 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
          {/* Resume Upload */}
          <div>
            <div className="mb-4">
              <p className="text-sm font-bold">
                1. Upload your resume
              </p>

              <p className="mt-1 text-xs text-slate-400">
                PDF format · Recommended maximum size 10 MB
              </p>
            </div>

            {!fileName ? (
              <label
                htmlFor="resume-upload"
                className="group flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50 px-6 py-12 text-center transition hover:border-slate-400 hover:bg-slate-100"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-slate-700 shadow-sm transition group-hover:scale-105">
                  <Upload size={22} />
                </div>

                <p className="mt-4 text-sm font-bold">
                  Drop your resume here
                </p>

                <p className="mt-1 text-xs text-slate-400">
                  or click to browse your computer
                </p>

                <input
                  id="resume-upload"
                  type="file"
                  accept=".pdf,application/pdf"
                  className="hidden"
                  onChange={(event) =>
                    handleFileChange(
                      event.target.files?.[0]
                    )
                  }
                />
              </label>
            ) : (
              <div className="flex items-center justify-between rounded-2xl border border-emerald-200 bg-emerald-50 p-4">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-emerald-600">
                    <FileText size={20} />
                  </div>

                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-slate-800">
                      {fileName}
                    </p>

                    <div className="mt-1 flex items-center gap-1 text-xs text-emerald-600">
                      <CheckCircle2 size={12} />
                      Resume ready for analysis
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => {
                    setFileName("");
                    setSelectedFile(null);
                  }}
                  className="rounded-lg p-2 text-slate-400 transition hover:bg-white hover:text-slate-700"
                  aria-label="Remove resume"
                >
                  <X size={17} />
                </button>
              </div>
            )}
          </div>

          {/* Divider */}
          <div className="my-8 h-px bg-slate-100" />

          {/* Job Description */}
          <div>
            <div className="mb-4">
              <p className="text-sm font-bold">
                2. Add your target opportunity
              </p>

              <p className="mt-1 text-xs text-slate-400">
                Paste the job description you want to compare your
                skills against.
              </p>
            </div>

            <textarea
              value={jobDescription}
              onChange={(event) =>
                setJobDescription(event.target.value)
              }
              placeholder={`Example:

We are looking for a Junior AI Engineer with experience in Python, Machine Learning, SQL, Docker and AWS.

Required skills:
• Python
• Machine Learning
• SQL
• Scikit-Learn
• Docker

Preferred:
• AWS
• Tableau`}
              className="min-h-[230px] w-full resize-none rounded-2xl border border-slate-200 bg-slate-50 p-5 text-sm leading-6 text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-slate-400 focus:bg-white"
            />

            <div className="mt-2 flex justify-end">
              <span className="text-xs text-slate-400">
                {jobDescription.length} characters
              </span>
            </div>
          </div>

          {/* Error */}
          {error && (
            <div className="mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
              <p className="font-semibold">
                Analysis failed
              </p>

              <p className="mt-1 break-words text-xs">
                {error}
              </p>
            </div>
          )}

          {/* Analyze Section */}
          <div className="mt-7 flex flex-col gap-4 rounded-2xl bg-slate-50 p-5 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm font-bold">
                Ready to discover your skill gap?
              </p>

              <p className="mt-1 text-xs text-slate-400">
                Your resume and job description will be analyzed
                together.
              </p>
            </div>

            <button
              onClick={handleAnalyze}
              disabled={
                loading ||
                !selectedFile ||
                !jobDescription.trim()
              }
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-6 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-300"
            >
              {loading
                ? "Analyzing..."
                : "Analyze My Skills"}

              {!loading && <ArrowRight size={17} />}
            </button>
          </div>
        </div>

        {/* Trust Section */}
        <div className="mx-auto mt-7 flex max-w-3xl flex-col items-center justify-center gap-3 text-center text-xs text-slate-400 sm:flex-row">
          <div className="flex items-center gap-1.5">
            <CheckCircle2 size={14} />
            Structured skill extraction
          </div>

          <span className="hidden sm:block">
            •
          </span>

          <div className="flex items-center gap-1.5">
            <CheckCircle2 size={14} />
            Semantic skill matching
          </div>

          <span className="hidden sm:block">
            •
          </span>

          <div className="flex items-center gap-1.5">
            <CheckCircle2 size={14} />
            Actionable skill gaps
          </div>
        </div>
      </div>
    </main>
  );
}

function Step({
  number,
  label,
  active = false,
}: {
  number: string;
  label: string;
  active?: boolean;
}) {
  return (
    <div className="flex items-center gap-2">
      <div
        className={`flex h-8 w-8 items-center justify-center rounded-full text-[10px] font-bold ${
          active
            ? "bg-slate-900 text-white"
            : "border border-slate-200 bg-white text-slate-400"
        }`}
      >
        {number}
      </div>

      <span
        className={`hidden text-xs font-semibold sm:block ${
          active
            ? "text-slate-900"
            : "text-slate-400"
        }`}
      >
        {label}
      </span>
    </div>
  );
}