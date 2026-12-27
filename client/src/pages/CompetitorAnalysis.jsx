import React, { useState } from 'react';
import {
  Target,
  ShieldAlert,
  Sparkles,
  Loader2,
  FileText,
  DollarSign,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  TrendingUp,
  Layers,
  ArrowRight
} from 'lucide-react';
import { useProject } from '../context/ProjectContext';
import { api } from '../services/api';

export const CompetitorAnalysis = ({ onOpenReport }) => {
  const { activeProject } = useProject();
  const [runningAgent, setRunningAgent] = useState(false);

  const analysis = activeProject?.analysis || {};
  const comp = analysis.competitorAnalysis || {
    competitors: [
      {
        name: "Legacy Market Leader",
        type: "Enterprise Suite",
        pricing: "$300 - $1,000 / mo",
        target: "Global Enterprises & IT Departments",
        strengths: "Comprehensive integrations, massive enterprise sales reps, brand safety.",
        weaknesses: "Overly bloated UI, sluggish setup (requires weeks of onboarding), prohibitive pricing."
      },
      {
        name: "Fast-Growing Scaleup",
        type: "Venture-Backed Challenger",
        pricing: "$49 - $149 / mo",
        target: "Mid-market tech companies & agencies",
        strengths: "Modern slick design, active product roadmap.",
        weaknesses: "Neglects beginner-friendly guidance, upsells heavily to enterprise tiers."
      },
      {
        name: "Manual Spreadsheets & Notion",
        type: "Status Quo Alternative",
        pricing: "Free / $10 / mo",
        target: "Early founders, solo operators",
        strengths: "Zero barrier to start, infinitely flexible.",
        weaknesses: "Wastes 10+ hours per week, prone to manual formula breakage, does not scale."
      }
    ],
    swot: {
      strengths: [
        "10x faster time-to-value with automated onboarding",
        "Tailored specifically for early-stage beginners and lean operators",
        "Highly accessible pricing without enterprise annual lock-ins"
      ],
      weaknesses: [
        "Early-stage brand authority and fewer public customer case studies",
        "Smaller initial feature catalog compared to 10-year incumbent suites"
      ],
      opportunities: [
        "Capturing the vast underserved long-tail of SMBs priced out by legacy suites",
        "Building a loyal organic community via educational transparent building"
      ],
      threats: [
        "Incumbents lowering entry pricing or introducing lightweight plugins",
        "Risk of commoditization by undifferentiated copycat solutions"
      ]
    },
    marketGaps: [
      "Lack of an affordable, guided platform that teaches beginners while executing the workflow.",
      "Most current software assumes users already have advanced corporate marketing knowledge."
    ],
    differentiationStrategy: "Do not compete on total feature quantity. Win on extreme clarity, beginner-friendly guided workflows, and delivering the core outcome in 15 minutes instead of 15 days."
  };

  const handleRerun = async () => {
    if (!activeProject) return;
    try {
      setRunningAgent(true);
      await api.runSingleAgent("competitor", activeProject.id);
      window.location.reload();
    } catch (err) {
      console.error("Error running competitor agent:", err);
    } finally {
      setRunningAgent(false);
    }
  };

  if (!activeProject) {
    return (
      <div className="p-8 text-center text-slate-500">
        Please select or create a startup project first.
      </div>
    );
  }

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-8 max-w-7xl mx-auto animate-fadeIn">
      {/* Top Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-pink-900 via-fuchsia-900 to-purple-900 p-6 sm:p-8 text-white shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-pink-200 text-xs font-semibold border border-white/10">
            <Target className="w-3.5 h-3.5 text-pink-300" />
            <span>Competitor Analysis Agent Report</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Competitive Landscape for {activeProject.title}
          </h1>
          <p className="text-pink-100/90 text-sm leading-relaxed">
            Uncover competitor pricing, feature trade-offs, and critical market gaps. Formulate a defensible moat to outposition incumbents.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <button
            onClick={handleRerun}
            disabled={runningAgent}
            className="px-5 py-3 rounded-xl bg-pink-400 hover:bg-pink-300 text-pink-950 font-bold text-xs shadow-lg flex items-center justify-center gap-2 transition disabled:opacity-50"
          >
            {runningAgent ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin text-pink-950" />
                <span>Agent Scouting...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>Re-Analyze Rivals</span>
              </>
            )}
          </button>
          <button
            onClick={onOpenReport}
            className="px-4 py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold text-xs flex items-center justify-center gap-2 transition"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Download Matrix</span>
          </button>
        </div>
      </div>

      {/* Competitor Comparison Matrix Table */}
      <div className="p-6 bg-white rounded-2xl border border-slate-200/80 shadow-sm space-y-4">
        <div>
          <h2 className="text-base font-bold text-slate-900">Direct & Indirect Competitor Matrix</h2>
          <p className="text-xs text-slate-500">Benchmark your value proposition against current market incumbents and workarounds</p>
        </div>

        <div className="border border-slate-200 rounded-xl overflow-x-auto text-xs">
          <table className="w-full text-left min-w-[650px]">
            <thead className="bg-slate-50 font-bold text-slate-700 border-b border-slate-200">
              <tr>
                <th className="p-3.5">Competitor Name</th>
                <th className="p-3.5">Type & Positioning</th>
                <th className="p-3.5">Pricing Model</th>
                <th className="p-3.5">Key Strengths</th>
                <th className="p-3.5">Vulnerabilities / Blind Spots</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {comp.competitors?.map((c, idx) => (
                <tr key={idx} className="hover:bg-slate-50/50 transition">
                  <td className="p-3.5 font-bold text-slate-900">{c.name}</td>
                  <td className="p-3.5 text-slate-600 font-medium">{c.type}</td>
                  <td className="p-3.5 font-semibold text-slate-800">{c.pricing}</td>
                  <td className="p-3.5 text-slate-600">{c.strengths}</td>
                  <td className="p-3.5 text-red-700 font-medium bg-red-50/30">{c.weaknesses}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 4-Quadrant SWOT Matrix */}
      <div className="p-6 bg-white rounded-2xl border border-slate-200/80 shadow-sm space-y-4">
        <div>
          <h2 className="text-base font-bold text-slate-900">SWOT Strategic Analysis Matrix</h2>
          <p className="text-xs text-slate-500">Internal strengths & vulnerabilities evaluated against external market opportunities & threats</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          {/* Strengths */}
          <div className="p-5 rounded-2xl border border-emerald-200 bg-emerald-50/40 space-y-2.5">
            <div className="flex items-center gap-2 font-bold text-emerald-900 text-sm">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Strengths (Internal Advantages)</span>
            </div>
            <ul className="space-y-1.5 list-disc list-inside text-emerald-950 font-medium">
              {comp.swot?.strengths?.map((s, i) => (
                <li key={i}>{s}</li>
              ))}
            </ul>
          </div>

          {/* Weaknesses */}
          <div className="p-5 rounded-2xl border border-amber-200 bg-amber-50/40 space-y-2.5">
            <div className="flex items-center gap-2 font-bold text-amber-900 text-sm">
              <AlertCircle className="w-4 h-4 text-amber-600" />
              <span>Weaknesses (Internal Gaps)</span>
            </div>
            <ul className="space-y-1.5 list-disc list-inside text-amber-950 font-medium">
              {comp.swot?.weaknesses?.map((w, i) => (
                <li key={i}>{w}</li>
              ))}
            </ul>
          </div>

          {/* Opportunities */}
          <div className="p-5 rounded-2xl border border-blue-200 bg-blue-50/40 space-y-2.5">
            <div className="flex items-center gap-2 font-bold text-blue-900 text-sm">
              <TrendingUp className="w-4 h-4 text-blue-600" />
              <span>Opportunities (External Tailwinds)</span>
            </div>
            <ul className="space-y-1.5 list-disc list-inside text-blue-950 font-medium">
              {comp.swot?.opportunities?.map((o, i) => (
                <li key={i}>{o}</li>
              ))}
            </ul>
          </div>

          {/* Threats */}
          <div className="p-5 rounded-2xl border border-rose-200 bg-rose-50/40 space-y-2.5">
            <div className="flex items-center gap-2 font-bold text-rose-900 text-sm">
              <ShieldAlert className="w-4 h-4 text-rose-600" />
              <span>Threats (External Headwinds)</span>
            </div>
            <ul className="space-y-1.5 list-disc list-inside text-rose-950 font-medium">
              {comp.swot?.threats?.map((t, i) => (
                <li key={i}>{t}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Market White Spaces & Differentiation Strategy */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Market Gaps */}
        <div className="p-6 bg-white rounded-2xl border border-slate-200/80 shadow-sm space-y-4">
          <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <Layers className="w-5 h-5 text-brand-600" /> Identified Market White Spaces (Gaps)
          </h2>
          <div className="space-y-3">
            {comp.marketGaps?.map((gap, idx) => (
              <div key={idx} className="p-3 bg-brand-50/40 rounded-xl border border-brand-200/60 text-xs text-brand-950 font-medium leading-relaxed">
                🎯 {gap}
              </div>
            ))}
          </div>
        </div>

        {/* Winning Differentiation Guide */}
        <div className="p-6 bg-white rounded-2xl border border-slate-200/80 shadow-sm space-y-4">
          <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <Target className="w-5 h-5 text-accent-600" /> Actionable Differentiation & Moat
          </h2>
          <div className="p-4 bg-gradient-to-br from-accent-50 to-brand-50 rounded-xl border border-accent-200 text-xs text-slate-800 leading-relaxed font-medium space-y-2">
            <p>{comp.differentiationStrategy}</p>
            <div className="pt-2 border-t border-accent-200/60 text-[11px] text-accent-800 font-semibold">
              Tip: Position your brand around speed and extreme focus. Never try to beat a 10-year incumbent on sheer number of buttons.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
