import { callGeminiAPI, isGeminiConfigured } from '../services/geminiService.js';

// Pre-defined comprehensive curriculum for Learn & Grow module
export const CURRICULUM_MODULES = [
  {
    id: "mod_digital_marketing",
    title: "Digital Marketing Foundations",
    category: "Marketing",
    level: "Beginner",
    duration: "25 mins",
    icon: "Megaphone",
    description: "Master the core channels, metrics, and funnel architecture every early-stage founder needs to know.",
    lessons: [
      {
        id: "lesson_market_1",
        title: "The Modern Startup Marketing Funnel",
        readTime: "6 mins",
        content: `### Why Most Founders Get Marketing Wrong
Early-stage founders often treat marketing as something you do *after* building a product. In reality, marketing starts during problem discovery.

The modern startup funnel is not just a megaphone—it is a continuous loop often modeled as **AARRR (Pirate Metrics)**:
1. **Acquisition**: How do relevant potential users first discover your brand? (Organic search, social, cold outreach, word of mouth)
2. **Activation**: Do they experience the core value ("Aha! moment") on their first interaction?
3. **Retention**: Do they keep coming back over days, weeks, or months? (Retention is the real validator of product-market fit)
4. **Revenue**: How and when do they pay for your solution?
5. **Referral**: Do they actively invite peers or talk about your tool?

#### Practical Beginner Rule:
Never spend money on paid ads (Google / Meta) until you have acquired your first 10-20 customers through manual, non-scalable hustle (direct messages, communities, cold emails).`,
        assignment: "Identify 3 online communities (Reddit subreddits, Slack groups, Discord servers, or Facebook groups) where your exact target audience discusses their daily headaches. Bookmark them.",
        quiz: {
          id: "quiz_market_1",
          question: "Which metric in the AARRR funnel is the strongest true indicator of Product-Market Fit?",
          options: ["Acquisition (Total website visitors)", "Retention (Users returning consistently)", "Referral (Social shares)", "Ad impressions"],
          correctIndex: 1,
          explanation: "Acquisition can be bought with advertising, but Retention cannot be faked. If users don't return, no amount of marketing will save the business."
        }
      },
      {
        id: "lesson_market_2",
        title: "CAC, LTV & Unit Economics Simplified",
        readTime: "8 mins",
        content: `### Understanding Startup Unit Economics
Two metrics govern the survival of every commercial business:
- **CAC (Customer Acquisition Cost)**: Total sales & marketing spend divided by total customers acquired in that period.
- **LTV (Lifetime Value)**: The total net profit a customer delivers across their entire relationship with you.

#### The Golden Rule:
Your **LTV should be at least 3x your CAC (LTV:CAC ≥ 3:1)**. Furthermore, your payback period (months to recoup CAC) should ideally be under 12 months for healthy cash flow.

#### How to Calculate For Your Startup:
If you spend $300 on software/content creation and acquire 5 paying clients, your initial blended CAC is $60. If each client pays $30/month and stays for 8 months on average, your LTV is $240. Your ratio is 4:1—a strong healthy signal!`,
        assignment: "Draft an initial estimate of your target product price and what you believe a customer's lifetime relationship might be worth.",
        quiz: {
          id: "quiz_market_2",
          question: "What is the recommended minimum LTV to CAC ratio for a sustainable startup?",
          options: ["1:1 (Break even)", "2:1", "3:1 or higher", "10:1 minimum"],
          correctIndex: 2,
          explanation: "A 3:1 ratio provides enough margin buffer to cover operational overhead, support costs, and reinvestment into growth."
        }
      }
    ]
  },
  {
    id: "mod_branding_positioning",
    title: "Branding & Market Positioning",
    category: "Branding",
    level: "Beginner",
    duration: "30 mins",
    icon: "Target",
    description: "Learn how to stand out in a crowded market with razor-sharp positioning and irresistible value propositions.",
    lessons: [
      {
        id: "lesson_brand_1",
        title: "Crafting a Compelling Value Proposition",
        readTime: "7 mins",
        content: `### What is Positioning?
Positioning is not your logo or your brand colors. Positioning is **the mental shelf space you occupy in your prospect's brain relative to existing alternatives**.

#### The Steve Blank / April Dunford Positioning Template:
> *"We help [Target Audience] who struggle with [Specific Pain Point] by providing [Unique Solution] unlike [Main Competitor / Status Quo], because our product [Unique Benefit / Moat]."*

#### Example Breakdown:
- **Poor**: "We are an AI-powered project management platform for everyone." (Generic, invisible, zero punch)
- **High-Converting**: "We help independent video creators streamline client revisions 3x faster without messy email threads or lost Google Drive comments."`,
        assignment: "Write your startup's one-sentence value proposition using the April Dunford template above.",
        quiz: {
          id: "quiz_brand_1",
          question: "Why is positioning a startup as 'for everyone' usually fatal for beginners?",
          options: ["Because hosting costs will be too high", "Because a product for everyone resonates deeply with no one, making acquisition impossible", "Because investors only like B2B companies", "Because everyone already has a product"],
          correctIndex: 1,
          explanation: "Niche positioning allows you to craft messages that feel like mind-reading to a specific group, giving you high conversion and organic advocacy."
        }
      }
    ]
  },
  {
    id: "mod_seo_content",
    title: "SEO & High-Intent Content Marketing",
    category: "Content",
    level: "Intermediate",
    duration: "35 mins",
    icon: "Search",
    description: "Build an organic inbound engine that brings qualified leads without paying for every single click.",
    lessons: [
      {
        id: "lesson_seo_1",
        title: "Programmatic & Bottom-of-Funnel SEO",
        readTime: "8 mins",
        content: `### High-Intent vs. Low-Intent Traffic
Beginner bloggers write broad topics like "What is marketing?". This brings millions of curious students with zero intention of buying your product.

Early-stage startups must focus on **Bottom-of-Funnel (BOFU) Keywords**:
1. **Alternative To / Competitor vs Competitor**: "Notion alternative for legal briefs", "Mailchimp vs ConvertKit for newsletter authors".
2. **Use-Case Specific**: "best inventory software for mobile coffee trailers".
3. **Templates & Calculators**: Free tools that immediately solve 20% of their problem and introduce your product for the remaining 80%.`,
        assignment: "List 5 search queries that a potential buyer would type into Google the exact day they need your solution.",
        quiz: {
          id: "quiz_seo_1",
          question: "Which of the following is an example of a Bottom-of-Funnel (BOFU) high-intent search query?",
          options: ["What is cloud software?", "Top business trends 2026", "Best CRM for commercial real estate brokers", "How to start a business"],
          correctIndex: 2,
          explanation: "Specific use-case queries like 'Best CRM for commercial real estate brokers' indicate a prospect with high purchase urgency and an active budget."
        }
      }
    ]
  },
  {
    id: "mod_customer_acquisition",
    title: "First 100 Customers Playbook",
    category: "Sales",
    level: "Beginner to Intermediate",
    duration: "40 mins",
    icon: "Users",
    description: "Actionable, scrappy tactics to recruit your first 100 paying customers without spending a dime on ads.",
    lessons: [
      {
        id: "lesson_acq_1",
        title: "Doing Things That Don't Scale (Paul Graham Principle)",
        readTime: "9 mins",
        content: `### The Non-Scalable Secret of Unicorn Startups
Airbnb founders went door-to-door in New York taking professional photographs of host apartments. Stripe founders manually installed the code on users' laptops while sitting right next to them.

When you have zero reputation:
- Send 20 highly personalized cold emails or LinkedIn messages every morning.
- Offer white-glove onboarding: set up their accounts, migrate their data, and act like their personal concierge.
- Turn your first 10 users into raving fans; their case studies will sell your next 100 customers.`,
        assignment: "Draft a 4-sentence cold outreach email focused entirely on the recipient's pain point, asking for 10 minutes of feedback (not asking them to buy).",
        quiz: {
          id: "quiz_acq_1",
          question: "What is the primary goal of your first 10-20 customer interactions?",
          options: ["Maximize immediate revenue", "Deeply learn their pain points and iterate the product until they love it", "Scale an automated affiliate program", "Sell long-term equity"],
          correctIndex: 1,
          explanation: "In the earliest phase, learning speed and achieving delight are infinitely more valuable than early fractional revenue."
        }
      }
    ]
  }
];

export const runLearningAgent = async (userIdea, knowledgeLevel = "Beginner") => {
  const systemPrompt = `You are the Startup Learning Agent, an empathetic yet rigorous entrepreneurship mentor.
Your job is to recommend a personalized learning curriculum for the user based on their specific startup idea and their knowledge level (${knowledgeLevel}).
Always provide:
1. Knowledge evaluation summary.
2. 3 Recommended specific learning modules tailored directly to their industry and business model.
3. 2 Practical beginner tasks they can execute within 48 hours.
4. Top 3 common marketing pitfalls for this type of business.`;

  const prompt = `User Startup Idea:
Title: ${userIdea.title}
Industry: ${userIdea.industry}
Problem: ${userIdea.problem}
Solution: ${userIdea.solution}
Target Audience: ${userIdea.targetAudience}
User Self-Identified Knowledge Level: ${knowledgeLevel}

Generate a personalized learning recommendation in JSON format matching this schema:
{
  "userLevel": "${knowledgeLevel}",
  "diagnosticSummary": "string",
  "recommendedModules": [
    {
      "moduleTitle": "string",
      "whyImportantForThisIdea": "string",
      "keyConceptsToMaster": ["string", "string"],
      "actionTask": "string"
    }
  ],
  "immediate48HourTasks": [
    {
      "title": "string",
      "estimatedMinutes": 30,
      "deliverable": "string"
    }
  ],
  "commonMarketingPitfalls": ["string", "string", "string"]
}`;

  const geminiResponse = await callGeminiAPI(prompt, systemPrompt, true);
  if (geminiResponse && geminiResponse.recommendedModules) {
    return { isDemoMode: false, data: geminiResponse };
  }

  // High-fidelity fallback tailored to user's idea
  return {
    isDemoMode: true,
    data: {
      userLevel: knowledgeLevel,
      diagnosticSummary: `As a ${knowledgeLevel} founder building for the ${userIdea.industry || "emerging"} market, your biggest leverage point is mastering customer discovery and low-cost initial customer acquisition before investing heavily into product development.`,
      recommendedModules: [
        {
          moduleTitle: "Target Audience Validation & Customer Interviews",
          whyImportantForThisIdea: `For ${userIdea.title || "your startup"}, talking to actual potential buyers in ${userIdea.industry || "this sector"} will prevent building features that nobody is willing to pay for.`,
          keyConceptsToMaster: ["The Mom Test interview framework", "Separating polite compliments from real buying intent", "Identifying latent pain vs active search"],
          actionTask: "Reach out to 5 target prospects and conduct a 15-minute problem interview without pitching your solution."
        },
        {
          moduleTitle: "Bottom-of-Funnel Positioning & Value Proposition",
          whyImportantForThisIdea: "Clarifies why a prospective client should choose you over incumbent manual processes or competitors.",
          keyConceptsToMaster: ["Differentiation moats", "Headline copywriting", "Overcoming customer switching friction"],
          actionTask: "Write 3 distinct headline variations for your future landing page and test them with target peers."
        },
        {
          moduleTitle: "Scrappy First-10-Customer Outbound Engine",
          whyImportantForThisIdea: "Guarantees you do not rely on paid ads or wait passively for people to discover your website.",
          keyConceptsToMaster: ["Cold email and LinkedIn social selling", "Community engagement without spamming", "Concierge onboarding"],
          actionTask: "Build a spreadsheet of 25 qualified leads with verified contact details."
        }
      ],
      immediate48HourTasks: [
        {
          title: "Identify 3 Niche Online Waterholes",
          estimatedMinutes: 25,
          deliverable: "Links to 3 forums, subreddits, or Discord channels where your buyers hang out."
        },
        {
          title: "Draft 1-Page Customer Problem Hypothesis",
          estimatedMinutes: 30,
          deliverable: "A bulleted summary of the top 3 daily frustrations your buyers experience."
        }
      ],
      commonMarketingPitfalls: [
        "Spending money on Meta or Google Ads before validating that people love the value proposition.",
        "Targeting 'everyone' instead of dominating one ultra-narrow beachhead market first.",
        "Confusing polite positive feedback from friends with actual willingness to pay or sign contracts."
      ]
    }
  };
};
