import React, { useState } from 'react';
import {
  Sparkles,
  ShieldCheck,
  Target,
  Zap,
  AlertTriangle,
  CheckCircle2,
  TrendingUp,
  FlaskConical,
  Edit3,
  Loader2,
  FileText,
  DollarSign,
  ArrowRight
} from 'lucide-react';
import { useProject } from '../context/ProjectContext';
import { api } from '../services/api';

export const ValidateIdea = ({ onOpenReport }) => {
  const { activeProject, runProjectAnalysis, isAnalyzing, analysisStep } = useProject();
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({
    title: activeProject?.title || "",
    tagline: activeProject?.tagline || "",
    industry: activeProject?.industry || "",
    targetAudience: activeProject?.targetAudience || "",
    problem: activeProject?.problem || "",
    solution: activeProject?.solution || "",
    uniqueValue: activeProject?.uniqueValue || "",
    monetization: activeProject?.monetization || ""
  });
  const [saving, setSaving] = useState(false);

  const analysis = activeProject?.analysis || {};
  const validation = analysis.ideaValidation || {};
  const breakdown = validation.breakdown || {
    desirability: 85,
    feasibility: 78,
    viability: 82,
    defensibility: 75
  };

  const handleSaveIdea = async (e) => {
    e.preventDefault();
    if (!activeProject) return;
    try {
      setSaving(true);
      await api.updateProject(activeProject.id, formData);
      setEditing(false);
    } catch (err) {
      console.error("Error saving project:", err);
    } finally {
      setSaving(false);
    }
  };

  const handleStartAnalysis = async () => {
    if (!activeProject) return;
    await runProjectAnalysis(activeProject.id);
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
      <div className="rounded-3xl bg-gradient-to-r from-emerald-900 via-teal-900 to-slate-900 p-6 sm:p-8 text-white shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-emerald-200 text-xs font-semibold border border-white/10">
            <FlaskConical className="w-3.5 h-3.5 text-emerald-300" />
            <span>Idea Validation & Venture Stress-Testing</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Scientific Validation for {activeProject.title}
          </h1>
          <p className="text-emerald-100/90 text-sm leading-relaxed">
            Deconstruct your problem-solution fit, evaluate demand assumptions, quantify execution risks, and design low-cost MVP validation experiments.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <button
            onClick={handleStartAnalysis}
            disabled={isAnalyzing}
            className="px-5 py-3 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-emerald-950 font-bold text-xs shadow-lg flex items-center justify-center gap-2 transition disabled:opacity-50"
          >
            {isAnalyzing ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin text-emerald-950" />
                <span>Validating...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>Re-Validate Idea</span>
              </>
            )}
          </button>
          <button
            onClick={onOpenReport}
            className="px-4 py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold text-xs flex items-center justify-center gap-2 transition"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Export Report</span>
          </button>
        </div>
      </div>

      {/* Real-time Orchestrator Execution Live Bar */}
      {isAnalyzing && (
        <div className="p-4 bg-emerald-50 border border-emerald-300 rounded-2xl shadow-sm flex items-center gap-3 animate-pulse">
          <Loader2 className="w-5 h-5 text-emerald-600 animate-spin flex-shrink-0" />
          <div className="text-xs font-semibold text-emerald-900">
            <span className="font-bold uppercase tracking-wider text-emerald-700">Multi-Agent Pipeline: </span>
            {analysisStep || "Coordinating 6 specialized startup agents..."}
          </div>
        </div>
      )}

      {/* Idea Inputs / Edit Panel */}
      <div className="p-6 bg-white rounded-2xl border border-slate-200/80 shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <Target className="w-5 h-5 text-brand-600" />
            <h2 className="text-base font-bold text-slate-900">Startup Idea Canvas</h2>
          </div>
          <button
            onClick={() => setEditing(!editing)}
            className="text-xs font-semibold px-3 py-1.5 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 flex items-center gap-1.5 transition"
          >
            <Edit3 className="w-3.5 h-3.5 text-brand-600" />
            <span>{editing ? "Cancel Editing" : "Refine Idea"}</span>
          </button>
        </div>

        {editing ? (
          <form onSubmit={handleSaveIdea} className="space-y-4 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Title</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={e => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-3 py-2 border rounded-xl outline-none focus:ring-2 focus:ring-brand-500"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">Industry</label>
                <input
                  type="text"
                  value={formData.industry}
                  onChange={e => setFormData({ ...formData, industry: e.target.value })}
                  className="w-full px-3 py-2 border rounded-xl outline-none focus:ring-2 focus:ring-brand-500"
                />
              </div>
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Target Audience</label>
              <input
                type="text"
                value={formData.targetAudience}
                onChange={e => setFormData({ ...formData, targetAudience: e.target.value })}
                className="w-full px-3 py-2 border rounded-xl outline-none focus:ring-2 focus:ring-brand-500"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Problem</label>
                <textarea
                  rows={3}
                  value={formData.problem}
                  onChange={e => setFormData({ ...formData, problem: e.target.value })}
                  className="w-full px-3 py-2 border rounded-xl outline-none focus:ring-2 focus:ring-brand-500"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">Solution</label>
                <textarea
                  rows={3}
                  value={formData.solution}
                  onChange={e => setFormData({ ...formData, solution: e.target.value })}
                  className="w-full px-3 py-2 border rounded-xl outline-none focus:ring-2 focus:ring-brand-500"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setEditing(false)}
                className="px-3 py-1.5 border rounded-lg text-slate-600 hover:bg-slate-50 font-medium"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="px-4 py-1.5 bg-brand-600 hover:bg-brand-700 text-white rounded-lg font-bold shadow-sm"
              >
                {saving ? "Saving..." : "Save Updates"}
              </button>
            </div>
          </form>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200/80 space-y-1">
              <div className="font-bold text-slate-500 uppercase tracking-wider text-[10px]">The Core Problem</div>
              <p className="text-slate-800 font-medium leading-relaxed">{activeProject.problem}</p>
            </div>
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200/80 space-y-1">
              <div className="font-bold text-slate-500 uppercase tracking-wider text-[10px]">The Proposed Solution</div>
              <p className="text-slate-800 font-medium leading-relaxed">{activeProject.solution}</p>
            </div>
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200/80 space-y-1">
              <div className="font-bold text-slate-500 uppercase tracking-wider text-[10px]">Monetization & Hook</div>
              <p className="text-slate-800 font-medium leading-relaxed">
                <strong>Pricing:</strong> {activeProject.monetization || "SaaS subscription"}
                <br />
                <strong>Moat:</strong> {activeProject.uniqueValue || "N/A"}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Validation Scorecard: Overall + 4 Pillars */}
      <div className="p-6 bg-white rounded-2xl border border-slate-200/80 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Idea Validation Scorecard</h2>
            <p className="text-xs text-slate-500">Evaluated on Desirability, Feasibility, Viability, and Defensibility</p>
          </div>

          <div className="flex items-center gap-3 bg-emerald-50 border border-emerald-200 px-4 py-2 rounded-xl">
            <ShieldCheck className="w-6 h-6 text-emerald-600" />
            <div>
              <div className="text-xl font-black text-emerald-900 leading-none">
                {validation.overallScore || 80}/100
              </div>
              <div className="text-[10px] font-bold text-emerald-700 uppercase">
                {validation.verdict || "High Market Potential"}
              </div>
            </div>
          </div>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 rounded-xl border border-brand-200 bg-brand-50/40 space-y-2">
            <div className="flex justify-between items-center text-xs">
              <span className="font-bold text-brand-900">Desirability</span>
              <span className="font-black text-brand-700 text-sm">{breakdown.desirability || 85}%</span>
            </div>
            <div className="w-full bg-brand-200/60 rounded-full h-2">
              <div className="bg-brand-600 h-2 rounded-full" style={{ width: `${breakdown.desirability || 85}%` }} />
            </div>
            <p className="text-[11px] text-brand-900/80 leading-tight">
              Customer urgency and acute willingness to adopt a solution.
            </p>
          </div>

          <div className="p-4 rounded-xl border border-accent-200 bg-accent-50/40 space-y-2">
            <div className="flex justify-between items-center text-xs">
              <span className="font-bold text-accent-900">Feasibility</span>
              <span className="font-black text-accent-700 text-sm">{breakdown.feasibility || 78}%</span>
            </div>
            <div className="w-full bg-accent-200/60 rounded-full h-2">
              <div className="bg-accent-600 h-2 rounded-full" style={{ width: `${breakdown.feasibility || 78}%` }} />
            </div>
            <p className="text-[11px] text-accent-900/80 leading-tight">
              Technical, legal, and operational ease of shipping the MVP.
            </p>
          </div>

          <div className="p-4 rounded-xl border border-emerald-200 bg-emerald-50/40 space-y-2">
            <div className="flex justify-between items-center text-xs">
              <span className="font-bold text-emerald-900">Viability</span>
              <span className="font-black text-emerald-700 text-sm">{breakdown.viability || 82}%</span>
            </div>
            <div className="w-full bg-emerald-200/60 rounded-full h-2">
              <div className="bg-emerald-600 h-2 rounded-full" style={{ width: `${breakdown.viability || 82}%` }} />
            </div>
            <p className="text-[11px] text-emerald-900/80 leading-tight">
              Unit economics, margins, LTV:CAC, and path to profitability.
            </p>
          </div>

          <div className="p-4 rounded-xl border border-purple-200 bg-purple-50/40 space-y-2">
            <div className="flex justify-between items-center text-xs">
              <span className="font-bold text-purple-900">Defensibility</span>
              <span className="font-black text-purple-700 text-sm">{breakdown.defensibility || 75}%</span>
            </div>
            <div className="w-full bg-purple-200/60 rounded-full h-2">
              <div className="bg-purple-600 h-2 rounded-full" style={{ width: `${breakdown.defensibility || 75}%` }} />
            </div>
            <p className="text-[11px] text-purple-900/80 leading-tight">
              Barriers to entry and moats protecting against copycats.
            </p>
          </div>
        </div>

        {/* AI Venture Analyst Verdict */}
        <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-700 space-y-1">
          <div className="font-bold text-slate-900 flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>AI Venture Analyst Executive Summary</span>
          </div>
          <p className="leading-relaxed">
            {validation.summary || "The startup idea demonstrates strong desirability by directly addressing painful inefficiencies in its target industry. To maximize defensibility, the founder should focus on building exclusive data loops and high-switching-cost workflows early on."}
          </p>
        </div>
      </div>

      {/* Critical Demand Assumptions & Risk Factors */}
      <div className="p-6 bg-white rounded-2xl border border-slate-200/80 shadow-sm space-y-4">
        <div>
          <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-amber-600" /> Critical Demand Assumptions & Testing Methods
          </h2>
          <p className="text-xs text-slate-500">Every startup is a bundle of unproven assumptions until verified by paying customers</p>
        </div>

        <div className="border border-slate-200 rounded-xl overflow-hidden text-xs">
          <table className="w-full text-left">
            <thead className="bg-slate-50 font-bold text-slate-700 border-b border-slate-200">
              <tr>
                <th className="p-3">Assumption / Hypothesis</th>
                <th className="p-3 w-32">Risk Level</th>
                <th className="p-3">Concrete Field Validation Method</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {validation.criticalAssumptions?.map((item, idx) => (
                <tr key={idx} className="hover:bg-slate-50/50 transition">
                  <td className="p-3 font-semibold text-slate-800">{item.assumption}</td>
                  <td className="p-3">
                    <span className={`text-[10px] px-2 py-0.5 rounded font-bold uppercase ${
                      item.riskLevel === 'High' ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-700'
                    }`}>
                      {item.riskLevel || 'High'}
                    </span>
                  </td>
                  <td className="p-3 text-slate-600 font-medium">{item.validationMethod}</td>
                </tr>
              )) || (
                <tr>
                  <td colSpan={3} className="p-4 text-center text-slate-400">
                    Run validation analysis to populate critical demand assumptions.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* MVP Testing Blueprints (Low-Cost Validation) */}
      <div className="p-6 bg-white rounded-2xl border border-slate-200/80 shadow-sm space-y-4">
        <div>
          <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <FlaskConical className="w-5 h-5 text-brand-600" /> Low-Cost MVP Testing Blueprints
          </h2>
          <p className="text-xs text-slate-500">Validate real buying intent before writing a single line of backend software</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {validation.mvpTestingPlans?.map((plan, idx) => (
            <div key={idx} className="p-5 rounded-xl border border-slate-200 bg-slate-50/60 space-y-3">
              <div className="flex items-center justify-between">
                <div className="font-bold text-slate-900 text-sm">{plan.method}</div>
                <div className="flex items-center gap-2 text-[10px] font-bold">
                  <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800">{plan.cost}</span>
                  <span className="px-2 py-0.5 rounded bg-brand-100 text-brand-800">{plan.duration}</span>
                </div>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed font-medium">
                {plan.steps}
              </p>
            </div>
          )) || (
            <div className="p-4 text-xs text-slate-400">
              Run validation agent to generate custom MVP testing plans.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
