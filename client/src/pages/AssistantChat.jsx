import React, { useState, useEffect, useRef } from 'react';
import {
  BotMessageSquare,
  Send,
  Sparkles,
  Loader2,
  GraduationCap,
  TrendingUp,
  Target,
  Users,
  ShieldCheck,
  Zap,
  User,
  Info
} from 'lucide-react';
import { useProject } from '../context/ProjectContext';
import { api } from '../services/api';

const AGENT_OPTIONS = [
  { id: 'orchestrator', label: 'AI Orchestrator', desc: 'Auto-routes to best agent', icon: Sparkles, color: 'text-brand-600 bg-brand-50 border-brand-200' },
  { id: 'learning', label: 'Learning Agent', desc: 'Marketing & skills', icon: GraduationCap, color: 'text-blue-600 bg-blue-50 border-blue-200' },
  { id: 'market', label: 'Market Research', desc: 'TAM/SAM & trends', icon: TrendingUp, color: 'text-purple-600 bg-purple-50 border-purple-200' },
  { id: 'competitor', label: 'Competitor Intel', desc: 'SWOT & moats', icon: Target, color: 'text-pink-600 bg-pink-50 border-pink-200' },
  { id: 'customer', label: 'Customer Profiling', desc: 'Personas & scripts', icon: Users, color: 'text-amber-600 bg-amber-50 border-amber-200' },
  { id: 'validation', label: 'Idea Validation', desc: 'Pillar scores & risks', icon: ShieldCheck, color: 'text-emerald-600 bg-emerald-50 border-emerald-200' },
  { id: 'strategy', label: 'Startup Strategy', desc: 'Roadmap & GTM', icon: Zap, color: 'text-rose-600 bg-rose-50 border-rose-200' }
];

const SUGGESTED_PROMPTS = [
  "How should I price my product for early adopters?",
  "What are the top 3 fatal risks for my startup idea?",
  "Generate 5 Mom Test interview questions for my audience",
  "Suggest 2 low-cost MVP validation tests I can run this week",
  "How can I acquire my first 10 paying customers without ads?"
];

export const AssistantChat = () => {
  const { activeProject } = useProject();
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [selectedAgent, setSelectedAgent] = useState("orchestrator");
  const [sending, setSending] = useState(false);
  const [loadingHistory, setLoadingHistory] = useState(true);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    const fetchHistory = async () => {
      if (!activeProject) return;
      try {
        setLoadingHistory(true);
        const res = await api.getChatHistory(activeProject.id);
        if (res.success && res.messages) {
          setMessages(res.messages);
        }
      } catch (err) {
        console.error("Error fetching chat history:", err);
      } finally {
        setLoadingHistory(false);
      }
    };
    fetchHistory();
  }, [activeProject?.id]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (messageText) => {
    const textToSend = messageText || input;
    if (!textToSend.trim() || !activeProject || sending) return;

    const userMessage = {
      id: `temp_${Date.now()}`,
      sender: "user",
      content: textToSend.trim(),
      timestamp: new Date().toISOString()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput("");
    setSending(true);

    try {
      const res = await api.sendChatMessage(activeProject.id, textToSend.trim(), selectedAgent);
      if (res.success && res.assistantMessage) {
        setMessages(prev => [...prev, res.assistantMessage]);
      }
    } catch (err) {
      console.error("Error sending message:", err);
      setMessages(prev => [
        ...prev,
        {
          id: `err_${Date.now()}`,
          sender: "assistant",
          agentName: "AI Orchestrator",
          agentRole: "orchestrator",
          badge: "System Alert",
          content: "Sorry, I encountered a temporary connection issue. Please try asking again.",
          timestamp: new Date().toISOString()
        }
      ]);
    } finally {
      setSending(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  if (!activeProject) {
    return (
      <div className="p-8 text-center text-slate-500">
        Please select or create a startup project first.
      </div>
    );
  }

  const activeAgentMeta = AGENT_OPTIONS.find(a => a.id === selectedAgent) || AGENT_OPTIONS[0];

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-5xl mx-auto h-[calc(100vh-5rem)] flex flex-col space-y-4 animate-fadeIn">
      {/* Header Banner */}
      <div className="p-4 bg-white rounded-2xl border border-slate-200/80 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3 flex-shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-600 to-accent-600 text-white flex items-center justify-center shadow-md">
            <BotMessageSquare className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-base font-bold text-slate-900">AI Startup Assistant</h1>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-brand-50 text-brand-700 font-bold border border-brand-200 uppercase">
                6-Agent Orchestrator
              </span>
            </div>
            <p className="text-xs text-slate-500">
              Context loaded for: <strong className="text-slate-800">{activeProject.title}</strong> ({activeProject.industry})
            </p>
          </div>
        </div>

        {/* Selected Target Agent indicator */}
        <div className="text-xs font-semibold px-3 py-1.5 rounded-xl border flex items-center gap-2 bg-slate-50 text-slate-700">
          <span className="text-slate-400">Routed to:</span>
          <span className="font-bold text-brand-700">{activeAgentMeta.label}</span>
        </div>
      </div>

      {/* Agent Selector Pills Bar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 flex-shrink-0 no-scrollbar">
        {AGENT_OPTIONS.map((agent) => {
          const Icon = agent.icon;
          const isSelected = selectedAgent === agent.id;
          return (
            <button
              key={agent.id}
              onClick={() => setSelectedAgent(agent.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-2 border transition flex-shrink-0 ${
                isSelected
                  ? 'bg-brand-600 text-white border-brand-600 shadow-sm shadow-brand-500/20'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-brand-300 hover:bg-slate-50'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{agent.label}</span>
            </button>
          );
        })}
      </div>

      {/* Chat Messages Box */}
      <div className="flex-1 bg-white rounded-2xl border border-slate-200/80 shadow-sm p-4 sm:p-6 overflow-y-auto space-y-4">
        {loadingHistory ? (
          <div className="h-full flex items-center justify-center text-xs text-slate-400 gap-2">
            <Loader2 className="w-4 h-4 animate-spin text-brand-600" />
            <span>Loading conversation memory...</span>
          </div>
        ) : messages.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center max-w-md mx-auto space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-brand-50 text-brand-600 flex items-center justify-center">
              <Sparkles className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-slate-800 text-sm">Ask your specialized startup co-pilots</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Ask about market size, pricing strategies, customer interview questions, or risk validation. The orchestrator will route to the right agent.
            </p>
          </div>
        ) : (
          messages.map((msg, i) => {
            const isUser = msg.sender === 'user';
            return (
              <div
                key={msg.id || i}
                className={`flex gap-3 text-xs leading-relaxed ${isUser ? 'justify-end' : 'justify-start'}`}
              >
                {!isUser && (
                  <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-brand-600 to-accent-600 text-white flex items-center justify-center flex-shrink-0 shadow-sm">
                    <Sparkles className="w-4 h-4" />
                  </div>
                )}

                <div className={`max-w-[85%] sm:max-w-xl space-y-1.5 ${isUser ? 'items-end' : 'items-start'}`}>
                  {!isUser && (
                    <div className="flex items-center gap-2 px-1">
                      <span className="font-bold text-slate-800 text-[11px]">
                        {msg.agentName || "LaunchMate Orchestrator"}
                      </span>
                      {msg.badge && (
                        <span className="text-[9px] px-1.5 py-0.2 rounded bg-brand-100 text-brand-700 font-bold uppercase">
                          {msg.badge}
                        </span>
                      )}
                    </div>
                  )}

                  <div
                    className={`p-3.5 sm:p-4 rounded-2xl ${
                      isUser
                        ? 'bg-gradient-to-r from-brand-600 to-accent-600 text-white shadow-sm'
                        : 'bg-slate-50 border border-slate-200/80 text-slate-800'
                    }`}
                  >
                    {/* Render content lines */}
                    <div className="space-y-1.5 whitespace-pre-line font-normal">
                      {msg.content}
                    </div>
                  </div>

                  <div className="text-[10px] text-slate-400 px-1">
                    {msg.timestamp ? new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : ''}
                  </div>
                </div>

                {isUser && (
                  <div className="w-8 h-8 rounded-xl bg-slate-900 text-white flex items-center justify-center flex-shrink-0 shadow-sm">
                    <User className="w-4 h-4" />
                  </div>
                )}
              </div>
            );
          })
        )}

        {sending && (
          <div className="flex items-center gap-2 text-xs text-brand-600 font-semibold p-2">
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>Agent thinking & synthesizing insights...</span>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Suggested Quick Prompt Chips */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 flex-shrink-0 no-scrollbar">
        {SUGGESTED_PROMPTS.map((prompt, idx) => (
          <button
            key={idx}
            onClick={() => handleSend(prompt)}
            disabled={sending}
            className="text-[11px] font-medium px-3 py-1.5 rounded-full bg-white border border-slate-200 hover:border-brand-300 hover:bg-brand-50/40 text-slate-600 hover:text-brand-700 transition flex-shrink-0 shadow-sm disabled:opacity-50"
          >
            💬 {prompt}
          </button>
        ))}
      </div>

      {/* Text Input Form */}
      <div className="bg-white p-2 rounded-2xl border border-slate-200/80 shadow-md flex items-center gap-2 flex-shrink-0">
        <input
          type="text"
          placeholder={`Ask ${activeAgentMeta.label} anything about your startup... (Press Enter)`}
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={sending}
          className="flex-1 px-4 py-2.5 text-xs text-slate-800 outline-none placeholder:text-slate-400 bg-transparent"
        />

        <button
          onClick={() => handleSend()}
          disabled={!input.trim() || sending}
          className="p-2.5 bg-gradient-to-r from-brand-600 to-accent-600 hover:from-brand-700 hover:to-accent-700 text-white rounded-xl shadow-sm transition disabled:opacity-40"
        >
          {sending ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <Send className="w-4 h-4" />
          )}
        </button>
      </div>
    </div>
  );
};
