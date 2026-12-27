import React, { useState } from 'react';
import { X, Lightbulb, Sparkles, ArrowRight, Loader2 } from 'lucide-react';
import { useProject } from '../context/ProjectContext';

const INDUSTRIES = [
  "B2B SaaS / Productivity",
  "Consumer App / Social",
  "Sustainable Packaging / CleanTech",
  "Health & Wellness / BioTech",
  "EdTech / Future of Work",
  "FinTech & Commerce",
  "E-Commerce & D2C",
  "AI Tools & Automation"
];

export const NewProjectModal = ({ isOpen, onClose, onProjectCreated }) => {
  const { createNewProject, runProjectAnalysis } = useProject();
  const [formData, setFormData] = useState({
    title: "",
    tagline: "",
    industry: "B2B SaaS / Productivity",
    targetAudience: "",
    problem: "",
    solution: "",
    uniqueValue: "",
    monetization: ""
  });
  const [autoAnalyze, setAutoAnalyze] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title.trim() || !formData.problem.trim() || !formData.solution.trim()) {
      setError("Please fill in Idea Name, Problem, and Solution to continue.");
      return;
    }

    try {
      setSubmitting(true);
      setError("");
      const created = await createNewProject(formData);
      if (autoAnalyze && created?.id) {
        await runProjectAnalysis(created.id);
      }
      if (onProjectCreated) onProjectCreated(created);
      onClose();
    } catch (err) {
      setError(err.message || "Failed to create project");
    } finally {
      setSubmitting(false);
    }
  };

  const fillExample = () => {
    setFormData({
      title: "SkillBridge AI",
      tagline: "Micro-Mentorship and Real-World Code Reviews for College Engineers",
      industry: "EdTech / Future of Work",
      targetAudience: "Computer science university students and early-career software developers",
      problem: "College CS curriculum is 90% theory. Students graduate without knowing how to write production code, git workflows, or pass tech interviews, resulting in 8+ months of rejection emails.",
      solution: "An AI-powered mentorship platform where students build real-world micro-apps, receive automated AI architectural reviews, and get paired with senior FAANG engineers for 15-minute mock interview calibrations.",
      uniqueValue: "Real-time production code review loop + direct referral pipeline to partnering tech companies.",
      monetization: "$29/month student membership or $399 one-time career accelerator bundle."
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full border border-slate-100 overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between bg-gradient-to-r from-brand-50 to-accent-50/50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-600 to-accent-600 text-white flex items-center justify-center shadow-md">
              <Lightbulb className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">Add New Startup Idea</h2>
              <p className="text-xs text-slate-500">Provide details for the 6 AI agents to analyze and validate</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={fillExample}
              className="text-xs px-2.5 py-1 bg-white hover:bg-slate-50 text-brand-600 border border-brand-200 rounded-lg font-medium transition"
            >
              Fill Example
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-4 text-sm">
          {error && (
            <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs font-medium">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Idea Name / Working Title <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                placeholder="e.g. EcoPack, SkillBridge"
                value={formData.title}
                onChange={e => setFormData({ ...formData, title: e.target.value })}
                className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Industry / Category
              </label>
              <select
                value={formData.industry}
                onChange={e => setFormData({ ...formData, industry: e.target.value })}
                className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none bg-white transition"
              >
                {INDUSTRIES.map(ind => (
                  <option key={ind} value={ind}>{ind}</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              One-Line Elevator Pitch (Tagline)
            </label>
            <input
              type="text"
              placeholder="e.g. The modern collaborative Figma for hardware engineering teams"
              value={formData.tagline}
              onChange={e => setFormData({ ...formData, tagline: e.target.value })}
              className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition"
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              Target Customer Segment <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              placeholder="e.g. Independent marketing agencies, college students, cloud kitchen managers"
              value={formData.targetAudience}
              onChange={e => setFormData({ ...formData, targetAudience: e.target.value })}
              className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition"
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              Problem You Are Solving <span className="text-red-500">*</span>
            </label>
            <textarea
              rows={3}
              placeholder="What painful friction, high cost, or delay does your target customer suffer from today?"
              value={formData.problem}
              onChange={e => setFormData({ ...formData, problem: e.target.value })}
              className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition resize-none"
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              Proposed Solution & Core Features <span className="text-red-500">*</span>
            </label>
            <textarea
              rows={3}
              placeholder="How does your product solve this headache 10x better, faster, or cheaper?"
              value={formData.solution}
              onChange={e => setFormData({ ...formData, solution: e.target.value })}
              className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition resize-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Unique Advantage / Moat
              </label>
              <input
                type="text"
                placeholder="e.g. Proprietary data loops, 3x faster setup"
                value={formData.uniqueValue}
                onChange={e => setFormData({ ...formData, uniqueValue: e.target.value })}
                className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Monetization Model
              </label>
              <input
                type="text"
                placeholder="e.g. $49/mo SaaS, 2% transaction fee"
                value={formData.monetization}
                onChange={e => setFormData({ ...formData, monetization: e.target.value })}
                className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition"
              />
            </div>
          </div>

          <div className="pt-2 flex items-center justify-between border-t border-slate-100">
            <label className="flex items-center gap-2 text-xs font-medium text-slate-600 cursor-pointer">
              <input
                type="checkbox"
                checked={autoAnalyze}
                onChange={e => setAutoAnalyze(e.target.checked)}
                className="w-4 h-4 text-brand-600 rounded focus:ring-brand-500 border-slate-300"
              />
              <span>Trigger Multi-Agent AI Orchestration immediately</span>
            </label>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 border border-slate-200 text-slate-600 rounded-xl hover:bg-slate-50 font-medium transition"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="px-5 py-2 bg-gradient-to-r from-brand-600 to-accent-600 hover:from-brand-700 hover:to-accent-700 text-white rounded-xl font-medium shadow-md flex items-center gap-2 transition disabled:opacity-50"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Analyzing with 6 Agents...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>Create & Launch Idea</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
