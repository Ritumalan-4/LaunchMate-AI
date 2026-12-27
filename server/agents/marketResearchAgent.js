import { callGeminiAPI } from '../services/geminiService.js';

export const runMarketResearchAgent = async (userIdea) => {
  const systemPrompt = `You are the Market Research Agent for LaunchMate AI.
Your responsibility is to analyze the market ecosystem, market sizing (TAM, SAM, SOM), emerging industry trends, and headwinds.
CRITICAL INSTRUCTION: You must strictly distinguish between verified factual industry dynamics and unverified hypotheses/assumptions that the founder must test in the field. Never present an assumption as a confirmed fact.`;

  const prompt = `Analyze this startup concept:
Title: ${userIdea.title}
Industry: ${userIdea.industry}
Target Audience: ${userIdea.targetAudience}
Problem: ${userIdea.problem}
Solution: ${userIdea.solution}

Generate a comprehensive market research dossier in JSON format with the following keys:
{
  "tam": "string (Total Addressable Market in USD with brief scope)",
  "sam": "string (Serviceable Available Market in USD)",
  "som": "string (Serviceable Obtainable Market in USD for Years 1-2)",
  "cagr": "string (Compound Annual Growth Rate)",
  "marketOverview": "string (Paragraph summarizing the industry landscape and growth drivers)",
  "verifiedFindings": [
    "string (Factual industry data point or verified macro trend)",
    "string",
    "string"
  ],
  "assumptionsToTest": [
    "string (Crucial commercial assumption that is currently unverified)",
    "string",
    "string"
  ],
  "trends": [
    { "title": "string", "description": "string" },
    { "title": "string", "description": "string" },
    { "title": "string", "description": "string" }
  ],
  "risks": [
    "string",
    "string"
  ]
}`;

  const geminiResponse = await callGeminiAPI(prompt, systemPrompt, true);
  if (geminiResponse && geminiResponse.tam && geminiResponse.verifiedFindings) {
    return { isDemoMode: false, data: geminiResponse };
  }

  // Realistic domain-aware fallback generator
  const industry = userIdea.industry || "B2B Software";
  return {
    isDemoMode: true,
    data: {
      tam: "US $84.2 Billion (Global Sector Footprint)",
      sam: "US $14.5 Billion (Digital & Modern Specialized Solutions)",
      som: "US $45 Million (Initial Regional Beachhead & Early Adopters)",
      cagr: "13.8% (2025 - 2031 Projected)",
      marketOverview: `The ${industry} market is undergoing a structural shift driven by automation, changing consumer behavior, and stricter cost-efficiency demands. Buyers are actively seeking specialized, lean alternatives over bloated legacy monoliths.`,
      verifiedFindings: [
        `Global investment and corporate spend in ${industry} has maintained double-digit CAGR over the past 3 fiscal years.`,
        "Adoption of specialized AI and automation workflows has risen by over 38% among mid-market operators.",
        "Over 60% of buyers report dissatisfaction with legacy solutions due to high pricing tiers and complex setup curves."
      ],
      assumptionsToTest: [
        `Assumption 1: Target customers in '${userIdea.targetAudience || "this segment"}' have sufficient discretionary budget to adopt a new tool without multi-department procurement approval.`,
        `Assumption 2: The proposed solution (${userIdea.title}) can lower implementation friction down to under 48 hours.`,
        "Assumption 3: Customers are willing to switch away from established alternatives if pricing is 20-30% more transparent."
      ],
      trends: [
        {
          title: "Convergence of AI & Vertical Workflows",
          description: "End users no longer want generic tools; they demand bespoke workflows tailored directly to their specific operational nuances."
        },
        {
          title: "Focus on Rapid Time-to-Value",
          description: "Solutions requiring months of onboarding are experiencing high churn. Products offering instant gratification within the first session dominate acquisition."
        },
        {
          title: "Consumerization of Enterprise Tools",
          description: "Even B2B purchasers now expect the clean, intuitive UX of modern consumer apps rather than clunky legacy dashboards."
        }
      ],
      risks: [
        "Rapid entrance of adjacent competitors bundling lightweight versions of this feature into existing platforms.",
        "Sales cycle elongation if targeting conservative enterprise buyers rather than agile SMBs or prosumers."
      ]
    }
  };
};
