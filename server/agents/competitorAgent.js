import { callGeminiAPI } from '../services/geminiService.js';

export const runCompetitorAgent = async (userIdea) => {
  const systemPrompt = `You are the Competitor Analysis Agent for LaunchMate AI.
Your role is to scout direct and indirect competitors, dissect their pricing, strengths, and blind spots, identify market white spaces, and formulate defensible differentiation strategies for early-stage founders.`;

  const prompt = `Perform competitor research for:
Title: ${userIdea.title}
Industry: ${userIdea.industry}
Target Audience: ${userIdea.targetAudience}
Problem: ${userIdea.problem}
Solution: ${userIdea.solution}
Unique Value: ${userIdea.uniqueValue}

Output a detailed JSON object conforming to:
{
  "competitors": [
    {
      "name": "string (Competitor Name / Archetype)",
      "type": "string (e.g. Incumbent Market Leader, Venture-Backed Startup, or Legacy Workaround)",
      "pricing": "string",
      "target": "string",
      "strengths": "string",
      "weaknesses": "string"
    }
  ],
  "swot": {
    "strengths": ["string", "string"],
    "weaknesses": ["string", "string"],
    "opportunities": ["string", "string"],
    "threats": ["string", "string"]
  },
  "marketGaps": [
    "string (Underserved user segment or neglected functionality)",
    "string"
  ],
  "differentiationStrategy": "string (Concrete advice on how the startup should position itself to win)"
}`;

  const geminiResponse = await callGeminiAPI(prompt, systemPrompt, true);
  if (geminiResponse && geminiResponse.competitors && geminiResponse.swot) {
    return { isDemoMode: false, data: geminiResponse };
  }

  // Realistic fallback customized to idea
  const title = userIdea.title || "Your Venture";
  return {
    isDemoMode: true,
    data: {
      competitors: [
        {
          name: "Incumbent Market Leader (e.g., Enterprise Suite)",
          type: "Established Legacy Brand",
          pricing: "High ($200 - $1,000+/mo, annual lock-in)",
          target: "Mid-to-large enterprises with dedicated IT teams",
          strengths: "Huge global sales force, deep brand trust, extensive integrations.",
          weaknesses: "Overly complex UI, bloated feature bloat, high onboarding overhead, sluggish innovation."
        },
        {
          name: "Venture-Backed Challenger",
          type: "Fast-Growth Scaleup",
          pricing: "Mid-tier ($49 - $149/mo)",
          target: "Tech-savvy growth startups and agencies",
          strengths: "Modern UI, slick viral branding, active product updates.",
          weaknesses: "Neglects beginner-friendly onboarding, prioritizes enterprise up-selling over core customer support."
        },
        {
          name: "Manual Workarounds (Spreadsheets & DIY)",
          type: "Status Quo Alternative",
          pricing: "Free / Incidental ($0 - $20/mo)",
          target: "Early stage operators and cost-conscious beginners",
          strengths: "Zero barrier to start, infinitely customizable, no software commitment.",
          weaknesses: "Prone to human error, impossible to scale, wastes 10+ hours per week of manual labor."
        }
      ],
      swot: {
        strengths: [
          `Focused specifically on ${userIdea.targetAudience || "the core niche"}, eliminating unneeded complexity.`,
          "Agile deployment speed and direct founder-led customer support.",
          `Proprietary approach: ${userIdea.uniqueValue || "High-efficiency modern workflow"}`
        ],
        weaknesses: [
          "Zero historical brand authority and initial lack of public case studies.",
          "Limited initial feature catalog compared to 10-year incumbent suites."
        ],
        opportunities: [
          "Capturing the underserved long-tail of beginners and SMBs priced out by incumbents.",
          "Building an organic, highly loyal community around the founder's transparent journey."
        ],
        threats: [
          "Incumbents reducing entry prices or releasing lightweight companion apps.",
          "Customer hesitation to trust mission-critical workflows to an unproven early startup."
        ]
      },
      marketGaps: [
        `Lack of an intuitive, affordable solution designed expressly for ${userIdea.targetAudience || "this specific target audience"}.`,
        "Most existing tools force users through lengthy setup calls rather than offering instant self-serve utility."
      ],
      differentiationStrategy: `Do not fight incumbents on total feature count. Win by being 10x faster to set up, 50% more affordable for early operators, and obsessively tailored to the single most acute pain point of ${userIdea.targetAudience || "your core users"}.`
    }
  };
};
