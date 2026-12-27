import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';
import projectRoutes from './routes/projects.js';
import agentRoutes from './routes/agents.js';
import learningRoutes from './routes/learning.js';
import chatRoutes from './routes/chat.js';
import { isGeminiConfigured } from './services/geminiService.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const clientDist = path.join(__dirname, '..', 'client', 'dist');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// API Routes
app.use('/api/projects', projectRoutes);
app.use('/api/agents', agentRoutes);
app.use('/api/learning', learningRoutes);
app.use('/api/chat', chatRoutes);

// Health & System Status Endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    aiEngine: isGeminiConfigured() ? 'Gemini 1.5/2.0 API (Live Connected)' : 'High-Fidelity Demo Simulation Engine',
    isDemoMode: !isGeminiConfigured(),
    multiAgentOrchestrator: 'active',
    agentsLoaded: 6
  });
});

// Serve frontend build if present
if (fs.existsSync(clientDist)) {
  app.use(express.static(clientDist));
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api')) return next();
    res.sendFile(path.join(clientDist, 'index.html'));
  });
} else {
  // Root friendly welcome if frontend is not built
  app.get('/', (req, res) => {
    res.json({
      name: "LaunchMate AI API Server",
      version: "1.0.0",
      description: "Multi-Agent Startup Co-Pilot Backend Orchestrator",
      endpoints: [
        "/api/projects",
        "/api/agents/roster",
        "/api/learning/modules",
        "/api/chat/:projectId",
        "/api/health"
      ]
    });
  });
}

app.listen(PORT, () => {
  console.log(`====================================================`);
  console.log(`🚀 LaunchMate AI Server running on port ${PORT}`);
  console.log(`🧠 AI Engine: ${isGeminiConfigured() ? 'Live Gemini API' : 'Demo Simulation Mode (Safe & Offline Ready)'}`);
  console.log(`🌐 Application URL: http://localhost:${PORT}`);
  console.log(`====================================================`);
});
