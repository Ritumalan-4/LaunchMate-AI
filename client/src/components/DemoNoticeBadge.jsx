import React from 'react';
import { Sparkles, Info, ShieldCheck } from 'lucide-react';

export const DemoNoticeBadge = ({ isDemoMode }) => {
  if (!isDemoMode) {
    return (
      <div className="flex items-center gap-1.5 px-3 py-1 bg-emerald-50 text-emerald-700 border border-emerald-200/80 rounded-full text-xs font-medium">
        <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
        <span>Live Gemini API Connected</span>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2 px-3 py-1 bg-amber-50 text-amber-800 border border-amber-200/80 rounded-full text-xs font-medium shadow-sm">
      <Sparkles className="w-3.5 h-3.5 text-amber-600 animate-pulse" />
      <span>Demo Simulation Mode</span>
      <span className="hidden sm:inline text-amber-600/70 border-l border-amber-300 pl-1.5">
        Assumptions & findings clearly demarcated
      </span>
    </div>
  );
};
