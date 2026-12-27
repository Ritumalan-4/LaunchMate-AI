import express from 'express';
import { getChatHistory, addChatMessage } from '../services/storage.js';
import { handleOrchestratorChat } from '../services/orchestrator.js';

const router = express.Router();

// Get chat history for a project
router.get('/:projectId', (req, res) => {
  try {
    const history = getChatHistory(req.params.projectId);
    res.json({ success: true, messages: history });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Post a message to the AI Startup Assistant
router.post('/:projectId', async (req, res) => {
  try {
    const { content, agentRole } = req.body;
    const { projectId } = req.params;

    if (!content || !content.trim()) {
      return res.status(400).json({ success: false, message: "Message content cannot be empty" });
    }

    // 1. Record user message
    const userMsg = addChatMessage({
      sender: "user",
      content: content.trim(),
      projectId
    });

    // 2. Dispatch to AI Orchestrator / specialized agent
    const assistantReply = await handleOrchestratorChat(content, projectId, agentRole || "orchestrator");

    // 3. Record assistant message
    const savedAssistantMsg = addChatMessage({
      ...assistantReply,
      projectId
    });

    res.json({
      success: true,
      userMessage: userMsg,
      assistantMessage: savedAssistantMsg
    });
  } catch (error) {
    console.error("[Chat Route Error]:", error);
    res.status(500).json({ success: false, error: error.message });
  }
});

export default router;
