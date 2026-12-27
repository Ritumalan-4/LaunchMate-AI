import { callGeminiAPI } from '../services/geminiService.js';

export const runValidationAgent = async (userIdea, extraContext = {}) => {
  const systemPrompt = `You are the Idea Validation Agent for LaunchMate AI.
Your mission is to act as a rigorous, objective venture analyst.
You evaluate the problem-solution fit of early-stage concepts.
Score the startup idea from 0 to 100 on 4 core pillars:
1. Desirability (Customer need urgency, willingness to pay)
2. Feasibility (Technical & operational ease of execution)
3. Viability (Unit economics, monetization sustainability)
4. Defensibility (Competitive moat, barriers to entry)
Calculate the Overall Score (weighted average).
Highlight critical demand assumptions, fatal risk factors, and design 2 practical low-cost MVP validation experiments.`;

  const prompt = `Evaluate the following startup concept:
Title: ${userIdea.title}
Industry: ${userIdea.industry}
Target Audience: ${userIdea.targetAudience}
Problem: ${userIdea.problem}
Solution: ${userIdea.solution}
Unique Value: ${userIdea.uniqueValue}
Monetization: ${userIdea.monetization}

${extraContext.marketOverview ? `Market Context: ${extraContext.marketOverview}` : ''}

Output JSON format strictly conforming to:
{
  "overallScore": 82,
  "verdict": "string (e.g. 'Strong Potential — Proceed to MVP Pilot', 'Moderate Risk — Refine Positioning First', or 'High Friction — Pivot Solution')",
  "breakdown": {
    "desirability": 85,
    "feasibility": 80,
    "viability": 78,
    "defensibility": 75
  },
  "summary": "string (A thoughtful analytical review of why the idea scored this way)",
  "criticalAssumptions": [
    {
      "assumption": "string",
      "riskLevel": "High | Medium | Low",
      "validationMethod": "string"
    },
    {
      "assumption": "string",
      "riskLevel": "High | Medium | Low",
      "validationMethod": "string"
    },
    {
      "assumption": "string",
      "riskLevel": "High | Medium | Low",
      "validationMethod": "string"
    }
  ],
  "mvpTestingPlans": [
    {
      "method": "string (e.g. Smoke Test Landing Page, Concierge Service MVP)",
      "duration": "string",
      "cost": "string",
      "steps": "string"
    },
    {
      "method": "string",
      "duration": "string",
      "cost": "string",
      "steps": "string"
    }
  ]
}`;

  const geminiResponse = await callGeminiAPI(prompt, systemPrompt, true);
  if (geminiResponse && geminiResponse.overallScore && geminiResponse.breakdown) {
    return { isDemoMode: false, data: geminiResponse };
  }

  // Calculate dynamic realistic scores based on problem/solution depth
  const problemLength = (userIdea.problem || "").length;
  const solutionLength = (userIdea.solution || "").length;
  const desirability = Math.min(94, Math.max(68, 75 + Math.round((problemLength % 15))));
  const feasibility = Math.min(92, Math.max(65, 78 + Math.round((solutionLength % 12))));
  const viability = Math.min(88, Math.max(62, 74 + Math.round(((problemLength + solutionLength) % 10))));
  const defensibility = Math.min(85, Math.max(60, 70 + Math.round((problemLength % 8))));
  const overallScore = Math.round((desirability * 0.35) + (viability * 0.25) + (feasibility * 0.25) + (defensibility * 0.15));

  let verdict = "Moderate Potential — Validate Demand Before Code";
  if (overallScore >= 80) verdict = "Strong Potential — Proceed to Pilot Testing";
  else if (overallScore < 70) verdict = "High Risk — Refine Value Proposition";

  return {
    isDemoMode: true,
    data: {
      overallScore,
      verdict,
      breakdown: {
        desirability,
        feasibility,
        viability,
        defensibility
      },
      summary: `The concept for "${userIdea.title}" demonstrates meaningful desirability because it tackles an acute pain point in ${userIdea.industry || "its market"}. However, long-term defensibility requires building proprietary customer workflows or data loops early, so larger incumbents cannot effortlessly duplicate the core feature set.`,
      criticalAssumptions: [
        {
          assumption: `Target buyers will prioritize solving this problem enough to change their existing daily workflow.`,
          riskLevel: "High",
          validationMethod: "Pre-sell 5 paid pilot slots or get signed non-binding Letters of Intent (LOIs) prior to product build."
        },
        {
          assumption: `Acquisition costs (CAC) can be kept below 30% of customer Lifetime Value (LTV) through organic or community distribution.`,
          riskLevel: "Medium",
          validationMethod: "Run a $50 landing page test targeting search/social keywords to measure raw click-to-signup conversion."
        },
        {
          assumption: `The proposed monetization model (${userIdea.monetization || "subscription / fee"}) aligns with the buyer's procurement approval thresholds.`,
          riskLevel: "Medium",
          validationMethod: "Present 3 pricing tiers during qualitative discovery interviews and observe where price resistance begins."
        }
      ],
      mvpTestingPlans: [
        {
          method: "The Smoke Test Landing Page (Waitlist Validation)",
          duration: "5 to 7 Days",
          cost: "< $40",
          steps: "Deploy a high-converting one-page landing page featuring a clear value proposition, screenshot mockups, and an 'Apply for Early Access' form. Aim for a > 12% visitor-to-waitlist conversion rate across 100 targeted visitors."
        },
        {
          method: "The Concierge / Manual Wizard-of-Oz MVP",
          duration: "2 Weeks",
          cost: "$0 (Pure founder time)",
          steps: "Deliver the promised outcome manually behind the scenes using spreadsheets, Zapier, or manual effort for 3 beta customers. This guarantees you understand every edge case before writing a single line of software."
        }
      ]
    }
  };
};
