import { callGeminiAPI } from '../services/geminiService.js';

export const runStrategyAgent = async (userIdea, extraContext = {}) => {
  const systemPrompt = `You are the Startup Strategy Agent for LaunchMate AI.
Your purpose is to translate validated insights into an actionable, phased execution roadmap and lean business model for an early-stage founder.
Break down execution into:
1. Four sequential milestones/phases (Discovery, MVP Prototyping, Beta Launch, Scale).
2. A clear Lean Business Model Canvas (Value Proposition, Revenue Streams, Cost Drivers, Channels).
3. Actionable weekly execution tasks with priority tags.
4. GTM acquisition playbook for the first 100 customers.`;

  const prompt = `Formulate a startup strategy for:
Title: ${userIdea.title}
Industry: ${userIdea.industry}
Target Audience: ${userIdea.targetAudience}
Problem: ${userIdea.problem}
Solution: ${userIdea.solution}
Monetization: ${userIdea.monetization}

Provide a JSON object conforming to:
{
  "currentPhase": 1,
  "phases": [
    {
      "id": "phase_1",
      "title": "string (e.g. Phase 1: Problem Discovery & Customer Validation)",
      "duration": "Weeks 1 - 2",
      "status": "in_progress",
      "milestone": "string",
      "tasks": [
        { "id": "t1", "title": "string", "completed": false, "priority": "High | Medium | Low" },
        { "id": "t2", "title": "string", "completed": false, "priority": "High | Medium | Low" }
      ]
    },
    {
      "id": "phase_2",
      "title": "string (Phase 2: MVP Prototyping & Smoke Testing)",
      "duration": "Weeks 3 - 5",
      "status": "upcoming",
      "milestone": "string",
      "tasks": [
        { "id": "t3", "title": "string", "completed": false, "priority": "High | Medium | Low" },
        { "id": "t4", "title": "string", "completed": false, "priority": "High | Medium | Low" }
      ]
    },
    {
      "id": "phase_3",
      "title": "string (Phase 3: Beta Cohort & Product Feedback Loop)",
      "duration": "Weeks 6 - 8",
      "status": "upcoming",
      "milestone": "string",
      "tasks": [
        { "id": "t5", "title": "string", "completed": false, "priority": "High | Medium | Low" },
        { "id": "t6", "title": "string", "completed": false, "priority": "High | Medium | Low" }
      ]
    },
    {
      "id": "phase_4",
      "title": "string (Phase 4: Public Launch & First 100 Customers)",
      "duration": "Weeks 9 - 12",
      "status": "upcoming",
      "milestone": "string",
      "tasks": [
        { "id": "t7", "title": "string", "completed": false, "priority": "High | Medium | Low" },
        { "id": "t8", "title": "string", "completed": false, "priority": "High | Medium | Low" }
      ]
    }
  ],
  "businessModel": {
    "valueProposition": "string",
    "revenueStreams": ["string", "string"],
    "costDrivers": ["string", "string"],
    "channels": ["string", "string"]
  },
  "gtmPlaybook": {
    "primaryChannel": "string",
    "first100CustomersTactic": "string",
    "growthLoop": "string"
  }
}`;

  const geminiResponse = await callGeminiAPI(prompt, systemPrompt, true);
  if (geminiResponse && geminiResponse.phases && geminiResponse.businessModel) {
    return { isDemoMode: false, data: geminiResponse };
  }

  // Realistic fallback customized to idea
  const title = userIdea.title || "Your Startup";
  return {
    isDemoMode: true,
    data: {
      currentPhase: 1,
      phases: [
        {
          id: "phase_1",
          title: "Phase 1: Customer Discovery & Problem Verification",
          duration: "Weeks 1 - 2",
          status: "in_progress",
          milestone: "15 Qualitative Customer Interviews Completed",
          tasks: [
            { id: `t_${Date.now()}_1`, title: "Identify and list 30 target prospects on LinkedIn / communities", completed: true, priority: "High" },
            { id: `t_${Date.now()}_2`, title: "Conduct 15 problem discovery interviews using The Mom Test format", completed: false, priority: "High" },
            { id: `t_${Date.now()}_3`, title: "Synthesize top 3 recurring pain quotes into a positioning memo", completed: false, priority: "Medium" }
          ]
        },
        {
          id: "phase_2",
          title: "Phase 2: Lean MVP & Pre-Sell Validation",
          duration: "Weeks 3 - 5",
          status: "upcoming",
          milestone: "10 Signed Letters of Intent or 50 Waitlist Signups",
          tasks: [
            { id: `t_${Date.now()}_4`, title: "Build a single-page landing page explaining the core value proposition", completed: false, priority: "High" },
            { id: `t_${Date.now()}_5`, title: "Create a clickable interactive prototype (Figma / no-code)", completed: false, priority: "Medium" },
            { id: `t_${Date.now()}_6`, title: "Pitch 5 interviewed prospects on early paid beta access", completed: false, priority: "High" }
          ]
        },
        {
          id: "phase_3",
          title: "Phase 3: Beta Cohort & Retention Optimization",
          duration: "Weeks 6 - 8",
          status: "upcoming",
          milestone: "5 Paying Beta Users Achieving Their 'Aha' Moment",
          tasks: [
            { id: `t_${Date.now()}_7`, title: "Onboard first 5 beta users with high-touch white-glove support", completed: false, priority: "High" },
            { id: `t_${Date.now()}_8`, title: "Track weekly active usage and resolve critical workflow friction", completed: false, priority: "High" },
            { id: `t_${Date.now()}_9`, title: "Collect 2 glowing written and video case studies", completed: false, priority: "Medium" }
          ]
        },
        {
          id: "phase_4",
          title: "Phase 4: Public Launch & Inbound Growth Engine",
          duration: "Weeks 9 - 12",
          status: "upcoming",
          milestone: "$2,000 MRR & First 100 Active Users",
          tasks: [
            { id: `t_${Date.now()}_10`, title: "Execute Product Hunt, Twitter/X, and niche community launch", completed: false, priority: "High" },
            { id: `t_${Date.now()}_11`, title: "Publish 4 bottom-of-funnel comparison and guide articles", completed: false, priority: "Medium" },
            { id: `t_${Date.now()}_12`, title: "Implement user referral incentives (give $10, get $10)", completed: false, priority: "Low" }
          ]
        }
      ],
      businessModel: {
        valueProposition: userIdea.uniqueValue || `Solve the critical operational bottlenecks for ${userIdea.targetAudience || "customers"} with 10x faster setup and modern usability.`,
        revenueStreams: [
          userIdea.monetization || "Tiered monthly SaaS subscription ($29 / $79 / $199 per month)",
          "Annual upfront prepayment discount (20% off for 12 months lock-in)",
          "Enterprise / custom workflow setup fee for high-volume accounts"
        ],
        costDrivers: [
          "Cloud hosting, AI token inference, and third-party APIs",
          "Customer acquisition experiments and targeted community outreach",
          "Legal setup, payment processing fees (Stripe 2.9% + 30¢), and compliance"
        ],
        channels: [
          "Direct outbound social selling (LinkedIn & niche forums)",
          "Bottom-of-funnel programmatic SEO articles and comparison guides",
          "Strategic affiliate partnerships with complementary micro-influencers"
        ]
      },
      gtmPlaybook: {
        primaryChannel: "Direct founder-led outbound + community waterhole marketing",
        first100CustomersTactic: "Engage deeply in 3 subreddits/communities, answer questions generously, and invite high-intent commenters to test a free personalized assessment.",
        growthLoop: "Every customer who achieves an outcome is prompted to share a branded summary badge or report with their network."
      }
    }
  };
};
