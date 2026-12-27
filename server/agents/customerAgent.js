import { callGeminiAPI } from '../services/geminiService.js';

export const runCustomerAgent = async (userIdea) => {
  const systemPrompt = `You are the Customer Profiling Agent for LaunchMate AI.
Your role is to deeply analyze the user's target market, construct realistic, emotionally grounded customer personas, map their daily frustrations and buying triggers, and generate ready-to-use survey and interview scripts to test demand in the real world.`;

  const prompt = `Develop customer profiles for:
Title: ${userIdea.title}
Industry: ${userIdea.industry}
Target Audience: ${userIdea.targetAudience}
Problem: ${userIdea.problem}
Solution: ${userIdea.solution}

Return a JSON document matching this structure:
{
  "targetAudienceSummary": "string (Crisp overview of the primary market segment)",
  "personas": [
    {
      "name": "string (Persona Name and Archetype)",
      "role": "string",
      "age": "string",
      "budget": "string",
      "quote": "string (A realistic sentence they would say about their frustration)",
      "painPoints": ["string", "string", "string"],
      "motivations": ["string", "string"]
    },
    {
      "name": "string",
      "role": "string",
      "age": "string",
      "budget": "string",
      "quote": "string",
      "painPoints": ["string", "string", "string"],
      "motivations": ["string", "string"]
    }
  ],
  "surveyQuestions": [
    {
      "id": "q1",
      "question": "string",
      "options": ["string", "string", "string", "string"]
    },
    {
      "id": "q2",
      "question": "string",
      "options": ["string", "string", "string", "string"]
    },
    {
      "id": "q3",
      "question": "string",
      "options": ["string", "string", "string", "string"]
    }
  ],
  "interviewGuide": [
    {
      "step": "Warmup & Context",
      "prompt": "string"
    },
    {
      "step": "Digging into the Pain",
      "prompt": "string"
    },
    {
      "step": "Current Workarounds & Cost",
      "prompt": "string"
    },
    {
      "step": "Validation & Willingness to Pay",
      "prompt": "string"
    }
  ]
}`;

  const geminiResponse = await callGeminiAPI(prompt, systemPrompt, true);
  if (geminiResponse && geminiResponse.personas && geminiResponse.interviewGuide) {
    return { isDemoMode: false, data: geminiResponse };
  }

  // Realistic fallback customized to idea
  const audience = userIdea.targetAudience || "Modern Professionals and Teams";
  return {
    isDemoMode: true,
    data: {
      targetAudienceSummary: `Primary focus is on early adopters within ${audience} who experience intense daily friction from fragmented workflows, high costs, or lack of accessible guidance.`,
      personas: [
        {
          name: "Alex Rivera (The Overwhelmed Practitioner)",
          role: "Solo Operator / Department Lead",
          age: "31",
          budget: "$50 - $250/month discretionary software spend",
          quote: "I spend more time wrestling with messy workarounds and disjointed tools than actually serving my customers or growing my revenue.",
          painPoints: [
            "Wasting 8+ hours every week on repetitive manual coordination.",
            "High learning curve of existing legacy tools causing analysis paralysis.",
            "Fear of making costly strategic mistakes due to lack of domain clarity."
          ],
          motivations: [
            "Reclaiming billable hours and mental bandwidth for high-leverage growth.",
            "A fast, intuitive setup that delivers immediate results on day one."
          ]
        },
        {
          name: "Samantha Lee (The Ambitious Builder)",
          role: "Aspiring Founder & Creative Strategist",
          age: "26",
          budget: "$30 - $100/month initial budget",
          quote: "I have the passion and energy, but I need clear, step-by-step guidance so I don't burn my savings on the wrong assumptions.",
          painPoints: [
            "Overwhelmed by conflicting advice on social media and generic blog posts.",
            "Difficulty separating polite encouragement from real, validated customer demand.",
            "Budget constraints make enterprise-tier software completely out of reach."
          ],
          motivations: [
            "Building a sustainable, revenue-generating venture with confidence.",
            "Having an AI co-pilot that acts like an experienced mentor in their corner."
          ]
        }
      ],
      surveyQuestions: [
        {
          id: "q1",
          question: `When dealing with ${userIdea.problem ? userIdea.problem.substring(0, 80) : "this operational challenge"}, what is currently your biggest headache?`,
          options: [
            "Takes too much manual time",
            "Existing tools are way too expensive",
            "Lack of proper knowledge or clear steps",
            "Poor accuracy or frequent errors"
          ]
        },
        {
          id: "q2",
          question: "How are you currently solving or working around this problem today?",
          options: [
            "Manual spreadsheets / custom documents",
            "Paying for an expensive legacy tool",
            "Hiring freelancers / contractors",
            "Ignoring it because there is no good solution"
          ]
        },
        {
          id: "q3",
          question: "If a dedicated tool solved this completely with guaranteed reliability, what would you be willing to pay monthly?",
          options: [
            "$0 (Only willing to use a free tool)",
            "$19 - $49 / month",
            "$50 - $149 / month",
            "$150+ / month"
          ]
        }
      ],
      interviewGuide: [
        {
          step: "Warmup & Context",
          prompt: "Could you walk me through your typical workflow when you encounter this challenge during the week?"
        },
        {
          step: "Digging into the Pain",
          prompt: "Tell me about the most frustrating experience you had with this in the past 30 days. What specifically went wrong?"
        },
        {
          step: "Current Workarounds & Cost",
          prompt: "How much time or money do you estimate you lose each week trying to patch together existing fixes?"
        },
        {
          step: "Validation & Willingness to Pay",
          prompt: "If you had a magic wand that solved this tomorrow, what is the single metric or outcome that would make you immediately pull out your credit card?"
        }
      ]
    }
  };
};
