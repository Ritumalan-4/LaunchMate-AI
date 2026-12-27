import React, { useState } from 'react';
import {
  Users,
  MessageSquare,
  HelpCircle,
  Copy,
  Check,
  Sparkles,
  Loader2,
  FileText,
  DollarSign,
  HeartHandshake,
  ArrowRight,
  UserCheck
} from 'lucide-react';
import { useProject } from '../context/ProjectContext';
import { api } from '../services/api';

export const KnowYourCustomers = ({ onOpenReport }) => {
  const { activeProject } = useProject();
  const [runningAgent, setRunningAgent] = useState(false);
  const [copiedSurvey, setCopiedSurvey] = useState(false);
  const [copiedInterview, setCopiedInterview] = useState(false);

  const analysis = activeProject?.analysis || {};
  const customer = analysis.customerProfiling || {
    targetAudienceSummary: "Early adopters, solo operators, and fast-moving small teams who suffer from repetitive manual friction, high incumbent costs, and steep learning curves.",
    personas: [
      {
        name: "Alex Rivera (The Time-Strapped Operator)",
        role: "Department Lead / Independent Operator",
        age: "31",
        budget: "$50 - $200 / month",
        quote: "I waste 10 hours every week manually wrestling with disjointed spreadsheets and complicated enterprise software. I just need a tool that works in 5 minutes.",
        painPoints: [
          "Overly complex tools that require weeks of setup",
          "Expensive enterprise pricing plans that force annual commitments",
          "Lack of clear, beginner-friendly guided steps"
        ],
        motivations: [
          "Reclaim lost evenings and eliminate repetitive administrative headaches",
          "Guaranteed reliability so their clients never experience delivery delays"
        ]
      },
      {
        name: "Samantha Lee (The Ambitious Emerging Founder)",
        role: "Early-Stage Entrepreneur / Creative Lead",
        age: "26",
        budget: "$30 - $100 / month",
        quote: "I have the drive and product vision, but I need structured validation guidance so I don't burn my life savings on features nobody wants.",
        painPoints: [
          "Conflicting advice across Twitter and YouTube videos",
          "Difficulty separating polite compliments from real buying intent",
          "Fear of building for 6 months only to launch to silence"
        ],
        motivations: [
          "Build a sustainable, revenue-generating startup with high conviction",
          "Having an intelligent co-pilot that acts like an experienced mentor"
        ]
      }
    ],
    surveyQuestions: [
      {
        id: "q1",
        question: "When managing your current daily workflow, what is your single biggest bottleneck?",
        options: ["Takes too much manual time", "Existing tools are way too expensive", "Lack of clear step-by-step guidance", "Frequent errors and rework"]
      },
      {
        id: "q2",
        question: "How are you currently handling this challenge today?",
        options: ["Manual spreadsheets / docs", "Expensive legacy software", "Hiring external freelancers", "Ignoring it because no good tool exists"]
      },
      {
        id: "q3",
        question: "If an affordable tool completely automated this in 10 minutes, what would you be willing to pay monthly?",
        options: ["$0 (Free tier only)", "$19 - $49 / month", "$50 - $99 / month", "$100+ / month"]
      }
    ],
    interviewGuide: [
      {
        step: "Phase 1: Warmup & Context",
        prompt: "Walk me through how you handled this specific workflow the last time it occurred this past week."
      },
      {
        step: "Phase 2: Digging into the Pain",
        prompt: "Tell me about the most frustrating thing that happened during that process. Why was that so painful?"
      },
      {
        step: "Phase 3: Current Workarounds & Spend",
        prompt: "What tools or manual steps have you tried to solve this? How much time or money do you currently spend?"
      },
      {
        step: "Phase 4: Validation & Commitment",
        prompt: "If we had a solution ready in 2 weeks that eliminated that frustration, would you be open to testing a private beta?"
      }
    ]
  };

  const handleRerun = async () => {
    if (!activeProject) return;
    try {
      setRunningAgent(true);
      await api.runSingleAgent("customer", activeProject.id);
      window.location.reload();
    } catch (err) {
      console.error("Error running customer agent:", err);
    } finally {
      setRunningAgent(false);
    }
  };

  const copySurveyToClipboard = () => {
    const text = customer.surveyQuestions
      ?.map((q, i) => `${i + 1}. ${q.question}\nOptions: ${q.options.join(" | ")}`)
      .join("\n\n");
    navigator.clipboard.writeText(text);
    setCopiedSurvey(true);
    setTimeout(() => setCopiedSurvey(false), 2000);
  };

  const copyInterviewToClipboard = () => {
    const text = customer.interviewGuide
      ?.map((item, i) => `${item.step}:\n"${item.prompt}"`)
      .join("\n\n");
    navigator.clipboard.writeText(text);
    setCopiedInterview(true);
    setTimeout(() => setCopiedInterview(false), 2000);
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
      <div className="rounded-3xl bg-gradient-to-r from-amber-900 via-orange-900 to-slate-900 p-6 sm:p-8 text-white shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-amber-200 text-xs font-semibold border border-white/10">
            <Users className="w-3.5 h-3.5 text-amber-300" />
            <span>Customer Profiling Agent Report</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Customer Personas & Discovery Kit
          </h1>
          <p className="text-amber-100/90 text-sm leading-relaxed">
            Understand your target users' daily frustrations, purchasing triggers, and emotional motivations. Use our battle-tested discovery kit to conduct high-signal interviews.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <button
            onClick={handleRerun}
            disabled={runningAgent}
            className="px-5 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-amber-950 font-bold text-xs shadow-lg flex items-center justify-center gap-2 transition disabled:opacity-50"
          >
            {runningAgent ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin text-amber-950" />
                <span>Agent Profiling...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>Re-Profile Audience</span>
              </>
            )}
          </button>
          <button
            onClick={onOpenReport}
            className="px-4 py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold text-xs flex items-center justify-center gap-2 transition"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Download Kit</span>
          </button>
        </div>
      </div>

      {/* Target Audience Overview */}
      <div className="p-6 bg-white rounded-2xl border border-slate-200/80 shadow-sm space-y-3">
        <div className="flex items-center gap-2 text-slate-900 font-bold">
          <UserCheck className="w-5 h-5 text-amber-600" />
          <h2 className="text-base">Target Audience Core Definition</h2>
        </div>
        <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
          {customer.targetAudienceSummary}
        </p>
      </div>

      {/* Rich Customer Personas */}
      <div className="space-y-4">
        <div>
          <h2 className="text-base font-bold text-slate-900">Ideal Customer Personas (ICP)</h2>
          <p className="text-xs text-slate-500">Fleshed-out behavioral archetypes representing your primary buyer segments</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {customer.personas?.map((persona, idx) => (
            <div key={idx} className="p-6 bg-white rounded-2xl border border-slate-200/80 shadow-sm space-y-4">
              <div className="flex items-start justify-between border-b border-slate-100 pb-3">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-700 font-black text-lg flex items-center justify-center border border-amber-200">
                    {persona.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-sm sm:text-base">{persona.name}</h3>
                    <p className="text-xs text-slate-500">{persona.role} • Age: {persona.age}</p>
                  </div>
                </div>
                <span className="text-[10px] font-bold px-2 py-1 bg-amber-100 text-amber-800 rounded-lg">
                  Budget: {persona.budget}
                </span>
              </div>

              {/* Quote */}
              <blockquote className="p-3 bg-amber-50/40 rounded-xl border-l-4 border-amber-500 text-xs italic text-amber-950 font-medium">
                "{persona.quote}"
              </blockquote>

              {/* Pain points */}
              <div>
                <div className="text-xs font-bold text-slate-800 mb-1.5">Top Daily Frustrations:</div>
                <ul className="space-y-1 text-xs text-slate-600 list-disc list-inside">
                  {persona.painPoints?.map((pt, i) => (
                    <li key={i}>{pt}</li>
                  ))}
                </ul>
              </div>

              {/* Motivations */}
              <div className="pt-2 border-t border-slate-100">
                <div className="text-xs font-bold text-slate-800 mb-1.5">Key Buying Triggers & Motivations:</div>
                <ul className="space-y-1 text-xs text-emerald-800 list-disc list-inside font-medium">
                  {persona.motivations?.map((m, i) => (
                    <li key={i}>{m}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Discovery Kit: Quantitative Survey Generator & Qualitative Mom Test Guide */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Quantitative Survey */}
        <div className="p-6 bg-white rounded-2xl border border-slate-200/80 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div>
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-brand-600" /> Quantitative Survey Questions
              </h2>
              <p className="text-xs text-slate-500">Ready to copy into Google Forms or Typeform</p>
            </div>
            <button
              onClick={copySurveyToClipboard}
              className="text-xs px-2.5 py-1.5 border border-slate-200 hover:bg-slate-50 rounded-lg text-slate-700 font-semibold flex items-center gap-1.5 transition"
            >
              {copiedSurvey ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-slate-500" />
                  <span>Copy All</span>
                </>
              )}
            </button>
          </div>

          <div className="space-y-4">
            {customer.surveyQuestions?.map((q, idx) => (
              <div key={idx} className="p-4 bg-slate-50 rounded-xl border border-slate-200/80 space-y-2 text-xs">
                <div className="font-bold text-slate-900">
                  Question {idx + 1}: {q.question}
                </div>
                <div className="space-y-1 pl-2">
                  {q.options?.map((opt, i) => (
                    <div key={i} className="flex items-center gap-2 text-slate-600">
                      <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
                      <span>{opt}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Qualitative Mom Test Interview Script */}
        <div className="p-6 bg-white rounded-2xl border border-slate-200/80 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div>
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-accent-600" /> Qualitative Customer Interview Script
              </h2>
              <p className="text-xs text-slate-500">The Mom Test framework (never ask if they like your idea)</p>
            </div>
            <button
              onClick={copyInterviewToClipboard}
              className="text-xs px-2.5 py-1.5 border border-slate-200 hover:bg-slate-50 rounded-lg text-slate-700 font-semibold flex items-center gap-1.5 transition"
            >
              {copiedInterview ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-slate-500" />
                  <span>Copy Script</span>
                </>
              )}
            </button>
          </div>

          <div className="space-y-3">
            {customer.interviewGuide?.map((guide, idx) => (
              <div key={idx} className="p-3.5 bg-accent-50/40 rounded-xl border border-accent-200/70 space-y-1 text-xs">
                <div className="font-bold text-accent-950 uppercase tracking-wider text-[10px]">
                  {guide.step}
                </div>
                <p className="text-slate-800 font-medium italic">
                  "{guide.prompt}"
                </p>
              </div>
            ))}
          </div>

          <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-[11px] text-slate-600 leading-relaxed font-medium">
            💡 <strong>Founder Interview Rule:</strong> If they say "Oh that sounds cool!", that is a polite false positive. Ask: <em>"When was the last time you spent money to fix this?"</em> to uncover real purchasing intent.
          </div>
        </div>
      </div>
    </div>
  );
};
