import React from 'react';
import {
  Sparkles,
  TrendingUp,
  Target,
  Users,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  ShieldCheck,
  Zap,
  GraduationCap,
  Award,
  ChevronRight,
  Loader2
} from 'lucide-react';
import { useProject } from '../context/ProjectContext';
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip
} from 'recharts';

export const Dashboard = ({ onNavigateTab, onOpenNewProject, onOpenReport }) => {
  const { activeProject, runProjectAnalysis, isAnalyzing, learningProgress } = useProject();

  if (!activeProject) {
    return (
      <div className="p-8 text-center max-w-lg mx-auto mt-16 space-y-4">
        <div className="w-16 h-16 rounded-2xl bg-brand-50 text-brand-600 flex items-center justify-center mx-auto shadow-sm">
          <Sparkles className="w-8 h-8" />
        </div>
        <h2 className="text-2xl font-bold text-slate-900">Welcome to LaunchMate AI</h2>
        <p className="text-sm text-slate-600">
          Transform your startup ideas into validated, market-ready businesses with our 6 autonomous AI agents.
        </p>
        <button
          onClick={onOpenNewProject}
          className="px-5 py-2.5 bg-gradient-to-r from-brand-600 to-accent-600 text-white font-semibold rounded-xl shadow-md hover:from-brand-700 hover:to-accent-700 transition"
        >
          Create Your First Startup Idea
        </button>
      </div>
    );
  }

  const analysis = activeProject.analysis || {};
  const validation = analysis.ideaValidation || {};
  const breakdown = validation.breakdown || {
    desirability: 85,
    feasibility: 78,
    viability: 82,
    defensibility: 75
  };
  const market = analysis.marketResearch || {};
  const competitor = analysis.competitorAnalysis || {};
  const roadmap = analysis.startupRoadmap || {};

  const radarData = [
    { subject: 'Desirability', score: breakdown.desirability || 80, fullMark: 100 },
    { subject: 'Feasibility', score: breakdown.feasibility || 75, fullMark: 100 },
    { subject: 'Viability', score: breakdown.viability || 80, fullMark: 100 },
    { subject: 'Defensibility', score: breakdown.defensibility || 70, fullMark: 100 }
  ];

  const agentStatusList = [
    { name: "Learning Agent", role: "Education", status: "Active", icon: GraduationCap, color: "text-blue-600 bg-blue-50 border-blue-200", tab: "learn" },
    { name: "Market Research", role: "TAM & Sizing", status: market.tam ? "Complete" : "Pending", icon: TrendingUp, color: "text-purple-600 bg-purple-50 border-purple-200", tab: "market" },
    { name: "Competitor Intel", role: "Moats & SWOT", status: competitor.competitors ? "Complete" : "Pending", icon: Target, color: "text-pink-600 bg-pink-50 border-pink-200", tab: "competitor" },
    { name: "Customer Profiling", role: "Personas", status: analysis.customerProfiling ? "Complete" : "Pending", icon: Users, color: "text-amber-600 bg-amber-50 border-amber-200", tab: "customers" },
    { name: "Idea Validation", role: "Pillar Scores", status: validation.overallScore ? "Complete" : "Pending", icon: ShieldCheck, color: "text-emerald-600 bg-emerald-50 border-emerald-200", tab: "validate" },
    { name: "Startup Strategy", role: "12-Wk Plan", status: roadmap.phases ? "Complete" : "Pending", icon: Zap, color: "text-rose-600 bg-rose-50 border-rose-200", tab: "roadmap" }
  ];

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl mx-auto animate-fadeIn">
      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-brand-900 via-brand-800 to-accent-900 p-6 sm:p-8 text-white shadow-xl shadow-brand-950/20">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-brand-200 text-xs font-semibold border border-white/10">
              <Sparkles className="w-3.5 h-3.5 text-accent-400" />
              <span>Multi-Agent Startup Co-Pilot Active</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              {activeProject.title}
            </h1>
            <p className="text-brand-100/90 text-sm leading-relaxed">
              {activeProject.tagline || activeProject.problem?.substring(0, 120)}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2 text-xs text-brand-200/80">
              <span className="px-2.5 py-1 rounded-lg bg-white/10 font-medium">
                {activeProject.industry}
              </span>
              <span>•</span>
              <span>Stage: <strong className="text-white">{activeProject.stage || "Ideation"}</strong></span>
              <span>•</span>
              <span>Last analyzed: {analysis.lastAnalyzedAt ? new Date(analysis.lastAnalyzedAt).toLocaleDateString() : 'Just now'}</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <button
              onClick={() => runProjectAnalysis(activeProject.id)}
              disabled={isAnalyzing}
              className="px-5 py-3 rounded-xl bg-white text-brand-900 hover:bg-brand-50 font-bold text-xs shadow-lg flex items-center justify-center gap-2 transition disabled:opacity-50"
            >
              {isAnalyzing ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-brand-600" />
                  <span>Agents Working...</span>
                </>
              ) : (
                <>
                  <Zap className="w-4 h-4 text-brand-600 fill-brand-600" />
                  <span>Run Multi-Agent Audit</span>
                </>
              )}
            </button>
            <button
              onClick={onOpenReport}
              className="px-4 py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold text-xs flex items-center justify-center gap-2 transition"
            >
              <span>Download Dossier</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Decorative background glow */}
        <div className="absolute -right-20 -bottom-20 w-80 h-80 rounded-full bg-accent-500/20 blur-3xl pointer-events-none" />
        <div className="absolute left-1/2 -top-20 w-80 h-80 rounded-full bg-brand-500/20 blur-3xl pointer-events-none" />
      </div>

      {/* KPI Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Validation Score */}
        <div className="p-5 bg-white rounded-2xl border border-slate-200/80 shadow-sm card-hover flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-bold uppercase tracking-wider">Validation Score</span>
            <div className="w-8 h-8 rounded-lg bg-brand-50 text-brand-600 flex items-center justify-center">
              <ShieldCheck className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-4 flex items-baseline gap-2">
            <span className="text-3xl font-black text-slate-900">
              {activeProject.validationScore || 80}
            </span>
            <span className="text-xs text-slate-400 font-semibold">/ 100</span>
          </div>
          <div className="mt-2 text-xs font-medium text-emerald-600 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            <span>{validation.verdict || "High Market Potential"}</span>
          </div>
        </div>

        {/* Card 2: Launch Readiness */}
        <div className="p-5 bg-white rounded-2xl border border-slate-200/80 shadow-sm card-hover flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-bold uppercase tracking-wider">Launch Readiness</span>
            <div className="w-8 h-8 rounded-lg bg-accent-50 text-accent-600 flex items-center justify-center">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-4 flex items-baseline gap-2">
            <span className="text-3xl font-black text-slate-900">
              {activeProject.readinessScore || 75}%
            </span>
            <span className="text-xs text-slate-400 font-semibold">completed</span>
          </div>
          <div className="mt-2 w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
            <div
              className="bg-gradient-to-r from-brand-600 to-accent-600 h-full rounded-full transition-all duration-500"
              style={{ width: `${activeProject.readinessScore || 75}%` }}
            />
          </div>
        </div>

        {/* Card 3: Market Size (TAM) */}
        <div className="p-5 bg-white rounded-2xl border border-slate-200/80 shadow-sm card-hover flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-bold uppercase tracking-wider">Addressable Market</span>
            <div className="w-8 h-8 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center">
              <Target className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-4">
            <div className="text-xl font-black text-slate-900 truncate">
              {market.tam || "US $50B+"}
            </div>
            <div className="text-xs text-slate-400 font-semibold truncate mt-0.5">
              CAGR: {market.cagr || "14.2% annually"}
            </div>
          </div>
          <button
            onClick={() => onNavigateTab('market')}
            className="mt-2 text-xs font-semibold text-brand-600 hover:text-brand-700 flex items-center gap-1"
          >
            <span>Explore TAM / SAM / SOM</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Card 4: Learning XP & Streak */}
        <div className="p-5 bg-white rounded-2xl border border-slate-200/80 shadow-sm card-hover flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-bold uppercase tracking-wider">Learning Progress</span>
            <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
              <Award className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-4 flex items-baseline gap-2">
            <span className="text-3xl font-black text-slate-900">
              {learningProgress.xpPoints || 150}
            </span>
            <span className="text-xs text-amber-600 font-bold">XP Points</span>
          </div>
          <button
            onClick={() => onNavigateTab('learn')}
            className="mt-2 text-xs font-semibold text-amber-700 hover:text-amber-800 flex items-center gap-1"
          >
            <span>Continue Startup Lessons</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Main Grid: Pillar Radar Chart & Multi-Agent Status */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Validation Radar Analysis (2 cols) */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div>
              <h2 className="text-base font-bold text-slate-900">
                4-Pillar Validation Breakdown
              </h2>
              <p className="text-xs text-slate-500">
                Scientific evaluation of Desirability, Feasibility, Viability, and Defensibility
              </p>
            </div>
            <button
              onClick={() => onNavigateTab('validate')}
              className="text-xs font-semibold text-brand-600 hover:text-brand-700 flex items-center gap-1"
            >
              <span>View Full Report</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            {/* Radar Chart */}
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={radarData}>
                  <PolarGrid stroke="#e2e8f0" />
                  <PolarAngleAxis dataKey="subject" tick={{ fill: '#475569', fontSize: 11, fontWeight: 600 }} />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="#cbd5e1" />
                  <Radar
                    name="Score"
                    dataKey="score"
                    stroke="#7c3aed"
                    fill="#7c3aed"
                    fillOpacity={0.35}
                  />
                  <Tooltip />
                </RadarChart>
              </ResponsiveContainer>
            </div>

            {/* Score Sliders & Metrics */}
            <div className="space-y-3.5 text-xs">
              <div>
                <div className="flex justify-between font-semibold mb-1">
                  <span className="text-slate-700">Desirability (Customer Demand)</span>
                  <span className="text-brand-600 font-bold">{breakdown.desirability || 85}%</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2">
                  <div className="bg-brand-600 h-2 rounded-full" style={{ width: `${breakdown.desirability || 85}%` }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between font-semibold mb-1">
                  <span className="text-slate-700">Feasibility (Execution Ease)</span>
                  <span className="text-accent-600 font-bold">{breakdown.feasibility || 78}%</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2">
                  <div className="bg-accent-600 h-2 rounded-full" style={{ width: `${breakdown.feasibility || 78}%` }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between font-semibold mb-1">
                  <span className="text-slate-700">Viability (Unit Economics)</span>
                  <span className="text-emerald-600 font-bold">{breakdown.viability || 82}%</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2">
                  <div className="bg-emerald-600 h-2 rounded-full" style={{ width: `${breakdown.viability || 82}%` }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between font-semibold mb-1">
                  <span className="text-slate-700">Defensibility (Competitive Moat)</span>
                  <span className="text-purple-600 font-bold">{breakdown.defensibility || 75}%</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2">
                  <div className="bg-purple-600 h-2 rounded-full" style={{ width: `${breakdown.defensibility || 75}%` }} />
                </div>
              </div>

              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/70 text-slate-600 text-[11px] leading-relaxed mt-2">
                <strong>Analyst Verdict:</strong> {validation.summary?.substring(0, 160) || "Problem-solution fit is promising. Validate initial willingness to pay through 10 customer interviews before engineering."}
              </div>
            </div>
          </div>
        </div>

        {/* Right: Multi-Agent Live Orchestration Roster */}
        <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm space-y-4">
          <div className="border-b border-slate-100 pb-3 flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-slate-900">AI Agents Coordination</h2>
              <p className="text-xs text-slate-500">6 Specialized Agents feeding the Orchestrator</p>
            </div>
            <span className="px-2 py-0.5 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-full text-[10px] font-bold">
              Synced
            </span>
          </div>

          <div className="space-y-2.5">
            {agentStatusList.map((ag, i) => {
              const Icon = ag.icon;
              return (
                <div
                  key={i}
                  onClick={() => onNavigateTab(ag.tab)}
                  className="flex items-center justify-between p-2.5 rounded-xl border border-slate-100 hover:border-slate-200 hover:bg-slate-50 transition cursor-pointer group"
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center border ${ag.color}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-800 group-hover:text-brand-600 transition">
                        {ag.name}
                      </div>
                      <div className="text-[10px] text-slate-400 font-medium">{ag.role}</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-1 text-[11px] font-semibold text-slate-500 group-hover:text-brand-600">
                    <span>{ag.status}</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              );
            })}
          </div>

          <button
            onClick={() => onNavigateTab('chat')}
            className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold shadow-sm transition flex items-center justify-center gap-1.5"
          >
            <span>Ask AI Assistant Anything</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Recommended Next Actions & Critical Assumptions Alert */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recommended Actions */}
        <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" /> Recommended Founder Actions
            </h2>
            <button
              onClick={() => onNavigateTab('roadmap')}
              className="text-xs font-semibold text-brand-600 hover:text-brand-700"
            >
              View Full Roadmap
            </button>
          </div>

          <div className="space-y-3 text-xs">
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-brand-100 text-brand-700 font-bold flex items-center justify-center flex-shrink-0 text-xs">
                1
              </div>
              <div className="flex-1">
                <div className="font-bold text-slate-900">Conduct 10 Customer Discovery Interviews</div>
                <p className="text-slate-500 text-[11px] mt-0.5">
                  Use the Mom Test script in the "Know Your Customers" tab to validate real willingness to pay.
                </p>
              </div>
              <button
                onClick={() => onNavigateTab('customers')}
                className="px-2.5 py-1 bg-white border border-slate-200 text-slate-700 font-semibold rounded-lg hover:bg-slate-50"
              >
                Start
              </button>
            </div>

            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-accent-100 text-accent-700 font-bold flex items-center justify-center flex-shrink-0 text-xs">
                2
              </div>
              <div className="flex-1">
                <div className="font-bold text-slate-900">Deploy Smoke Test Landing Page</div>
                <p className="text-slate-500 text-[11px] mt-0.5">
                  Collect 50 early email signups to prove visitor-to-waitlist conversion before coding.
                </p>
              </div>
              <button
                onClick={() => onNavigateTab('validate')}
                className="px-2.5 py-1 bg-white border border-slate-200 text-slate-700 font-semibold rounded-lg hover:bg-slate-50"
              >
                Plan
              </button>
            </div>

            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-amber-100 text-amber-700 font-bold flex items-center justify-center flex-shrink-0 text-xs">
                3
              </div>
              <div className="flex-1">
                <div className="font-bold text-slate-900">Complete Marketing Funnel Module</div>
                <p className="text-slate-500 text-[11px] mt-0.5">
                  Learn how to calculate CAC and LTV to make sure your pricing model is commercially viable.
                </p>
              </div>
              <button
                onClick={() => onNavigateTab('learn')}
                className="px-2.5 py-1 bg-white border border-slate-200 text-slate-700 font-semibold rounded-lg hover:bg-slate-50"
              >
                Learn
              </button>
            </div>
          </div>
        </div>

        {/* Critical Assumptions Alert Box */}
        <div className="bg-amber-50/50 border border-amber-200/80 rounded-2xl p-6 shadow-sm space-y-4">
          <div className="flex items-center gap-2 text-amber-900 font-bold text-base border-b border-amber-200 pb-3">
            <AlertTriangle className="w-5 h-5 text-amber-600" />
            <span>Unvalidated Hypotheses Requiring Field Proof</span>
          </div>

          <p className="text-xs text-amber-800 leading-relaxed">
            In scientific entrepreneurship, unchecked assumptions cause 70% of startup failures. Here are the top 3 demand risks our AI agents identified for <strong>{activeProject.title}</strong>:
          </p>

          <div className="space-y-2.5 text-xs">
            {validation.criticalAssumptions?.slice(0, 3).map((item, idx) => (
              <div key={idx} className="p-3 bg-white rounded-xl border border-amber-200 shadow-sm space-y-1">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-slate-800">Hypothesis {idx + 1}</span>
                  <span className={`text-[10px] px-2 py-0.5 rounded font-bold uppercase ${
                    item.riskLevel === 'High' ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-700'
                  }`}>
                    {item.riskLevel || "High"} Risk
                  </span>
                </div>
                <p className="text-slate-600 text-[11px]">{item.assumption}</p>
                <div className="text-[10px] text-brand-700 font-medium">
                  <strong>Verification:</strong> {item.validationMethod}
                </div>
              </div>
            )) || (
              <div className="text-xs text-slate-500">
                Run Multi-Agent Analysis to extract your critical demand assumptions.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
