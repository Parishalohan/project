import React from "react";
import { CheckCircle2, AlertCircle, ArrowRight, TrendingUp, DollarSign, Briefcase } from "lucide-react";
import { RecommendationResponse } from "../types";
import { cn } from "../lib/utils";
import ReactMarkdown from "react-markdown";

interface RecommendationResultProps {
  data: RecommendationResponse;
}

export default function RecommendationResult({ data }: RecommendationResultProps) {
  return (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-8 duration-1000">
      {/* Summary Section */}
      <section className="rounded-3xl bg-indigo-600 p-8 text-white shadow-2xl shadow-indigo-200">
        <div className="flex items-center gap-3 mb-4">
          <TrendingUp className="h-8 w-8" />
          <h2 className="text-3xl font-bold">Your Career Roadmap</h2>
        </div>
        <div className="prose prose-invert max-w-none">
          <ReactMarkdown>{data.summary}</ReactMarkdown>
        </div>
      </section>

      {/* Recommendations Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {data.recommendations.map((rec, index) => (
          <div
            key={index}
            className="group relative flex flex-col rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition-all hover:border-indigo-300 hover:shadow-xl"
          >
            <div className="flex items-start justify-between mb-6">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-2 rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-600 uppercase tracking-wider">
                  Top Recommendation
                </div>
                <h3 className="text-2xl font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                  {rec.careerPath}
                </h3>
              </div>
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-50 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-500">
                <span className="text-xl font-black">{rec.matchPercentage}%</span>
              </div>
            </div>

            <p className="text-slate-600 mb-6 leading-relaxed">{rec.description}</p>

            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="rounded-2xl bg-slate-50 p-4">
                <div className="flex items-center gap-2 text-indigo-600 mb-2">
                  <DollarSign className="h-4 w-4" />
                  <span className="text-xs font-bold uppercase tracking-wider">Salary Range</span>
                </div>
                <p className="text-sm font-semibold text-slate-900">{rec.salaryRange}</p>
              </div>
              <div className="rounded-2xl bg-slate-50 p-4">
                <div className="flex items-center gap-2 text-emerald-600 mb-2">
                  <TrendingUp className="h-4 w-4" />
                  <span className="text-xs font-bold uppercase tracking-wider">Market Outlook</span>
                </div>
                <p className="text-sm font-semibold text-slate-900">{rec.futureOutlook}</p>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <h4 className="text-sm font-bold text-slate-900 mb-3 flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                  Key Strengths & Pros
                </h4>
                <ul className="space-y-2">
                  {rec.pros.map((pro, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-slate-600">
                      <div className="mt-1.5 h-1.5 w-1.5 rounded-full bg-emerald-400 shrink-0" />
                      {pro}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-sm font-bold text-slate-900 mb-3 flex items-center gap-2">
                  <AlertCircle className="h-4 w-4 text-amber-500" />
                  Skills to Acquire
                </h4>
                <div className="flex flex-wrap gap-2">
                  {rec.skillsToAcquire.map((skill, i) => (
                    <span
                      key={i}
                      className="rounded-lg bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <button className="mt-8 inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-6 py-3 text-sm font-bold text-white transition-all hover:bg-slate-800 active:scale-95">
              Explore Learning Path
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
