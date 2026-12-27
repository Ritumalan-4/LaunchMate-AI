import React from 'react';
import {
  LayoutDashboard,
  GraduationCap,
  Sparkles,
  TrendingUp,
  Target,
  Users,
  Compass,
  BotMessageSquare,
  ChevronRight,
  ShieldCheck,
  Zap,
  Loader2
} from 'lucide-react';
import { useProject } from '../context/ProjectContext';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, badge: null },
  { id: 'learn', label: 'Learn & Grow', icon: GraduationCap, badge: 'Edu' },
  { id: 'validate', label: 'Validate My Idea', icon: Sparkles, badge: 'Core' },
  { id: 'market', label: 'Market Research', icon: TrendingUp, badge: null },
  { id: 'competitor', label: 'Competitor Analysis', icon: Target, badge: null },
  { id: 'customers', label: 'Know Your Customers', icon: Users, badge: null },
  { id: 'roadmap', label: 'My Startup Roadmap', icon: Compass, badge: 'Plan' },
  { id: 'chat', label: 'AI Startup Assistant', icon: BotMessageSquare, badge: '6 AI' }
];

export const Sidebar = ({ activeTab, onSelectTab, isMobileOpen, onCloseMobile }) => {
  const { activeProject, runProjectAnalysis, isAnalyzing } = useProject();

  const handleNavClick = (id) => {
    onSelectTab(id);
    if (onCloseMobile) onCloseMobile();
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/50 backdrop-blur-sm lg:hidden"
          onClick={onCloseMobile}
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed lg:sticky top-16 z-40 h-[calc(100vh-4rem)] w-64 bg-white border-r border-slate-200/80 flex flex-col justify-between transition-transform duration-200 ease-in-out ${
          isMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Navigation List */}
        <div className="p-3.5 space-y-1 overflow-y-auto">
          <div className="px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-600">
            Platform Modules
          </div>

          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;

            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-brand-600 to-accent-600 text-white shadow-md shadow-brand-500/20'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/80'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-400 group-hover:text-slate-600'}`} />
                  <span>{item.label}</span>
                </div>

                <div className="flex items-center gap-1.5">
                  {item.badge && (
                    <span
                      className={`text-[10px] px-1.5 py-0.5 rounded font-bold uppercase ${
                        isActive
                          ? 'bg-white/20 text-white'
                          : 'bg-brand-50 text-brand-700 border border-brand-100'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                  {isActive && <ChevronRight className="w-3.5 h-3.5 text-white/80" />}
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Project Mini Card & Quick Audit Button */}
        <div className="p-3.5 border-t border-slate-100 bg-slate-50/70">
          {activeProject ? (
            <div className="p-3 bg-white rounded-xl border border-slate-200/90 shadow-sm space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase font-bold text-slate-600 tracking-wider">
                  Active Idea
                </span>
                <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">
                  {activeProject.stage || "In Review"}
                </span>
              </div>

              <div className="truncate">
                <div className="font-bold text-xs text-slate-900 truncate">
                  {activeProject.title}
                </div>
                <div className="text-[11px] text-slate-600 truncate">
                  {activeProject.industry}
                </div>
              </div>

              {/* Score Gauges */}
              <div className="grid grid-cols-2 gap-2 pt-1 border-t border-slate-100 text-center">
                <div className="p-1.5 bg-brand-50/60 rounded-lg">
                  <div className="text-xs font-black text-brand-700">
                    {activeProject.validationScore ? `${activeProject.validationScore}/100` : "Pending"}
                  </div>
                  <div className="text-[9px] uppercase font-semibold text-slate-600">Validation</div>
                </div>
                <div className="p-1.5 bg-accent-50/60 rounded-lg">
                  <div className="text-xs font-black text-accent-700">
                    {activeProject.readinessScore || 70}%
                  </div>
                  <div className="text-[9px] uppercase font-semibold text-slate-600">Readiness</div>
                </div>
              </div>

              {/* Re-run Multi-agent orchestration */}
              <button
                onClick={() => runProjectAnalysis(activeProject.id)}
                disabled={isAnalyzing}
                className="w-full mt-1 flex items-center justify-center gap-1.5 py-2 px-2.5 bg-brand-50 hover:bg-brand-100 text-brand-700 hover:text-brand-800 rounded-lg text-xs font-bold transition disabled:opacity-50"
              >
                {isAnalyzing ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span>Orchestrating...</span>
                  </>
                ) : (
                  <>
                    <Zap className="w-3.5 h-3.5 text-brand-600" />
                    <span>Run 6-Agent Audit</span>
                  </>
                )}
              </button>
            </div>
          ) : (
            <div className="text-center p-3 text-xs text-slate-400">
              No startup idea selected.
            </div>
          )}
        </div>
      </aside>
    </>
  );
};
