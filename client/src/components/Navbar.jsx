import React, { useState } from 'react';
import {
  Rocket,
  ChevronDown,
  Plus,
  FileText,
  Flame,
  Award,
  Menu,
  Sparkles,
  Check
} from 'lucide-react';
import { useProject } from '../context/ProjectContext';
import { DemoNoticeBadge } from './DemoNoticeBadge';

export const Navbar = ({ onOpenNewProject, onOpenReport, onToggleMobileSidebar }) => {
  const { projects, activeProject, selectProject, learningProgress, systemHealth } = useProject();
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 h-16 bg-white/95 backdrop-blur-md border-b border-slate-200/80 px-4 sm:px-6 flex items-center justify-between transition-all">
      {/* Left: Brand Logo & Mobile Sidebar Trigger */}
      <div className="flex items-center gap-3">
        <button
          onClick={onToggleMobileSidebar}
          className="lg:hidden p-2 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-lg transition"
          aria-label="Toggle Navigation"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-brand-600 to-accent-600 text-white flex items-center justify-center shadow-md shadow-brand-500/20">
            <Rocket className="w-5 h-5" />
          </div>
          <div className="hidden sm:block">
            <div className="flex items-center gap-1.5 font-black text-lg tracking-tight bg-gradient-to-r from-brand-900 via-brand-700 to-accent-600 bg-clip-text text-transparent">
              LaunchMate <span className="text-xs px-1.5 py-0.5 rounded bg-brand-100 text-brand-700 font-bold uppercase">AI</span>
            </div>
            <div className="text-[10px] text-slate-600 font-medium tracking-tight -mt-0.5">
              Multi-Agent Startup Co-Pilot
            </div>
          </div>
        </div>

        {/* Project Selector Dropdown */}
        <div className="relative ml-2 sm:ml-4">
          <button
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="flex items-center gap-2 px-3 py-1.5 bg-slate-100/90 hover:bg-slate-200/80 border border-slate-200 rounded-xl text-xs font-semibold text-slate-700 transition"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span className="max-w-[130px] sm:max-w-[180px] truncate text-slate-900">
              {activeProject ? activeProject.title : "No Idea Selected"}
            </span>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
          </button>

          {dropdownOpen && (
            <div
              className="absolute left-0 mt-2 w-72 bg-white rounded-2xl shadow-xl border border-slate-200/80 py-2 z-40 animate-fadeIn"
              onMouseLeave={() => setDropdownOpen(false)}
            >
              <div className="px-3.5 py-2 text-[11px] font-bold uppercase text-slate-600 tracking-wider">
                Your Startup Projects
              </div>
              <div className="max-h-60 overflow-y-auto space-y-1 px-1.5">
                {projects.map((proj) => {
                  const isSelected = activeProject?.id === proj.id;
                  return (
                    <button
                      key={proj.id}
                      onClick={() => {
                        selectProject(proj.id);
                        setDropdownOpen(false);
                      }}
                      className={`w-full text-left px-3 py-2 rounded-xl text-xs transition flex items-center justify-between ${
                        isSelected
                          ? "bg-brand-50 text-brand-900 font-bold"
                          : "text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      <div className="truncate mr-2">
                        <div className="truncate font-semibold">{proj.title}</div>
                        <div className="text-[10px] text-slate-600 truncate font-normal">{proj.industry}</div>
                      </div>
                      {isSelected ? (
                        <Check className="w-4 h-4 text-brand-600 flex-shrink-0" />
                      ) : (
                        <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 font-medium">
                          {proj.validationScore ? `${proj.validationScore}/100` : "Draft"}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="pt-2 mt-1 border-t border-slate-100 px-2">
                <button
                  onClick={() => {
                    setDropdownOpen(false);
                    onOpenNewProject();
                  }}
                  className="w-full flex items-center justify-center gap-1.5 px-3 py-2 bg-gradient-to-r from-brand-600 to-accent-600 hover:from-brand-700 hover:to-accent-700 text-white rounded-xl text-xs font-semibold shadow-sm transition"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>New Startup Idea</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Demo Notice Badge */}
        <div className="hidden md:block">
          <DemoNoticeBadge isDemoMode={systemHealth.isDemoMode} />
        </div>

        {/* Streak & XP Counters */}
        <div className="hidden sm:flex items-center gap-2 bg-slate-100/80 px-2.5 py-1 rounded-xl text-xs border border-slate-200/60 font-semibold text-slate-700">
          <div className="flex items-center gap-1 text-amber-600" title="Daily Learning Streak">
            <Flame className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
            <span>{learningProgress.streakDays || 1}d</span>
          </div>
          <span className="text-slate-300">|</span>
          <div className="flex items-center gap-1 text-brand-600" title="Founder XP Earned">
            <Award className="w-3.5 h-3.5 text-brand-600" />
            <span>{learningProgress.xpPoints || 150} XP</span>
          </div>
        </div>

        {/* Export Report Button */}
        <button
          onClick={onOpenReport}
          className="px-3 py-1.5 border border-slate-200 hover:border-brand-300 bg-white hover:bg-brand-50/50 text-slate-700 hover:text-brand-700 rounded-xl text-xs font-semibold flex items-center gap-1.5 shadow-sm transition"
          title="Generate Executive Startup Dossier"
        >
          <FileText className="w-3.5 h-3.5 text-brand-600" />
          <span className="hidden md:inline">Export Report</span>
        </button>

        {/* Quick Launch / Create Idea Button */}
        <button
          onClick={onOpenNewProject}
          className="px-3.5 py-1.5 bg-gradient-to-r from-brand-600 to-accent-600 hover:from-brand-700 hover:to-accent-700 text-white rounded-xl text-xs font-semibold shadow-sm shadow-brand-500/20 flex items-center gap-1.5 transition"
        >
          <Plus className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">New Idea</span>
        </button>
      </div>
    </header>
  );
};
