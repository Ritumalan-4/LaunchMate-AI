import { runLearningAgent } from '../agents/learningAgent.js';
import { runMarketResearchAgent } from '../agents/marketResearchAgent.js';
import { runCompetitorAgent } from '../agents/competitorAgent.js';
import { runCustomerAgent } from '../agents/customerAgent.js';
import { runValidationAgent } from '../agents/validationAgent.js';
import { runStrategyAgent } from '../agents/strategyAgent.js';
import { callGeminiAPI, isGeminiConfigured } from './geminiService.js';
import { getProjectById, updateProject } from './storage.js';

export const AGENT_ROSTER = [
  {
    id: "orchestrator",
    name: "AI Orchestrator",
    badge: "Lead Director",
    description: "Coordinates multi-agent workflows, synthesizes cross-domain insights, and routes queries.",
    color: "from-indigo-600 to-violet-600"
  },
  {
    id: "learning",
    name: "Startup Learning Agent",
    badge: "Education & Skills",
    description: "Teaches marketing, branding, SEO, sales funnels, and recommends personalized learning paths.",
    color: "from-blue-600 to-cyan-600"
  },
  {
    id: "market",
    name: "Market Research Agent",
    badge: "Market & Trends",
    description: "Analyzes TAM/SAM/SOM, industry tailwinds, and separates verified findings from hypotheses.",
    color: "from-violet-600 to-purple-600"
  },
  {
    id: "competitor",
    name: "Competitor Analysis Agent",
    badge: "Competitive Intel",
    description: "Identifies direct/indirect competitors, SWOT matrix, market gaps, and differentiation moats.",
    color: "from-fuchsia-600 to-pink-600"
  },
  {
    id: "customer",
    name: "Customer Profiling Agent",
    badge: "User Research",
    description: "Creates buyer personas, uncovers emotional pain points, and crafts survey & interview scripts.",
    color: "from-amber-600 to-orange-600"
  },
  {
    id: "validation",
    name: "Idea Validation Agent",
    badge: "Venture Analyst",
    description: "Scores desirability, feasibility, viability, defensibility, and designs low-cost MVP tests.",
    color: "from-emerald-600 to-teal-600"
  },
  {
    id: "strategy",
    name: "Startup Strategy Agent",
    badge: "Roadmap & GTM",
    description: "Builds phased startup roadmaps, Lean Canvas business models, and weekly action items.",
    color: "from-rose-600 to-red-600"
  }
];

/**
 * Runs the complete multi-agent analysis orchestration pipeline for a startup idea.
 */
export const orchestrateIdeaAnalysis = async (projectData) => {
  console.log(`[Orchestrator] Starting multi-agent analysis for: "${projectData.title}"...`);
  const isDemo = !isGeminiConfigured();

  // Run initial parallel discovery agents
  const [learningRes, marketRes, competitorRes, customerRes] = await Promise.all([
    runLearningAgent(projectData, "Beginner"),
    runMarketResearchAgent(projectData),
    runCompetitorAgent(projectData),
    runCustomerAgent(projectData)
  ]);

  // Run validation agent using market context
  const validationRes = await runValidationAgent(projectData, {
    marketOverview: marketRes?.data?.marketOverview
  });

  // Run strategy agent using validation & market context
  const strategyRes = await runStrategyAgent(projectData, {
    validationScore: validationRes?.data?.overallScore,
    marketGaps: competitorRes?.data?.marketGaps
  });

  const overallValidationScore = validationRes?.data?.overallScore || 80;
  
  // Calculate startup readiness score
  const readinessScore = Math.round(
    (overallValidationScore * 0.4) +
    ((validationRes?.data?.breakdown?.feasibility || 75) * 0.3) +
    ((validationRes?.data?.breakdown?.viability || 75) * 0.3)
  );

  const updatedAnalysis = {
    learningRecommendations: learningRes.data,
    marketResearch: marketRes.data,
    competitorAnalysis: competitorRes.data,
    customerProfiling: customerRes.data,
    ideaValidation: validationRes.data,
    startupRoadmap: strategyRes.data,
    lastAnalyzedAt: new Date().toISOString(),
    isDemoMode: isDemo
  };

  const updatedProject = updateProject(projectData.id, {
    analysis: updatedAnalysis,
    validationScore: overallValidationScore,
    readinessScore,
    completedSteps: [
      "ideation",
      "market_research",
      "competitor_analysis",
      "customer_profiling",
      "validation",
      "roadmap"
    ]
  });

  console.log(`[Orchestrator] Multi-agent analysis complete for "${projectData.title}". Score: ${overallValidationScore}`);
  return {
    project: updatedProject,
    isDemoMode: isDemo
  };
};

/**
 * Handles conversational queries by auto-routing to the best agent or executing the user-selected agent.
 */
export const handleOrchestratorChat = async (userMessage, projectId, targetAgentRole = "orchestrator") => {
  const project = getProjectById(projectId) || {};
  const isConfigured = isGeminiConfigured();

  // Auto-detect target agent role if orchestrator was selected
  let effectiveRole = targetAgentRole;
  if (effectiveRole === "orchestrator" || !effectiveRole) {
    const lower = userMessage.toLowerCase();
    if (lower.includes("market") || lower.includes("tam") || lower.includes("industry") || lower.includes("size")) {
      effectiveRole = "market";
    } else if (lower.includes("competitor") || lower.includes("swot") || lower.includes("pricing") || lower.includes("differen")) {
      effectiveRole = "competitor";
    } else if (lower.includes("customer") || lower.includes("persona") || lower.includes("interview") || lower.includes("survey") || lower.includes("pain")) {
      effectiveRole = "customer";
    } else if (lower.includes("validat") || lower.includes("score") || lower.includes("mvp") || lower.includes("risk") || lower.includes("test")) {
      effectiveRole = "validation";
    } else if (lower.includes("roadmap") || lower.includes("launch") || lower.includes("step") || lower.includes("task") || lower.includes("business model")) {
      effectiveRole = "strategy";
    } else if (lower.includes("learn") || lower.includes("marketing") || lower.includes("seo") || lower.includes("cac") || lower.includes("lesson")) {
      effectiveRole = "learning";
    }
  }

  const agentMeta = AGENT_ROSTER.find(a => a.id === effectiveRole) || AGENT_ROSTER[0];

  const systemPrompt = `You are ${agentMeta.name} (${agentMeta.badge}) within the LaunchMate AI multi-agent platform.
Your persona: Expert, encouraging, rigorous startup mentor.
Current startup context:
Title: ${project.title || "Untitled"}
Industry: ${project.industry || "General"}
Target Audience: ${project.targetAudience || "Not specified"}
Problem: ${project.problem || "Not specified"}
Solution: ${project.solution || "Not specified"}

Always format your response cleanly with markdown, bullet points, and practical action advice.
If you refer to assumptions, explicitly label them as [Assumption] to maintain scientific rigor for the founder.`;

  if (isConfigured) {
    const responseText = await callGeminiAPI(userMessage, systemPrompt, false);
    if (responseText) {
      return {
        sender: "assistant",
        agentRole: effectiveRole,
        agentName: agentMeta.name,
        badge: agentMeta.badge,
        content: responseText,
        isDemoMode: false
      };
    }
  }

  // Fallback intelligent agent reply generator
  let reply = "";
  const ideaName = project.title || "your startup";
  
  switch (effectiveRole) {
    case "learning":
      reply = `### Startup Learning Insights for ${ideaName}
To master customer acquisition for this idea, focus on these three core marketing principles:
1. **The Mom Test Principle**: Never ask prospects "Would you buy this?". Instead ask: *"How did you handle this specific problem the last time it occurred, and how much did it cost you?"*
2. **Bottom-of-Funnel SEO**: Write articles that directly target prospects searching for alternatives to incumbent tools in ${project.industry || "your industry"}.
3. **High-Touch Onboarding**: Personally onboard your first 10 customers via 1-on-1 screenshares. This is where 90% of your initial product improvements will come from.`;
      break;

    case "market":
      reply = `### Market Research Snapshot for ${ideaName}
- **Industry Dynamics**: In ${project.industry || "this sector"}, buyers are actively shifting away from bulky legacy software toward lightweight, purpose-built workflows.
- **[Verified Finding]**: High operational costs and complex setups remain the #1 churn driver across incumbent providers.
- **[Assumption to Validate]**: Your specific target segment (${project.targetAudience || "prospects"}) has the authority to make purchasing decisions without requiring 3+ months of enterprise committee approvals.
- **Recommended Action**: Speak with 5 department leads to map their procurement threshold (typically purchases under $100/mo do not require CFO approval).`;
      break;

    case "competitor":
      reply = `### Competitive Advantage & Moat Strategy
For **${ideaName}**, your primary advantage is **agility and focus**.
- **Incumbent Weakness**: Large competitors have accumulated 10 years of feature bloat, confusing navigation, and enterprise pricing tiers ($300+/month).
- **Your Winning Angle**: Be the razor-sharp, 10x simpler alternative that solves one acute problem in 5 minutes flat.
- **Moat to Build**: Create proprietary templates or workflow data integrations that make switching away painful once a customer embeds your tool into their routine.`;
      break;

    case "customer":
      reply = `### Customer Persona & Interview Recommendations
To test demand for **${ideaName}**, focus on your primary persona: **The Time-Starved Operator**.
- **Core Emotional Trigger**: They don't just want software; they want their lost evenings back and confidence that things won't break.
- **Top 2 Interview Questions to Ask**:
  1. *"What is the most painful bottleneck you experienced this past week in your day-to-day operations?"*
  2. *"What tool or workaround did you attempt to use to fix it, and why did it fall short?"*`;
      break;

    case "validation":
      reply = `### Idea Validation & Experiment Recommendation
Current validation health for **${ideaName}**:
- **Desirability**: High demand signals if the time-savings promise is verified.
- **Biggest Risk Factor**: [Assumption] Will users actively log in weekly, or is this an infrequent task?
- **Recommended 7-Day Test**: Launch a Smoke Test landing page with a clear value proposition and an "Apply for Beta Access" call-to-action. If you achieve a 10%+ email conversion rate from 100 targeted visits, you have proven initial desirability.`;
      break;

    case "strategy":
      reply = `### Actionable Next Steps & Execution Strategy
Here is your recommended priority task list for this week on **${ideaName}**:
1. **Customer Outreach**: Send 15 personalized LinkedIn messages or community DMs to target operators offering a free 15-minute operational audit.
2. **Value Prop Polish**: Condense your pitch to one sentence: *"We help [Audience] achieve [Result] without [Frustration]."*
3. **Draft MVP Scope**: Strip away 70% of planned features and ship only the single core loop that delivers the primary value.`;
      break;

    default:
      reply = `### LaunchMate AI Orchestrator Briefing
I have aligned our 6 specialized startup agents to assist you with **${ideaName}**.

- **Market Agent**: Sizing your TAM/SAM/SOM and tracking macro tailwinds.
- **Competitor Agent**: Monitoring incumbents and finding open market gaps.
- **Customer Agent**: Refining your personas and interview scripts.
- **Validation Agent**: Stress-testing your problem-solution fit and assumptions.
- **Strategy Agent**: Tracking your phased execution roadmap.
- **Learning Agent**: Providing step-by-step marketing and growth lessons.

What specific area would you like to drill into right now?`;
      break;
  }

  return {
    sender: "assistant",
    agentRole: effectiveRole,
    agentName: agentMeta.name,
    badge: agentMeta.badge,
    content: reply,
    isDemoMode: true
  };
};
