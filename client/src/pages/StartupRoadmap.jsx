import React, { useState } from 'react';
import {
  Compass,
  CheckCircle2,
  Circle,
  Plus,
  Sparkles,
  Loader2,
  FileText,
  DollarSign,
  TrendingUp,
  Clock,
  Layers,
  Flag,
  ArrowRight
} from 'lucide-react';
import { useProject } from '../context/ProjectContext';
import { api } from '../services/api';
import confetti from 'canvas-confetti';

export const StartupRoadmap = ({ onOpenReport }) => {
  const { activeProject, toggleTask, addCustomTask } = useProject();
  const [runningAgent, setRunningAgent] = useState(false);
  const [newTaskTitle, setNewTaskTitle] = useState("");
  const [newTaskPhase, setNewTaskPhase] = useState("phase_1");
  const [newTaskPriority, setNewTaskPriority] = useState("High");
  const [showAddModal, setShowAddModal] = useState(false);

  const analysis = activeProject?.analysis || {};
  const roadmap = analysis.startupRoadmap || {
    currentPhase: 1,
    phases: [
      {
        id: "phase_1",
        title: "Phase 1: Problem Verification & Customer Discovery",
        duration: "Weeks 1 - 2",
        status: "in_progress",
        milestone: "15 Problem Discovery Interviews Completed",
        tasks: [
          { id: "t1", title: "Conduct 15 customer discovery interviews using The Mom Test format", completed: true, priority: "High" },
          { id: "t2", title: "Map competitor pricing and identify 2 unserved market gaps", completed: true, priority: "High" },
          { id: "t3", title: "Draft 1-sentence value proposition and test with 5 target prospects", completed: false, priority: "Medium" }
        ]
      },
      {
        id: "phase_2",
        title: "Phase 2: Lean MVP Prototyping & Smoke Testing",
        duration: "Weeks 3 - 5",
        status: "upcoming",
        milestone: "50 Waitlist Signups or 5 Signed Letters of Intent",
        tasks: [
          { id: "t4", title: "Build single-page waitlist landing page highlighting core benefit", completed: false, priority: "High" },
          { id: "t5", title: "Manually deliver the solution for 3 beta users (Concierge MVP)", completed: false, priority: "Urgent" },
          { id: "t6", title: "Calculate customer payback period and refine unit economics", completed: false, priority: "Medium" }
        ]
      },
      {
        id: "phase_3",
        title: "Phase 3: Beta Cohort & Retention Optimization",
        duration: "Weeks 6 - 8",
        status: "upcoming",
        milestone: "5 Paying Beta Customers Achieving Their 'Aha' Moment",
        tasks: [
          { id: "t7", title: "White-glove onboard first 5 paid users with live screenshare", completed: false, priority: "High" },
          { id: "t8", title: "Collect 2 glowing case studies and video testimonials", completed: false, priority: "High" },
          { id: "t9", title: "Implement automated feedback loop for weekly active users", completed: false, priority: "Medium" }
        ]
      },
      {
        id: "phase_4",
        title: "Phase 4: Commercial Scale & First 100 Customers",
        duration: "Weeks 9 - 12",
        status: "upcoming",
        milestone: "$2,000 Monthly Recurring Revenue (MRR)",
        tasks: [
          { id: "t10", title: "Launch on Product Hunt, Hacker News, and targeted niche subreddits", completed: false, priority: "High" },
          { id: "t11", title: "Publish 4 bottom-of-funnel comparison guides targeting high-intent search", completed: false, priority: "Medium" },
          { id: "t12", title: "Set up customer referral incentives to trigger viral growth loop", completed: false, priority: "Low" }
        ]
      }
    ],
    businessModel: {
      valueProposition: activeProject?.uniqueValue || "Solve the critical operational bottlenecks with 10x faster setup and modern usability.",
      revenueStreams: [
        activeProject?.monetization || "Tiered monthly SaaS subscription ($29 / $79 / $199 per month)",
        "Annual upfront prepayment with 20% discount",
        "High-touch custom setup & migration fee"
      ],
      costDrivers: [
        "Cloud hosting, AI token inference, and third-party APIs",
        "Customer acquisition experiments and targeted community outreach",
        "Payment processing fees (Stripe 2.9% + 30¢)"
      ],
      channels: [
        "Direct founder-led outbound (LinkedIn / niche communities)",
        "Bottom-of-funnel programmatic SEO articles",
        "Strategic affiliate partnerships"
      ]
    }
  };

  const handleTaskToggle = async (taskId) => {
    await toggleTask(taskId);
    confetti({
      particleCount: 40,
      spread: 50,
      origin: { y: 0.7 }
    });
  };

  const handleCreateTask = async (e) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;
    await addCustomTask(newTaskPhase, newTaskTitle.trim(), newTaskPriority);
    setNewTaskTitle("");
    setShowAddModal(false);
  };

  const handleRerun = async () => {
    if (!activeProject) return;
    try {
      setRunningAgent(true);
      await api.runSingleAgent("strategy", activeProject.id);
      window.location.reload();
    } catch (err) {
      console.error("Error running strategy agent:", err);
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

  // Calculate total completed tasks
  let allTasks = [];
  roadmap.phases?.forEach(p => {
    if (p.tasks) allTasks = allTasks.concat(p.tasks);
  });
  const completedCount = allTasks.filter(t => t.completed).length;
  const totalCount = allTasks.length;
  const progressPercent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-8 max-w-7xl mx-auto animate-fadeIn">
      {/* Top Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-rose-900 via-red-900 to-slate-900 p-6 sm:p-8 text-white shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-rose-200 text-xs font-semibold border border-white/10">
            <Compass className="w-3.5 h-3.5 text-rose-300" />
            <span>Startup Strategy Agent Blueprint</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            12-Week Execution Roadmap & Lean Canvas
          </h1>
          <p className="text-rose-100/90 text-sm leading-relaxed">
            Your step-by-step phased trajectory from customer interviews to your first 100 paying customers, complete with actionable weekly milestones.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <button
            onClick={handleRerun}
            disabled={runningAgent}
            className="px-5 py-3 rounded-xl bg-rose-400 hover:bg-rose-300 text-rose-950 font-bold text-xs shadow-lg flex items-center justify-center gap-2 transition disabled:opacity-50"
          >
            {runningAgent ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin text-rose-950" />
                <span>Re-Strategizing...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>Re-Generate Roadmap</span>
              </>
            )}
          </button>
          <button
            onClick={onOpenReport}
            className="px-4 py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold text-xs flex items-center justify-center gap-2 transition"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Export Roadmap</span>
          </button>
        </div>
      </div>

      {/* Progress Counter Card */}
      <div className="p-6 bg-white rounded-2xl border border-slate-200/80 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Roadmap Execution Progress
          </div>
          <div className="text-2xl font-black text-slate-900 mt-1">
            {completedCount} of {totalCount} Tasks Completed ({progressPercent}%)
          </div>
        </div>

        <div className="flex items-center gap-3 w-full sm:w-72">
          <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden">
            <div
              className="bg-gradient-to-r from-rose-600 to-brand-600 h-full rounded-full transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <button
            onClick={() => setShowAddModal(true)}
            className="px-3.5 py-2 bg-brand-50 hover:bg-brand-100 text-brand-700 font-bold text-xs rounded-xl flex items-center gap-1.5 flex-shrink-0 transition"
          >
            <Plus className="w-4 h-4" />
            <span>Add Task</span>
          </button>
        </div>
      </div>

      {/* Phased Roadmap Timeline */}
      <div className="space-y-6">
        <div>
          <h2 className="text-lg font-bold text-slate-900">Execution Timeline & Milestones</h2>
          <p className="text-xs text-slate-500">Check off tasks as you validate your business in the real world</p>
        </div>

        <div className="space-y-4">
          {roadmap.phases?.map((phase, pidx) => (
            <div
              key={phase.id || pidx}
              className="p-6 bg-white rounded-2xl border border-slate-200/80 shadow-sm space-y-4 hover:border-brand-200 transition"
            >
              {/* Phase Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-rose-50 text-rose-700 font-black text-sm flex items-center justify-center border border-rose-200">
                    {pidx + 1}
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-sm sm:text-base">{phase.title}</h3>
                    <div className="text-xs text-slate-500 font-medium">
                      🎯 Key Milestone: <strong className="text-slate-800">{phase.milestone}</strong>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs px-2.5 py-1 bg-slate-100 text-slate-700 rounded-lg font-semibold flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-slate-500" />
                    <span>{phase.duration}</span>
                  </span>
                  <span className={`text-[10px] px-2 py-0.5 rounded font-bold uppercase ${
                    phase.status === 'completed'
                      ? 'bg-emerald-100 text-emerald-800'
                      : phase.status === 'in_progress'
                      ? 'bg-rose-100 text-rose-800'
                      : 'bg-slate-100 text-slate-600'
                  }`}>
                    {phase.status ? phase.status.replace('_', ' ') : 'upcoming'}
                  </span>
                </div>
              </div>

              {/* Tasks List */}
              <div className="space-y-2">
                {phase.tasks?.map((task) => (
                  <div
                    key={task.id}
                    onClick={() => handleTaskToggle(task.id)}
                    className={`p-3 rounded-xl border flex items-center justify-between cursor-pointer transition text-xs ${
                      task.completed
                        ? 'bg-slate-50/70 border-slate-200 text-slate-400'
                        : 'bg-white border-slate-200 hover:border-brand-300 hover:bg-brand-50/20 text-slate-800 font-medium'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      {task.completed ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 fill-emerald-100 flex-shrink-0" />
                      ) : (
                        <Circle className="w-4 h-4 text-slate-300 flex-shrink-0" />
                      )}
                      <span className={task.completed ? 'line-through text-slate-400' : ''}>
                        {task.title}
                      </span>
                    </div>

                    <span className={`text-[10px] px-2 py-0.5 rounded font-bold uppercase ${
                      task.priority === 'Urgent'
                        ? 'bg-red-100 text-red-700'
                        : task.priority === 'High'
                        ? 'bg-amber-100 text-amber-700'
                        : 'bg-slate-100 text-slate-600'
                    }`}>
                      {task.priority || 'Medium'}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lean Business Model Canvas */}
      <div className="p-6 bg-white rounded-2xl border border-slate-200/80 shadow-sm space-y-4">
        <div>
          <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <Layers className="w-5 h-5 text-brand-600" /> Lean Business Model Canvas Summary
          </h2>
          <p className="text-xs text-slate-500">Core economic and operational mechanics powering this startup idea</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
          {/* Box 1: Value Proposition */}
          <div className="p-4 rounded-xl border border-brand-200 bg-brand-50/40 space-y-2">
            <div className="font-bold text-brand-900 uppercase tracking-wider text-[10px]">
              Core Value Proposition
            </div>
            <p className="text-slate-800 font-medium leading-relaxed">
              {roadmap.businessModel?.valueProposition || activeProject.uniqueValue || "High-efficiency solution with 10x faster setup."}
            </p>
          </div>

          {/* Box 2: Revenue Streams */}
          <div className="p-4 rounded-xl border border-emerald-200 bg-emerald-50/40 space-y-2">
            <div className="font-bold text-emerald-900 uppercase tracking-wider text-[10px]">
              Revenue Streams
            </div>
            <ul className="space-y-1 list-disc list-inside text-slate-800 font-medium">
              {roadmap.businessModel?.revenueStreams?.map((rev, i) => (
                <li key={i}>{rev}</li>
              ))}
            </ul>
          </div>

          {/* Box 3: Cost Drivers */}
          <div className="p-4 rounded-xl border border-rose-200 bg-rose-50/40 space-y-2">
            <div className="font-bold text-rose-900 uppercase tracking-wider text-[10px]">
              Key Cost Drivers
            </div>
            <ul className="space-y-1 list-disc list-inside text-slate-800 font-medium">
              {roadmap.businessModel?.costDrivers?.map((cost, i) => (
                <li key={i}>{cost}</li>
              ))}
            </ul>
          </div>

          {/* Box 4: Channels */}
          <div className="p-4 rounded-xl border border-accent-200 bg-accent-50/40 space-y-2">
            <div className="font-bold text-accent-900 uppercase tracking-wider text-[10px]">
              Distribution Channels
            </div>
            <ul className="space-y-1 list-disc list-inside text-slate-800 font-medium">
              {roadmap.businessModel?.channels?.map((ch, i) => (
                <li key={i}>{ch}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Add Custom Task Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full border border-slate-200 p-6 space-y-4">
            <h3 className="font-bold text-slate-900 text-base">Add Custom Execution Task</h3>
            <form onSubmit={handleCreateTask} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Task Description</label>
                <input
                  type="text"
                  placeholder="e.g. Schedule 5 demo calls with local operators"
                  value={newTaskTitle}
                  onChange={e => setNewTaskTitle(e.target.value)}
                  className="w-full px-3 py-2 border rounded-xl outline-none focus:ring-2 focus:ring-brand-500"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Assign to Phase</label>
                <select
                  value={newTaskPhase}
                  onChange={e => setNewTaskPhase(e.target.value)}
                  className="w-full px-3 py-2 border rounded-xl outline-none bg-white"
                >
                  {roadmap.phases?.map((p, i) => (
                    <option key={p.id || i} value={p.id || `phase_${i + 1}`}>
                      {p.title}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Priority</label>
                <select
                  value={newTaskPriority}
                  onChange={e => setNewTaskPriority(e.target.value)}
                  className="w-full px-3 py-2 border rounded-xl outline-none bg-white"
                >
                  <option value="Urgent">Urgent</option>
                  <option value="High">High</option>
                  <option value="Medium">Medium</option>
                  <option value="Low">Low</option>
                </select>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-3 py-1.5 border rounded-lg text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-brand-600 hover:bg-brand-700 text-white rounded-lg font-bold"
                >
                  Add Task
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
