import express from 'express';
import {
  getProjects,
  getProjectById,
  createProject,
  updateProject,
  deleteProject
} from '../services/storage.js';
import { orchestrateIdeaAnalysis } from '../services/orchestrator.js';

const router = express.Router();

// List all projects
router.get('/', (req, res) => {
  try {
    const projects = getProjects();
    res.json({ success: true, projects });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get project by ID
router.get('/:id', (req, res) => {
  try {
    const project = getProjectById(req.params.id);
    if (!project) {
      return res.status(404).json({ success: false, message: "Project not found" });
    }
    res.json({ success: true, project });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Create new startup idea / project
router.post('/', async (req, res) => {
  try {
    const { title, tagline, industry, targetAudience, problem, solution, uniqueValue, monetization } = req.body;
    if (!title || !problem || !solution) {
      return res.status(400).json({
        success: false,
        message: "Title, Problem, and Solution are required to create a startup idea."
      });
    }

    const newProject = createProject({
      title,
      tagline,
      industry,
      targetAudience,
      problem,
      solution,
      uniqueValue,
      monetization
    });

    res.status(201).json({ success: true, project: newProject });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Update project
router.put('/:id', (req, res) => {
  try {
    const updated = updateProject(req.params.id, req.body);
    if (!updated) {
      return res.status(404).json({ success: false, message: "Project not found" });
    }
    res.json({ success: true, project: updated });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Delete project
router.delete('/:id', (req, res) => {
  try {
    const success = deleteProject(req.params.id);
    res.json({ success });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Trigger full multi-agent orchestrator analysis
router.post('/:id/analyze', async (req, res) => {
  try {
    const project = getProjectById(req.params.id);
    if (!project) {
      return res.status(404).json({ success: false, message: "Project not found" });
    }

    console.log(`[API] Orchestration requested for project ${req.params.id}: "${project.title}"`);
    const result = await orchestrateIdeaAnalysis(project);
    res.json({
      success: true,
      project: result.project,
      isDemoMode: result.isDemoMode,
      message: "Multi-agent analysis completed successfully"
    });
  } catch (error) {
    console.error("[API] Error running multi-agent analysis:", error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// Toggle roadmap task completion
router.patch('/:id/tasks/:taskId', (req, res) => {
  try {
    const project = getProjectById(req.params.id);
    if (!project || !project.analysis?.startupRoadmap?.phases) {
      return res.status(404).json({ success: false, message: "Project or roadmap not found" });
    }

    let taskFound = false;
    const phases = project.analysis.startupRoadmap.phases.map(phase => {
      const updatedTasks = phase.tasks.map(task => {
        if (task.id === req.params.taskId) {
          taskFound = true;
          return { ...task, completed: !task.completed };
        }
        return task;
      });
      return { ...phase, tasks: updatedTasks };
    });

    if (!taskFound) {
      return res.status(404).json({ success: false, message: "Task not found" });
    }

    project.analysis.startupRoadmap.phases = phases;
    const updated = updateProject(req.params.id, { analysis: project.analysis });
    res.json({ success: true, project: updated });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Add custom task to a roadmap phase
router.post('/:id/tasks', (req, res) => {
  try {
    const { phaseId, title, priority } = req.body;
    const project = getProjectById(req.params.id);
    if (!project || !project.analysis?.startupRoadmap?.phases) {
      return res.status(404).json({ success: false, message: "Roadmap not found" });
    }

    const newTask = {
      id: `task_${Date.now()}`,
      title: title || "New Startup Action Task",
      priority: priority || "Medium",
      completed: false
    };

    let phaseFound = false;
    const phases = project.analysis.startupRoadmap.phases.map(phase => {
      if (phase.id === phaseId || (!phaseFound && !phaseId)) {
        phaseFound = true;
        return {
          ...phase,
          tasks: [...phase.tasks, newTask]
        };
      }
      return phase;
    });

    project.analysis.startupRoadmap.phases = phases;
    const updated = updateProject(req.params.id, { analysis: project.analysis });
    res.json({ success: true, task: newTask, project: updated });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

export default router;
