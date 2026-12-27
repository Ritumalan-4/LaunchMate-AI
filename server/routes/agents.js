import express from 'express';
import { AGENT_ROSTER } from '../services/orchestrator.js';
import { runLearningAgent } from '../agents/learningAgent.js';
import { runMarketResearchAgent } from '../agents/marketResearchAgent.js';
import { runCompetitorAgent } from '../agents/competitorAgent.js';
import { runCustomerAgent } from '../agents/customerAgent.js';
import { runValidationAgent } from '../agents/validationAgent.js';
import { runStrategyAgent } from '../agents/strategyAgent.js';
import { getProjectById, updateProject } from '../services/storage.js';

const router = express.Router();

// List agent roster
router.get('/roster', (req, res) => {
  res.json({
    success: true,
    agents: AGENT_ROSTER
  });
});

// Run a single specific agent on demand
router.post('/run-single', async (req, res) => {
  try {
    const { agentId, projectId } = req.body;
    const project = getProjectById(projectId);
    if (!project) {
      return res.status(404).json({ success: false, message: "Project not found" });
    }

    let result = null;
    let analysisKey = "";

    switch (agentId) {
      case "learning":
        result = await runLearningAgent(project, "Beginner");
        analysisKey = "learningRecommendations";
        break;
      case "market":
        result = await runMarketResearchAgent(project);
        analysisKey = "marketResearch";
        break;
      case "competitor":
        result = await runCompetitorAgent(project);
        analysisKey = "competitorAnalysis";
        break;
      case "customer":
        result = await runCustomerAgent(project);
        analysisKey = "customerProfiling";
        break;
      case "validation":
        result = await runValidationAgent(project);
        analysisKey = "ideaValidation";
        break;
      case "strategy":
        result = await runStrategyAgent(project);
        analysisKey = "startupRoadmap";
        break;
      default:
        return res.status(400).json({ success: false, message: "Invalid agentId" });
    }

    // Persist to project analysis
    if (!project.analysis) project.analysis = {};
    project.analysis[analysisKey] = result.data;
    
    // If validation agent was run, update overall score
    if (agentId === "validation" && result.data?.overallScore) {
      project.validationScore = result.data.overallScore;
    }

    const updated = updateProject(project.id, {
      analysis: project.analysis,
      validationScore: project.validationScore
    });

    res.json({
      success: true,
      agentId,
      analysisKey,
      data: result.data,
      isDemoMode: result.isDemoMode,
      project: updated
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

export default router;
