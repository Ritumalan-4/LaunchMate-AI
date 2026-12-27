const BASE_URL = '/api';

export const api = {
  // Health
  getHealth: async () => {
    const res = await fetch(`${BASE_URL}/health`);
    return res.json();
  },

  // Projects
  getProjects: async () => {
    const res = await fetch(`${BASE_URL}/projects`);
    return res.json();
  },

  getProject: async (id) => {
    const res = await fetch(`${BASE_URL}/projects/${id}`);
    return res.json();
  },

  createProject: async (data) => {
    const res = await fetch(`${BASE_URL}/projects`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return res.json();
  },

  updateProject: async (id, data) => {
    const res = await fetch(`${BASE_URL}/projects/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return res.json();
  },

  deleteProject: async (id) => {
    const res = await fetch(`${BASE_URL}/projects/${id}`, {
      method: 'DELETE'
    });
    return res.json();
  },

  analyzeProject: async (id) => {
    const res = await fetch(`${BASE_URL}/projects/${id}/analyze`, {
      method: 'POST'
    });
    return res.json();
  },

  toggleTask: async (projectId, taskId) => {
    const res = await fetch(`${BASE_URL}/projects/${projectId}/tasks/${taskId}`, {
      method: 'PATCH'
    });
    return res.json();
  },

  addTask: async (projectId, taskData) => {
    const res = await fetch(`${BASE_URL}/projects/${projectId}/tasks`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(taskData)
    });
    return res.json();
  },

  // Learning
  getCurriculum: async () => {
    const res = await fetch(`${BASE_URL}/learning/modules`);
    return res.json();
  },

  getLearningProgress: async () => {
    const res = await fetch(`${BASE_URL}/learning/progress`);
    return res.json();
  },

  completeLesson: async (lessonId) => {
    const res = await fetch(`${BASE_URL}/learning/complete-lesson`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ lessonId })
    });
    return res.json();
  },

  submitQuiz: async (quizId, selectedIndex) => {
    const res = await fetch(`${BASE_URL}/learning/submit-quiz`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ quizId, selectedIndex })
    });
    return res.json();
  },

  recommendLearning: async (projectId, knowledgeLevel) => {
    const res = await fetch(`${BASE_URL}/learning/recommend`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ projectId, knowledgeLevel })
    });
    return res.json();
  },

  // Agents
  getAgentRoster: async () => {
    const res = await fetch(`${BASE_URL}/agents/roster`);
    return res.json();
  },

  runSingleAgent: async (agentId, projectId) => {
    const res = await fetch(`${BASE_URL}/agents/run-single`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ agentId, projectId })
    });
    return res.json();
  },

  // Chat
  getChatHistory: async (projectId) => {
    const res = await fetch(`${BASE_URL}/chat/${projectId}`);
    return res.json();
  },

  sendChatMessage: async (projectId, content, agentRole) => {
    const res = await fetch(`${BASE_URL}/chat/${projectId}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ content, agentRole })
    });
    return res.json();
  }
};
