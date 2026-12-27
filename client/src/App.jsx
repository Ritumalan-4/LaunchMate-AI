import React, { useState } from 'react';
import { useProject } from './context/ProjectContext';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { NewProjectModal } from './components/NewProjectModal';
import { ReportModal } from './components/ReportModal';
import { Dashboard } from './pages/Dashboard';
import { LearnAndGrow } from './pages/LearnAndGrow';
import { ValidateIdea } from './pages/ValidateIdea';
import { MarketResearch } from './pages/MarketResearch';
import { CompetitorAnalysis } from './pages/CompetitorAnalysis';
import { KnowYourCustomers } from './pages/KnowYourCustomers';
import { StartupRoadmap } from './pages/StartupRoadmap';
import { AssistantChat } from './pages/AssistantChat';
import { Loader2 } from 'lucide-react';

export default function App() {
  const { activeProject, loading } = useProject();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [isNewProjectModalOpen, setIsNewProjectModalOpen] = useState(false);
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);

  if (loading) {
    return (
      <div className="h-screen w-screen flex flex-col items-center justify-center bg-slate-50 text-slate-800 space-y-3">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-brand-600 to-accent-600 text-white flex items-center justify-center shadow-lg animate-pulse">
          <Loader2 className="w-6 h-6 animate-spin" />
        </div>
        <div className="text-sm font-bold text-slate-700">Loading LaunchMate AI...</div>
        <div className="text-xs text-slate-400">Initializing multi-agent orchestrator</div>
      </div>
    );
  }

  const renderActivePage = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <Dashboard
            onNavigateTab={setActiveTab}
            onOpenNewProject={() => setIsNewProjectModalOpen(true)}
            onOpenReport={() => setIsReportModalOpen(true)}
          />
        );
      case 'learn':
        return <LearnAndGrow />;
      case 'validate':
        return <ValidateIdea onOpenReport={() => setIsReportModalOpen(true)} />;
      case 'market':
        return <MarketResearch onOpenReport={() => setIsReportModalOpen(true)} />;
      case 'competitor':
        return <CompetitorAnalysis onOpenReport={() => setIsReportModalOpen(true)} />;
      case 'customers':
        return <KnowYourCustomers onOpenReport={() => setIsReportModalOpen(true)} />;
      case 'roadmap':
        return <StartupRoadmap onOpenReport={() => setIsReportModalOpen(true)} />;
      case 'chat':
        return <AssistantChat />;
      default:
        return (
          <Dashboard
            onNavigateTab={setActiveTab}
            onOpenNewProject={() => setIsNewProjectModalOpen(true)}
            onOpenReport={() => setIsReportModalOpen(true)}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      {/* Top Navigation Bar */}
      <Navbar
        onOpenNewProject={() => setIsNewProjectModalOpen(true)}
        onOpenReport={() => setIsReportModalOpen(true)}
        onToggleMobileSidebar={() => setIsMobileSidebarOpen(!isMobileSidebarOpen)}
      />

      {/* Main Container with Sidebar + Content */}
      <div className="flex-1 flex">
        {/* Sidebar */}
        <Sidebar
          activeTab={activeTab}
          onSelectTab={setActiveTab}
          isMobileOpen={isMobileSidebarOpen}
          onCloseMobile={() => setIsMobileSidebarOpen(false)}
        />

        {/* Dynamic Main Workspace Canvas */}
        <main className="flex-1 overflow-x-hidden overflow-y-auto pb-12">
          {renderActivePage()}
        </main>
      </div>

      {/* Modals */}
      <NewProjectModal
        isOpen={isNewProjectModalOpen}
        onClose={() => setIsNewProjectModalOpen(false)}
        onProjectCreated={() => setActiveTab('dashboard')}
      />

      <ReportModal
        isOpen={isReportModalOpen}
        onClose={() => setIsReportModalOpen(false)}
        project={activeProject}
      />
    </div>
  );
}
