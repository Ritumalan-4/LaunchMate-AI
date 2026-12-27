import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.join(__dirname, '..', 'data');
const DB_FILE = path.join(DATA_DIR, 'db.json');

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

// Initial seed data with a realistic startup project
const defaultSeed = {
  projects: [
    {
      id: "proj_ecopack_101",
      title: "EcoPack AI",
      tagline: "Smart Biodegradable Food Packaging for Cloud Kitchens & Takeaways",
      industry: "Sustainable Packaging / FoodTech",
      targetAudience: "Cloud kitchen operators, eco-conscious QSR brands, and food delivery platforms",
      problem: "Food delivery generates 8+ million tons of single-use plastic waste annually. Existing eco-friendly packaging is either 3x more expensive, sogs up hot meals, or fails food safety standards.",
      solution: "A smart cassava-and-bamboo fiber packaging line with proprietary moisture-resistant plant coating, engineered at 25% lower cost than bagasse, with an AI portal for restaurants to optimize order-based packaging sizes.",
      uniqueValue: "Thermal heat retention for 45 minutes without condensation, zero microplastics, composts in 60 days, competitively priced with traditional plastic.",
      monetization: "B2B wholesale subscriptions for restaurant chains + pay-per-order supply drop for small cloud kitchens.",
      stage: "Idea Validation & Prototype",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      validationScore: 84,
      readinessScore: 78,
      completedSteps: ["ideation", "market_research", "competitor_analysis", "customer_profiling", "validation", "roadmap"],
      analysis: {
        marketResearch: {
          tam: "US $148.5 Billion",
          sam: "US $32.4 Billion (Eco-friendly Food Delivery Packaging)",
          som: "US $180 Million (Tier-1 Cloud Kitchens in initial 3 target markets)",
          cagr: "14.2% (2024-2030)",
          marketOverview: "The rapid surge in on-demand food delivery coupled with aggressive municipal bans on single-use EPS/plastics creates an unprecedented growth window for functional, low-cost bio-alternatives.",
          verifiedFindings: [
            "Over 65 countries have enacted single-use food plastic bans or extended producer responsibility (EPR) laws as of 2024.",
            "74% of delivery consumers in urban hubs report willingness to pay a 3-5% green surcharge for truly plastic-free takeout.",
            "Cloud kitchen density grew by 24% year-over-year in metropolitan delivery corridors."
          ],
          assumptionsToTest: [
            "Assumption: Kitchen managers will switch suppliers for a mere 5% margin saving if delivery reliability is equal.",
            "Assumption: Bamboo-cassava coating will hold oily curries and gravies at 85°C without flavor alteration.",
            "Assumption: Regional composting facilities accept and process this grade without industrial autoclave equipment."
          ],
          trends: [
            { title: "EPR Regulatory Crackdowns", description: "Food aggregators (UberEats, DoorDash, Swiggy, Zomato) are mandating sustainable packaging standards from partner restaurants." },
            { title: "Shift to Cloud Kitchen Economics", description: "Shared kitchens prioritize stackability, heat-locking seals, and brand-customizable packaging over generic boxes." },
            { title: "Plant-Fiber Cost Parity", description: "New agricultural byproduct synthesis is driving production costs down towards petro-plastic parity." }
          ],
          risks: [
            "Supply chain volatility for raw cassava pulp during off-season harvests.",
            "Aggressive price dumping from legacy plastic manufacturers offering bulk rebates."
          ]
        },
        competitorAnalysis: {
          competitors: [
            {
              name: "Vegware / Novolex",
              type: "Established Global Player",
              pricing: "Premium ($0.45 - $0.75 / unit)",
              target: "Corporate cafeterias & high-end organic delis",
              strengths: "Global distribution networks, certified compostability certifications (BPI, EN 13432).",
              weaknesses: "Requires industrial composting facilities; high price point prohibits low-margin takeout kitchens."
            },
            {
              name: "Eco-Products",
              type: "Commercial Supplier",
              pricing: "Mid-to-High ($0.35 - $0.60 / unit)",
              target: "Fast-casual restaurant chains",
              strengths: "Broad catalog of sugarcane bagasse and PLA containers.",
              weaknesses: "PLA melts under hot soups/gravies; customer complaints regarding soggy food after 30 mins delivery."
            },
            {
              name: "Local Unbranded Pulp Makers",
              type: "Commodity Producers",
              pricing: "Budget ($0.15 - $0.25 / unit)",
              target: "Street food vendors & small eateries",
              strengths: "Low upfront cost, immediate local cash purchase.",
              weaknesses: "No quality consistency, zero thermal insulation, oil leaks through seams."
            }
          ],
          swot: {
            strengths: ["Proprietary plant moisture coating", "Lower raw material cost using agri-waste cassava", "Heat seal preserves crispness"],
            weaknesses: ["Early-stage brand recognition", "Initial minimum manufacturing batch limitations"],
            opportunities: ["Exclusive packaging partnership with food delivery platforms", "Co-branded packaging incentives for green restaurant badges"],
            threats: ["Greenwashing counter-narratives", "Large packaging incumbents launching bio-subsidized lines"]
          },
          marketGaps: [
            "Affordable hot-soup / oil-resistant containers that do not require plastic lining or fluorinated PFAS chemicals.",
            "Dynamic on-demand supply drops tailored for micro-cloud kitchens with limited storage space."
          ],
          differentiationStrategy: "Focus exclusively on delivery-proof performance (no sogginess for 45 mins) and deliver via automated weekly restock subscriptions directly to dark kitchens."
        },
        customerProfiling: {
          targetAudienceSummary: "Cloud kitchen founders, operations directors of multi-brand restaurant groups, and eco-conscious food brand managers looking to pass local packaging compliance without destroying operating margins.",
          personas: [
            {
              name: "Rahul Mehta (The Lean Cloud Kitchen Operator)",
              role: "Founder & Operations Lead, 3 Cloud Kitchen Brands",
              age: "33",
              budget: "$1,800/month on packaging materials",
              quote: "If soup leaks into the bag once, that customer leaves a 1-star review and never comes back. I need leakproof boxes that don't cost half my margin.",
              painPoints: [
                "Bio-containers become soggy and warp within 20 minutes of hot delivery",
                "High supplier MOQs tie up tight cash reserves in physical box inventory",
                "New municipal fines for plastic bags and styrofoam boxes"
              ],
              motivations: [
                "Wants 'Eco-Friendly' platform badge on delivery apps to boost CTR by 15%",
                "Needs guaranteed weekly doorstep deliveries without managing warehouse inventory"
              ]
            },
            {
              name: "Maya Chen (The Sustainable Fast-Casual Brand Manager)",
              role: "Head of Brand Experience, FreshBowl Cafe Chain (8 locations)",
              age: "29",
              budget: "$9,000/month packaging spend",
              quote: "Our whole brand is about wellness and earth-first eating. Serving organic acai in petroleum plastic destroys our customer trust.",
              painPoints: [
                "Difficulty finding custom-printed sustainable containers with vibrant non-toxic inks",
                "Customers complain about lack of genuine home-compostability"
              ],
              motivations: [
                "Wants Instagram-worthy packaging aesthetics that consumers photograph and share",
                "Verifiable carbon footprint reduction metrics for sustainability reporting"
              ]
            }
          ],
          surveyQuestions: [
            { id: "q1", question: "What is your biggest frustration with current sustainable packaging options?", options: ["High cost", "Food gets soggy/leaks", "High minimum order quantities", "Slow delivery restock"] },
            { id: "q2", question: "How much extra per unit would you pay for packaging guaranteed to keep food hot and crispy for 45 mins?", options: ["$0.00 (Must match plastic)", "$0.02 - $0.05", "$0.06 - $0.10", "More than $0.10"] },
            { id: "q3", question: "Does your delivery platform (e.g., DoorDash, UberEats, Zomato) award visibility badges for eco-packaging?", options: ["Yes, and it drives orders", "Yes, but impact is unclear", "No, but I wish they did"] }
          ],
          interviewGuide: [
            { step: "Warmup", prompt: "Can you walk me through how you order and store packaging in your kitchen right now?" },
            { step: "Problem Discovery", prompt: "Tell me about the last time a customer complained about packaging during delivery. What happened?" },
            { step: "Price Testing", prompt: "If you could eliminate food sogginess while complying with single-use bans, what would that be worth to your monthly bottom line?" }
          ]
        },
        ideaValidation: {
          overallScore: 84,
          verdict: "High Potential — Proceed to Pilot Testing",
          breakdown: {
            desirability: 88,
            feasibility: 79,
            viability: 85,
            defensibility: 82
          },
          summary: "EcoPack AI addresses a massive, regulation-driven market need with severe customer pain around sogginess and high costs. Problem-solution fit is strong, provided the proprietary coating meets safety certifications.",
          criticalAssumptions: [
            { assumption: "Cassava starch formulation achieves commercial food safety certification (FDA/FSSAI/EU) without PFAs.", riskLevel: "High", validationMethod: "Commission 3rd-party lab toxicity and migration testing." },
            { assumption: "Cloud kitchens will commit to 3-month subscription contracts for guaranteed delivery.", riskLevel: "Medium", validationMethod: "Pre-sell 10 trial pilot bundles with signed Letter of Intent (LOI)." },
            { assumption: "Cost of raw cassava byproduct remains stable across monsoons.", riskLevel: "Medium", validationMethod: "Secure supplier contracts with agricultural cooperatives." }
          ],
          mvpTestingPlans: [
            {
              method: "Concierge Restaurant Pilot (Smoke Test)",
              duration: "2 Weeks",
              cost: "< $200",
              steps: "Hand-produce 250 sample meal boxes with coating, distribute to 5 local delivery kitchens, track customer feedback ratings over 100 actual orders."
            },
            {
              method: "B2B Waitlist Landing Page with Pricing Tiers",
              duration: "7 Days",
              cost: "< $50",
              steps: "Launch a high-converting landing page showcasing thermal heat retention video and calculator. Target 50 cloud kitchen owners via LinkedIn outreach."
            }
          ]
        },
        startupRoadmap: {
          currentPhase: 2,
          phases: [
            {
              id: "phase_1",
              title: "Phase 1: Problem & Regulatory Discovery",
              duration: "Weeks 1 - 2",
              status: "completed",
              milestone: "15 Kitchen Interviews & Material Feasibility Confirmed",
              tasks: [
                { id: "t101", title: "Interview 15 cloud kitchen operations managers", completed: true, priority: "High" },
                { id: "t102", title: "Map municipal single-use ban deadlines in top 3 target cities", completed: true, priority: "High" },
                { id: "t103", title: "Document competitor leak benchmarks across 5 hot soup dishes", completed: true, priority: "Medium" }
              ]
            },
            {
              id: "phase_2",
              title: "Phase 2: Prototype Lab Testing & Pilot LOIs",
              duration: "Weeks 3 - 5",
              status: "in_progress",
              milestone: "Certified Food-Grade Lab Batch + 5 Signed Letters of Intent",
              tasks: [
                { id: "t201", title: "Submit cassava-bamboo coated box for migration and heat testing", completed: true, priority: "Urgent" },
                { id: "t202", title: "Draft standard Letter of Intent (LOI) for 500-unit restaurant trial", completed: false, priority: "High" },
                { id: "t203", title: "Record 45-minute heat and steam retention comparison video", completed: false, priority: "Medium" },
                { id: "t204", title: "Calculate unit COGS at 10,000 unit batch volume", completed: false, priority: "High" }
              ]
            },
            {
              id: "phase_3",
              title: "Phase 3: Live Kitchen MVP & Feedback Loop",
              duration: "Weeks 6 - 8",
              status: "upcoming",
              milestone: "1,000 Live Takeout Deliveries with < 1% Complaint Rate",
              tasks: [
                { id: "t301", title: "Distribute 200 boxes each to 5 partner cloud kitchens", completed: false, priority: "High" },
                { id: "t302", title: "Implement QR code feedback loop on box lid for delivery end-consumers", completed: false, priority: "Medium" },
                { id: "t303", title: "Analyze delivery driver transit condensation logs", completed: false, priority: "Low" }
              ]
            },
            {
              id: "phase_4",
              title: "Phase 4: Commercial Launch & Platform Integrations",
              duration: "Weeks 9 - 12",
              status: "upcoming",
              milestone: "$15,000 Monthly Recurring Revenue (MRR)",
              tasks: [
                { id: "t401", title: "Launch B2B ordering portal with recurring auto-restock subscriptions", completed: false, priority: "High" },
                { id: "t402", title: "Apply for delivery aggregator green partner supplier roster", completed: false, priority: "High" },
                { id: "t403", title: "Begin cold outbound campaign to top 50 regional franchise operators", completed: false, priority: "Medium" }
              ]
            }
          ],
          businessModel: {
            valueProposition: "Deliver hot food crisply without plastic guilt, at price parity with legacy packaging.",
            revenueStreams: [
              "Monthly recurring supply subscriptions for cloud kitchens ($450 - $2,500/mo)",
              "Custom branded eco-packaging design & printing premium (+18% margin)",
              "Bulk supply drops to delivery aggregators' partner stores"
            ],
            costDrivers: [
              "Cassava byproduct raw pulp and bamboo fiber procurement",
              "Tooling and thermoforming mold manufacturing",
              "Regional logistics and warehousing"
            ],
            channels: [
              "Direct sales to cloud kitchen aggregators (Rebel Foods, Kitopi, Ghost Kitchens)",
              "Partnership with food delivery app restaurant portals",
              "Food industry trade expos and eco-packaging conferences"
            ]
          }
        }
      }
    }
  ],
  learningProgress: {
    completedLessons: ["lesson_market_1", "lesson_seo_1"],
    quizScores: {
      "quiz_market_1": 100,
      "quiz_seo_1": 85
    },
    streakDays: 4,
    xpPoints: 350
  },
  chatHistory: [
    {
      id: "msg_1",
      sender: "assistant",
      agentRole: "Orchestrator",
      agentName: "LaunchMate Orchestrator",
      content: "Welcome to LaunchMate AI! I coordinate 6 specialized startup agents to help you learn, validate, and launch your business. How can I assist you with your startup idea today?",
      timestamp: new Date(Date.now() - 3600000).toISOString()
    }
  ]
};

// Storage helper functions
export const getDatabase = () => {
  try {
    if (!fs.existsSync(DB_FILE)) {
      fs.writeFileSync(DB_FILE, JSON.stringify(defaultSeed, null, 2), 'utf-8');
      return defaultSeed;
    }
    const content = fs.readFileSync(DB_FILE, 'utf-8');
    return JSON.parse(content);
  } catch (err) {
    console.error("Error reading database file, using in-memory state:", err);
    return defaultSeed;
  }
};

export const saveDatabase = (data) => {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf-8');
    return true;
  } catch (err) {
    console.error("Error writing database file:", err);
    return false;
  }
};

// Specific accessors
export const getProjects = () => {
  const db = getDatabase();
  return db.projects || [];
};

export const getProjectById = (id) => {
  const projects = getProjects();
  return projects.find(p => p.id === id) || projects[0] || null;
};

export const createProject = (projectData) => {
  const db = getDatabase();
  const newProject = {
    id: `proj_${Date.now()}`,
    title: projectData.title || "Untitled Startup Idea",
    tagline: projectData.tagline || "",
    industry: projectData.industry || "General Tech",
    targetAudience: projectData.targetAudience || "",
    problem: projectData.problem || "",
    solution: projectData.solution || "",
    uniqueValue: projectData.uniqueValue || "",
    monetization: projectData.monetization || "",
    stage: projectData.stage || "Ideation",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    validationScore: projectData.validationScore || null,
    readinessScore: projectData.readinessScore || 20,
    completedSteps: ["ideation"],
    analysis: {}
  };

  db.projects.unshift(newProject);
  saveDatabase(db);
  return newProject;
};

export const updateProject = (id, updates) => {
  const db = getDatabase();
  const index = db.projects.findIndex(p => p.id === id);
  if (index === -1) return null;

  db.projects[index] = {
    ...db.projects[index],
    ...updates,
    updatedAt: new Date().toISOString()
  };
  saveDatabase(db);
  return db.projects[index];
};

export const deleteProject = (id) => {
  const db = getDatabase();
  db.projects = db.projects.filter(p => p.id !== id);
  saveDatabase(db);
  return true;
};

export const getLearningProgress = () => {
  const db = getDatabase();
  return db.learningProgress || { completedLessons: [], quizScores: {}, streakDays: 1, xpPoints: 50 };
};

export const updateLearningProgress = (updates) => {
  const db = getDatabase();
  db.learningProgress = {
    ...db.learningProgress,
    ...updates
  };
  saveDatabase(db);
  return db.learningProgress;
};

export const getChatHistory = (projectId) => {
  const db = getDatabase();
  return db.chatHistory || [];
};

export const addChatMessage = (message) => {
  const db = getDatabase();
  if (!db.chatHistory) db.chatHistory = [];
  const fullMessage = {
    id: `msg_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
    timestamp: new Date().toISOString(),
    ...message
  };
  db.chatHistory.push(fullMessage);
  saveDatabase(db);
  return fullMessage;
};
