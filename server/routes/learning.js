import express from 'express';
import { CURRICULUM_MODULES, runLearningAgent } from '../agents/learningAgent.js';
import { getLearningProgress, updateLearningProgress, getProjectById } from '../services/storage.js';

const router = express.Router();

// Get all curriculum modules and lessons
router.get('/modules', (req, res) => {
  res.json({
    success: true,
    modules: CURRICULUM_MODULES
  });
});

// Get user learning progress
router.get('/progress', (req, res) => {
  const progress = getLearningProgress();
  res.json({
    success: true,
    progress
  });
});

// Mark a lesson as completed
router.post('/complete-lesson', (req, res) => {
  try {
    const { lessonId } = req.body;
    if (!lessonId) {
      return res.status(400).json({ success: false, message: "lessonId required" });
    }

    const currentProgress = getLearningProgress();
    const completed = new Set(currentProgress.completedLessons || []);
    const wasAlreadyComplete = completed.has(lessonId);
    
    completed.add(lessonId);
    const newXP = (currentProgress.xpPoints || 0) + (wasAlreadyComplete ? 0 : 50);

    const updated = updateLearningProgress({
      completedLessons: Array.from(completed),
      xpPoints: newXP
    });

    res.json({
      success: true,
      progress: updated,
      awardedXP: wasAlreadyComplete ? 0 : 50
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Submit quiz answers
router.post('/submit-quiz', (req, res) => {
  try {
    const { quizId, selectedIndex } = req.body;
    
    // Find quiz in curriculum
    let matchedQuiz = null;
    for (const mod of CURRICULUM_MODULES) {
      for (const lesson of mod.lessons) {
        if (lesson.quiz && lesson.quiz.id === quizId) {
          matchedQuiz = lesson.quiz;
          break;
        }
      }
      if (matchedQuiz) break;
    }

    if (!matchedQuiz) {
      return res.status(404).json({ success: false, message: "Quiz not found" });
    }

    const isCorrect = selectedIndex === matchedQuiz.correctIndex;
    const currentProgress = getLearningProgress();
    const quizScores = currentProgress.quizScores || {};
    quizScores[quizId] = isCorrect ? 100 : 0;

    const awardedXP = isCorrect ? 30 : 5;
    const newXP = (currentProgress.xpPoints || 0) + awardedXP;

    const updated = updateLearningProgress({
      quizScores,
      xpPoints: newXP
    });

    res.json({
      success: true,
      isCorrect,
      correctIndex: matchedQuiz.correctIndex,
      explanation: matchedQuiz.explanation,
      awardedXP,
      progress: updated
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Recommend learning path for a project
router.post('/recommend', async (req, res) => {
  try {
    const { projectId, knowledgeLevel } = req.body;
    const project = getProjectById(projectId);
    if (!project) {
      return res.status(404).json({ success: false, message: "Project not found" });
    }

    const recommendation = await runLearningAgent(project, knowledgeLevel || "Beginner");
    res.json({
      success: true,
      recommendation: recommendation.data,
      isDemoMode: recommendation.isDemoMode
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

export default router;
