import React, { createContext, useContext, useState, useEffect } from 'react';
import { api } from '../services/api';

const ProjectContext = createContext();

export const ProjectProvider = ({ children }) => {
  const [projects, setProjects] = useState([]);
  const [activeProjectId, setActiveProjectId] = useState(null);
  const [learningProgress, setLearningProgress] = useState({
    completedLessons: [],
    quizScores: {},
    streakDays: 3,
    xpPoints: 200
  });
  const [systemHealth, setSystemHealth] = useState({
    isDemoMode: true,
    aiEngine: "High-Fidelity Demo Simulation Engine"
  });
  const [loading, setLoading] = useState(true);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisStep, setAnalysisStep] = useState("");

  const activeProject = projects.find(p => p.id === activeProjectId) || projects[0] || null;

  const loadInitialData = async () => {
    try {
      setLoading(true);
      const [projRes, learnRes, healthRes] = await Promise.allSettled([
        api.getProjects(),
        api.getLearningProgress(),
        api.getHealth()
      ]);

      if (projRes.status === 'fulfilled' && projRes.value?.projects) {
        setProjects(projRes.value.projects);
        if (projRes.value.projects.length > 0 && !activeProjectId) {
          setActiveProjectId(projRes.value.projects[0].id);
        }
      }

      if (learnRes.status === 'fulfilled' && learnRes.value?.progress) {
        setLearningProgress(learnRes.value.progress);
      }

      if (healthRes.status === 'fulfilled' && healthRes.value) {
        setSystemHealth(healthRes.value);
      }
    } catch (err) {
      console.error("Failed to load initial project data:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadInitialData();
  }, []);

  const selectProject = (id) => {
    setActiveProjectId(id);
  };

  const createNewProject = async (data) => {
    try {
      const res = await api.createProject(data);
      if (res.success && res.project) {
        setProjects(prev => [res.project, ...prev]);
        setActiveProjectId(res.project.id);
        return res.project;
      }
    } catch (err) {
      console.error("Create project error:", err);
      throw err;
    }
  };

  const runProjectAnalysis = async (projectId) => {
    const targetId = projectId || activeProject?.id;
    if (!targetId) return;

    try {
      setIsAnalyzing(true);
      setAnalysisStep("AI Orchestrator deploying 6 specialized agents...");
      
      const stepTimer1 = setTimeout(() => setAnalysisStep("Market Research Agent calculating TAM/SAM/SOM..."), 900);
      const stepTimer2 = setTimeout(() => setAnalysisStep("Competitor Agent analyzing strengths, pricing & white spaces..."), 1800);
      const stepTimer3 = setTimeout(() => setAnalysisStep("Customer Profiling Agent constructing buyer personas & interview scripts..."), 2700);
      const stepTimer4 = setTimeout(() => setAnalysisStep("Idea Validation Agent scoring Desirability, Feasibility, Viability..."), 3600);
      const stepTimer5 = setTimeout(() => setAnalysisStep("Startup Strategy Agent assembling 4-phase execution roadmap..."), 4500);

      const res = await api.analyzeProject(targetId);

      clearTimeout(stepTimer1);
      clearTimeout(stepTimer2);
      clearTimeout(stepTimer3);
      clearTimeout(stepTimer4);
      clearTimeout(stepTimer5);

      if (res.success && res.project) {
        setProjects(prev => prev.map(p => p.id === targetId ? res.project : p));
        return res.project;
      }
    } catch (err) {
      console.error("Error analyzing project:", err);
      throw err;
    } finally {
      setIsAnalyzing(false);
      setAnalysisStep("");
    }
  };

  const toggleTask = async (taskId) => {
    if (!activeProject) return;
    try {
      const res = await api.toggleTask(activeProject.id, taskId);
      if (res.success && res.project) {
        setProjects(prev => prev.map(p => p.id === activeProject.id ? res.project : p));
      }
    } catch (err) {
      console.error("Error toggling task:", err);
    }
  };

  const addCustomTask = async (phaseId, title, priority) => {
    if (!activeProject) return;
    try {
      const res = await api.addTask(activeProject.id, { phaseId, title, priority });
      if (res.success && res.project) {
        setProjects(prev => prev.map(p => p.id === activeProject.id ? res.project : p));
      }
    } catch (err) {
      console.error("Error adding task:", err);
    }
  };

  const refreshLearning = async () => {
    try {
      const res = await api.getLearningProgress();
      if (res.success && res.progress) {
        setLearningProgress(res.progress);
      }
    } catch (err) {
      console.error("Error refreshing learning:", err);
    }
  };

  return (
    <ProjectContext.Provider
      value={{
        projects,
        activeProject,
        selectProject,
        createNewProject,
        runProjectAnalysis,
        toggleTask,
        addCustomTask,
        learningProgress,
        refreshLearning,
        systemHealth,
        loading,
        isAnalyzing,
        analysisStep
      }}
    >
      {children}
    </ProjectContext.Provider>
  );
};

export const useProject = () => useContext(ProjectContext);
