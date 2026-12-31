import type {
  ApiEndpointDoc,
  FeatureItem,
  PersonaProfile,
  ProblemMatrixRow,
  RoadmapPhase,
  ScreenshotSlotData,
  SdgAlignmentRow,
  StudentMetadata,
  TechStackItem,
} from '../types/capstone';

export const DEFAULT_METADATA: StudentMetadata = {
  studentName: '[Student Full Name]',
  rollNumber: '[Roll Number / Registration ID]',
  studentEmail: '[student.email@institution.edu]',
  institutionName: '[College / University Name]',
  departmentDegree: '[Department & Degree Program, e.g., B.Tech Computer Engineering]',
  academicYear: '[Academic Year, e.g., 2025–2026]',
  batchCohort: '[Lenovo LEAP Cohort / Batch ID]',
  mentorName: '[Faculty / Program Mentor Name]',
  submissionDate: '[DD Month YYYY]',
  githubRepoUrl: '[https://github.com/your-username/ghumo-capstone]',
  liveDemoUrl: '[Optional: https://your-deployed-app-url]',
  repositoryBranch: 'main',
  licenseType: 'MIT License',
};

export const SDG_ALIGNMENT_ROWS: SdgAlignmentRow[] = [
  {
    target: 'Target 11.2',
    focus: 'Safe, affordable, and sustainable transport systems',
    ghumoMechanism:
      'Prioritizes information on public rail, state-transport buses (MSRTC), shared local transit, and walkable routes alongside private transport estimates.',
    expectedOutcome:
      'Helps budget and group travellers consider lower-emission regional transit options rather than defaulting solely to private vehicles.',
  },
  {
    target: 'Target 11.3',
    focus: 'Inclusive and sustainable urbanization and settlement planning',
    ghumoMechanism:
      'Surfaces lesser-known towns, rural heritage sites, and off-peak destinations alongside heavily visited urban gateways.',
    expectedOutcome:
      'Encourages balanced visitor distribution across Maharashtra, reducing seasonal crowding pressure on a narrow set of hill stations and cities.',
  },
  {
    target: 'Target 11.4',
    focus: 'Protect and safeguard cultural and natural heritage',
    ghumoMechanism:
      'Pairs destination discovery with concise responsible-tourism guidelines covering heritage etiquette, plastic reduction, local wildlife respect, and trail preservation.',
    expectedOutcome:
      'Builds traveller awareness of conservation expectations before arrival at caves, forts, coastal zones, and biodiversity pockets.',
  },
  {
    target: 'Target 11.a',
    focus: 'Positive economic, social, and environmental links across urban and rural areas',
    ghumoMechanism:
      'Highlights community-run homestays, local artisans, regional eateries, and verified village guides in smaller destinations.',
    expectedOutcome:
      'Encourages tourism expenditure to reach local families and micro-enterprises outside metropolitan hubs.',
  },
];

export const PROBLEM_MATRIX_ROWS: ProblemMatrixRow[] = [
  {
    challenge: 'Fragmented trip discovery and itinerary planning',
    whereObserved: 'Across Maharashtra weekend circuits and multi-city routes in India',
    affectedGroup: 'Solo travellers, students, families, first-time regional visitors',
    consequence: 'Hours spent switching between blogs, maps, reviews, and spreadsheets; unrealistic travel schedules.',
  },
  {
    challenge: 'Lack of personalized, context-aware recommendations',
    whereObserved: 'Generic travel portals and static "top 10" listicles',
    affectedGroup: 'Budget-conscious travellers, eco-minded tourists, travellers with specific interests',
    consequence: 'Plans ignore season, travel pace, group size, accessibility, and individual budget ceilings.',
  },
  {
    challenge: 'Over-concentration at popular hotspots',
    whereObserved: 'Peak-season hubs such as Lonavala, Mahabaleshwar, Matheran, and Alibaug',
    affectedGroup: 'Local civic bodies, host residents, natural habitats, and visitors',
    consequence: 'Traffic bottlenecks, water and waste strain, inflated peak pricing, and diminished travel experience.',
  },
  {
    challenge: 'Limited visibility of lesser-known destinations',
    whereObserved: 'Konkan interior villages, Marathwada heritage towns, Vidarbha eco-belts, rural forts',
    affectedGroup: 'Local homestays, guides, craftspeople, and curious travellers',
    consequence: 'Missed livelihood opportunities for smaller communities while iconic spots bear excessive load.',
  },
  {
    challenge: 'Budget uncertainty and group expense friction',
    whereObserved: 'College trips, friend groups, and joint family outings',
    affectedGroup: 'Trip organizers and every contributing group member',
    consequence: 'Unexpected cost overruns, messy chat-thread records, confusion over shared splits, and delayed settlements.',
  },
];

export const PERSONA_PROFILES: PersonaProfile[] = [
  {
    persona: 'Student & Youth Group Travellers',
    travelContext: 'Short weekend treks, fort circuits, or semester-break road trips across Maharashtra',
    primaryPainPoint: 'Strict pocket-money budgets and tracking shared expenses across 4–10 friends',
    ghumoValue: 'Fast itinerary drafts aligned to budget limits plus clear, transparent split-settlement tracking.',
  },
  {
    persona: 'Families & Multi-Generational Groups',
    travelContext: 'Heritage tours, coastal retreats, and festive regional travel',
    primaryPainPoint: 'Balancing comfort, travel pacing, reliable transport details, and consolidated schedules',
    ghumoValue: 'Centralized trip view covering stay notes, pacing-friendly itineraries, and estimated total budgets.',
  },
  {
    persona: 'Responsible & Offbeat Explorers',
    travelContext: 'Solo or small-group trips seeking culture, nature, and regional cuisine',
    primaryPainPoint: 'Difficulty discovering credible lesser-known towns and practising low-impact travel',
    ghumoValue: 'Contextual discovery of heritage villages paired with practical sustainability reminders.',
  },
  {
    persona: 'Local Communities & Small Hosts (Indirect Beneficiaries)',
    travelContext: 'Rural homestays, local guides, regional eateries, and craft cooperatives',
    primaryPainPoint: 'Low digital discoverability compared to large commercial hotel aggregators',
    ghumoValue: 'Increased traveller visibility through responsible destination recommendations and local highlights.',
  },
];

export const CORE_FEATURES: FeatureItem[] = [
  {
    id: 'ai-assistant',
    number: '4.1',
    name: 'AI Travel Assistant',
    category: 'AI-Powered',
    shortDescription:
      'Provides a conversational natural-language interface where travellers describe their destination preferences, travel dates, budget expectations, group size, and interests in plain English (with future multilingual support). The assistant synthesizes structured recommendations, suggests practical routing sequences, and answers follow-up planning questions within a single focused workspace.',
    aiRole:
      'Uses a large language model (LLM) via a server-side API to interpret unstructured user intent, extract planning constraints (days, budget, pace, themes), and generate contextually tailored suggestions with explicit uncertainty notes.',
    inputsAndOutputs:
      'Input: Natural-language prompt and optional filters. Output: Structured travel advice, destination matches, and editable follow-up options.',
    sdgContribution: 'Steers discovery queries toward lesser-known heritage sites and lower-impact travel choices.',
    defaultStatus: 'Proposed',
  },
  {
    id: 'smart-planner',
    number: '4.2',
    name: 'Smart Trip Planner',
    category: 'Hybrid (AI + Rule Logic)',
    shortDescription:
      'Converts traveller inputs—destination region, trip duration, approximate budget, and thematic interests—into an organized day-by-day itinerary. Users can review suggested morning, afternoon, and evening slots, reorder stops, replace activities, and keep trip notes neatly structured rather than scattered across messaging apps.',
    aiRole:
      'AI drafts the initial day-wise schedule from user constraints in structured JSON format; deterministic application logic validates day counts, ensures required fields exist, and persists manual user edits reliably.',
    inputsAndOutputs:
      'Input: Region, days, budget tier, interests, group size. Output: Editable day-by-day itinerary stored in the trip record.',
    sdgContribution: 'Groups nearby stops logically to avoid unnecessary back-and-forth road travel and over-packed itineraries.',
    defaultStatus: 'Proposed',
  },
  {
    id: 'budget-estimator',
    number: '4.3',
    name: 'Budget Estimator',
    category: 'Standard Application Logic',
    shortDescription:
      'Calculates an approximate trip expenditure breakdown across major categories: transportation, accommodation, meals, local entry fees, and contingency buffer. By separating fixed group expenses from per-person daily estimates, travellers gain clear financial visibility before finalizing travel commitments.',
    aiRole:
      'Core arithmetic is strictly deterministic (no LLM math). AI may optionally supply descriptive money-saving suggestions (such as off-peak travel windows) separately from the numerical calculation.',
    inputsAndOutputs:
      'Input: Days, travellers, transport mode, stay tier, meal preference. Output: Category-wise and per-person estimated INR range.',
    sdgContribution: 'Highlights cost-effective public transit and local homestay options that keep more value within host communities.',
    defaultStatus: 'Proposed',
  },
  {
    id: 'group-expenses',
    number: '4.4',
    name: 'Group Expense Management',
    category: 'Standard Application Logic',
    shortDescription:
      'Enables travel groups to record shared bills, assign payers, and choose equal or custom participant splits. The module automatically maintains net member balances and applies a deterministic minimum-cash-flow settlement algorithm to show the fewest possible transfers needed to settle "who owes whom."',
    aiRole:
      'Zero AI involvement for financial calculations—100% deterministic TypeScript/server logic guarantees exact, auditable, reproducible settlement balances with no hallucination risk.',
    inputsAndOutputs:
      'Input: Group members, expense entries, payer, split rules. Output: Net balances table and simplified repayment instructions.',
    sdgContribution: 'Removes administrative friction in group travel, making shared public-transit or community-stay trips easier to organize.',
    defaultStatus: 'Proposed',
  },
  {
    id: 'destination-discovery',
    number: '4.5',
    name: 'Destination Discovery',
    category: 'Hybrid (AI + Rule Logic)',
    shortDescription:
      'Combines popular Maharashtra landmarks with curated lesser-known destinations such as heritage forts, Konkan coastal hamlets, tribal art clusters, and monsoon nature trails. Travellers can filter by region, season, travel duration, and theme to explore alternatives beyond crowded weekend corridors.',
    aiRole:
      'Standard database filtering powers deterministic region/season queries; AI augments discovery by matching open-ended user preferences (e.g., "quiet heritage town accessible by train") to relevant catalog entries.',
    inputsAndOutputs:
      'Input: Region, season, interest tags, or search query. Output: Categorized destination profiles with highlights and best visiting windows.',
    sdgContribution: 'Directly supports balanced regional tourism and visibility for lesser-known communities (SDG 11.3 & 11.a).',
    defaultStatus: 'Proposed',
  },
  {
    id: 'sustainable-travel',
    number: '4.6',
    name: 'Sustainable Travel Recommendations',
    category: 'Hybrid (AI + Rule Logic)',
    shortDescription:
      'Integrates practical, context-specific responsible tourism advisories directly into trip plans rather than hiding them on a separate blog page. Recommendations include waste-free packing reminders, local cultural etiquette, wildlife distance guidelines, public-transit notes, and suggestions to support community-run businesses.',
    aiRole:
      'Pairs curated, human-verified sustainability checklists for specific habitat types (coastal, fort, forest, urban heritage) with AI contextualization tuned to the user’s selected itinerary.',
    inputsAndOutputs:
      'Input: Selected destination type, season, transport choice. Output: Actionable eco-checklist and local-impact guidance attached to the trip.',
    sdgContribution: 'Translates SDG 11.4 (heritage protection) into concrete traveller behaviour at the point of planning.',
    defaultStatus: 'Proposed',
  },
  {
    id: 'travel-info',
    number: '4.7',
    name: 'Travel Information Hub',
    category: 'Standard Application Logic',
    shortDescription:
      'Consolidates practical planning details for each saved trip—including suggested transport hubs (rail stations, bus depots, road routes), accommodation zones, nearby points of interest, emergency contact notes, and packing checklists—inside one structured dashboard to eliminate fragmented browser tabs.',
    aiRole:
      'Structured CRUD data presentation backed by curated records and optional external map/weather APIs. Always notes when real-time schedules or fares require confirmation from official transport portals.',
    inputsAndOutputs:
      'Input: Destination ID / saved trip record. Output: Unified reference view for transit, stays, nearby attractions, and advisories.',
    sdgContribution: 'Improves safety, preparedness, and reliance on organized regional transport networks (SDG 11.2).',
    defaultStatus: 'Proposed',
  },
];

export const TECH_STACK_ITEMS: TechStackItem[] = [
  {
    id: 'fe-react',
    layer: 'Frontend Development',
    technology: 'React 19 + TypeScript + Vite',
    purpose: 'Responsive single-page application UI, state management, and modular trip views',
    rationale: 'Component reusability, strong type safety, fast development builds, and wide student/industry adoption.',
    defaultStatus: 'Proposed',
  },
  {
    id: 'fe-tailwind',
    layer: 'Frontend Development',
    technology: 'Tailwind CSS',
    purpose: 'Clean, accessible, mobile-first styling and consistent design tokens',
    rationale: 'Rapid layout iteration without bulky custom stylesheet maintenance; ensures responsive usability on student smartphones.',
    defaultStatus: 'Proposed',
  },
  {
    id: 'be-node',
    layer: 'Backend Development',
    technology: 'Node.js + Express.js',
    purpose: 'REST API server, input validation, business logic, and secure AI API proxying',
    rationale: 'Unified JavaScript/TypeScript language across frontend and backend reduces context-switching for a student capstone.',
    defaultStatus: 'Proposed',
  },
  {
    id: 'db-primary',
    layer: 'Database Management',
    technology: 'PostgreSQL (or MongoDB / Firebase Firestore)',
    purpose: 'Stores user profiles, destination metadata, saved itineraries, budgets, and group expense ledgers',
    rationale: 'Relational PostgreSQL fits structured expense splits and foreign keys; Firestore/MongoDB is an accessible alternative for rapid prototyping.',
    defaultStatus: 'Proposed',
  },
  {
    id: 'ai-llm',
    layer: 'AI Integration',
    technology: 'Server-side LLM API (e.g., Google Gemini API)',
    purpose: 'Natural-language travel intent parsing, itinerary drafting, and contextual sustainability tips',
    rationale: 'Uses an existing hosted foundation model with structured JSON output prompts—realistic for student capstones without training models from scratch.',
    defaultStatus: 'Proposed',
  },
  {
    id: 'ai-guardrails',
    layer: 'AI Integration',
    technology: 'Schema Validation (e.g., Zod) & Prompt Guardrails',
    purpose: 'Validates AI JSON responses, enforces scope, and handles fallback states gracefully',
    rationale: 'Reduces malformed itinerary renders and prevents exposing raw API keys or unvalidated text to client logic.',
    defaultStatus: 'Proposed',
  },
  {
    id: 'api-maps',
    layer: 'APIs & External Services',
    technology: 'Mapping & Weather APIs (e.g., OpenStreetMap / Leaflet, Google Maps Platform, OpenWeatherMap)',
    purpose: 'Destination geocoding, route distance estimates, interactive pins, and seasonal weather context',
    rationale: 'Provides grounded geographic and climate context so itineraries are practical rather than purely text-based.',
    defaultStatus: 'Proposed',
  },
  {
    id: 'ops-vcs',
    layer: 'Version Control & Deployment',
    technology: 'Git + GitHub + Vercel / Render / Cloud Run',
    purpose: 'Source code versioning, issue tracking, README documentation, and live prototype hosting',
    rationale: 'Free/student-tier hosting supports reproducible demos while keeping secrets safely in server-side environment variables.',
    defaultStatus: 'Proposed',
  },
];

export const DEFAULT_SCREENSHOTS: ScreenshotSlotData[] = [
  {
    id: 'ss-home',
    figureNumber: 'Fig. 6.1',
    title: 'Homepage & Landing Interface',
    caption: 'Ghumo homepage introducing the platform purpose, Maharashtra destination highlights, and primary trip-planning entry point.',
    guidance: 'Capture the full desktop or responsive hero view showing navigation, brand title, and primary call to action.',
    recommendedViewport: '1440 × 900 px (Desktop)',
    capturedDate: '',
    imageDataUrl: null,
    fileName: null,
  },
  {
    id: 'ss-ui',
    figureNumber: 'Fig. 6.2',
    title: 'User Interface & Navigation Flow',
    caption: 'Core application layout demonstrating clear navigation across trip planning, discovery, budget, and group expense views.',
    guidance: 'Capture a working interior screen illustrating consistent typography, navigation structure, and mobile/desktop responsiveness.',
    recommendedViewport: '1440 × 900 px or Mobile',
    capturedDate: '',
    imageDataUrl: null,
    fileName: null,
  },
  {
    id: 'ss-ai',
    figureNumber: 'Fig. 6.3',
    title: 'AI Travel Assistant Interface',
    caption: 'Natural-language prompt submission and structured travel recommendation response generated by the AI assistant module.',
    guidance: 'Capture a real user query (e.g., 3-day budget heritage trip in Maharashtra) along with the actual generated output and disclaimer note.',
    recommendedViewport: '1440 × 900 px (Desktop)',
    capturedDate: '',
    imageDataUrl: null,
    fileName: null,
  },
  {
    id: 'ss-planner',
    figureNumber: 'Fig. 6.4',
    title: 'Trip Planning Dashboard & Itinerary View',
    caption: 'Smart Trip Planner displaying an editable day-wise itinerary paired with budget summary and destination details.',
    guidance: 'Capture a populated trip dashboard showing Morning/Afternoon/Evening slots and edit/save controls.',
    recommendedViewport: '1440 × 900 px (Desktop)',
    capturedDate: '',
    imageDataUrl: null,
    fileName: null,
  },
  {
    id: 'ss-expenses',
    figureNumber: 'Fig. 6.5',
    title: 'Group Expense Management & Settlement View',
    caption: 'Shared expense ledger showing participant contributions, net balances, and simplified "who owes whom" settlement results.',
    guidance: 'Capture an active group trip ledger with at least 3–4 sample expense items and the computed repayment summary.',
    recommendedViewport: '1440 × 900 px (Desktop)',
    capturedDate: '',
    imageDataUrl: null,
    fileName: null,
  },
  {
    id: 'ss-other',
    figureNumber: 'Fig. 6.6',
    title: 'Destination Discovery & Sustainable Travel View',
    caption: 'Curated lesser-known destination listing paired with practical responsible-tourism guidance and local travel information.',
    guidance: 'Capture destination filtering, sustainable travel checklist, or mobile responsive view as additional proof of work.',
    recommendedViewport: '1440 × 900 px or Mobile',
    capturedDate: '',
    imageDataUrl: null,
    fileName: null,
  },
];

export const REPOSITORY_STRUCTURE = `ghumo-capstone/
├── README.md                     # Project overview, setup guide, SDG 11 context
├── LICENSE                       # Open-source license (MIT)
├── .env.example                  # Template for API keys and DB URL (no secrets)
├── .gitignore                    # Excludes node_modules, .env, build outputs
├── package.json                  # Workspace scripts and dependencies
├── client/                       # Frontend web application (React + TypeScript)
│   ├── index.html
│   ├── vite.config.ts
│   └── src/
│       ├── main.tsx              # Application entry point
│       ├── App.tsx               # Route configuration and shell layout
│       ├── components/           # Reusable UI, cards, forms, and charts
│       ├── pages/
│       │   ├── Home.tsx          # Landing & destination overview
│       │   ├── Assistant.tsx     # AI Travel Assistant interface
│       │   ├── Planner.tsx       # Smart Trip Planner dashboard
│       │   ├── Expenses.tsx      # Group Expense Management & splits
│       │   ├── Discover.tsx      # Popular & lesser-known destinations
│       │   └── Sustainability.tsx# Responsible travel guidelines
│       ├── services/             # Typed API client helpers
│       └── utils/                # Deterministic budget & debt-settlement math
├── server/                       # Backend API service (Node.js + Express)
│   ├── src/
│   │   ├── index.ts              # Express app & middleware bootstrap
│   │   ├── routes/               # /api/ai, /api/trips, /api/expenses, /api/places
│   │   ├── services/             # LLM prompt orchestration & validation
│   │   ├── controllers/          # Request validation & error handling
│   │   └── db/                   # Schema, migrations, and seed data
│   └── tests/                    # Unit tests for expense settlement logic
└── docs/
    ├── architecture.md           # System design & AI vs. rule-logic boundary
    └── screenshots/              # Verified proof-of-work screenshots`;

export const API_ENDPOINTS: ApiEndpointDoc[] = [
  {
    method: 'POST',
    path: '/api/ai/recommend',
    category: 'AI',
    description: 'Accepts natural-language travel preferences; proxies prompt server-side to LLM API and returns validated JSON suggestions.',
    authRequired: 'Optional / Rate-Limited',
  },
  {
    method: 'POST',
    path: '/api/ai/itinerary',
    category: 'AI',
    description: 'Generates a structured day-by-day draft itinerary from duration, budget ceiling, region, and sustainability preferences.',
    authRequired: 'Yes',
  },
  {
    method: 'GET',
    path: '/api/destinations',
    category: 'Destinations',
    description: 'Returns curated popular and lesser-known destinations with region, season, heritage notes, and eco-advisories.',
    authRequired: 'No',
  },
  {
    method: 'GET',
    path: '/api/trips/:id',
    category: 'Trips',
    description: 'Retrieves a saved trip itinerary, estimated budget breakdown, and linked travel information notes.',
    authRequired: 'Yes',
  },
  {
    method: 'POST',
    path: '/api/trips/:id/expenses',
    category: 'Expenses',
    description: 'Logs a shared expense entry with payer ID and equal/custom participant split definitions.',
    authRequired: 'Yes',
  },
  {
    method: 'GET',
    path: '/api/trips/:id/settlements',
    category: 'Expenses',
    description: 'Deterministically calculates member net balances and minimum-transfer repayment instructions.',
    authRequired: 'Yes',
  },
];

export const ROADMAP_PHASES: RoadmapPhase[] = [
  {
    phase: 'Phase 1 — Capstone Prototype',
    timeline: 'Months 1–3 (Academic Term)',
    focus: 'Core Maharashtra MVP & Responsible Design',
    deliverables:
      'Responsive web app, curated Maharashtra destinations (popular + offbeat), AI Travel Assistant & draft itinerary flow, deterministic Budget Estimator, Group Expense Splitter, and README documentation.',
  },
  {
    phase: 'Phase 2 — Regional Pilot',
    timeline: 'Months 4–9 (Post-Capstone)',
    focus: 'Multilingual Access & Real-World Feedback',
    deliverables:
      'Marathi and Hindi conversational support, Progressive Web App (PWA) offline itineraries, live weather/maps API layers, and structured usability trials with student travel clubs.',
  },
  {
    phase: 'Phase 3 — National & Institutional Scale',
    timeline: 'Months 10–18+',
    focus: 'Pan-India Expansion & Sustainable Partnerships',
    deliverables:
      'Expansion to additional Indian states, verified booking-platform referrals, native mobile app exploration, and outreach to tourism boards (e.g., MTDC) and rural homestay cooperatives.',
  },
];

export const FUTURE_SCOPE_ITEMS = [
  {
    title: '8.1 Expansion Across India',
    body: 'While the capstone begins with Maharashtra to maintain regional depth and accurate local curation, the underlying destination schema, itinerary model, and sustainability tagging system are designed to scale cleanly to additional Indian states and union territories with region-specific seasonal guidance.',
  },
  {
    title: '8.2 Multilingual AI Travel Assistant',
    body: 'Adding Marathi and Hindi—followed by additional regional languages—will allow domestic travellers, families, and local host communities to interact naturally in their preferred language, broadening digital accessibility beyond English-speaking users.',
  },
  {
    title: '8.3 Advanced Context-Aware AI Recommendations',
    body: 'Future iterations can combine weather forecasts, regional festival calendars, public-transit schedules, and user accessibility preferences (e.g., low-mobility routes or senior-friendly pacing) to dynamically adjust itineraries when real-world conditions change.',
  },
  {
    title: '8.4 Integration with Travel Booking Platforms',
    body: 'Providing verified deep-links or API integrations with Indian Railways/IRCTC information portals, state-transport booking systems (MSRTC), and community-verified accommodation platforms will close the gap between planning and execution without forcing users to leave trusted official vendors.',
  },
  {
    title: '8.5 Government and Tourism-Board Partnerships',
    body: 'Collaborating with bodies such as the Maharashtra Tourism Development Corporation (MTDC), district cultural offices, and rural self-help groups can help validate heritage site rules, list lesser-known local homestays accurately, and distribute seasonal advisories responsibly.',
  },
  {
    title: '8.6 Improved Sustainable Tourism Recommendations',
    body: 'Future enhancements can introduce transparent side-by-side transport emission comparisons (e.g., rail vs. solo car using published government emission factors), community-reported cleanliness/crowd notes, and badges for verified eco-friendly practices.',
  },
  {
    title: '8.7 Mobile Application Development',
    body: 'Building a dedicated mobile experience (starting with a Progressive Web App and progressing toward React Native) will support offline itinerary access, quick receipt/expense logging on the road, and low-bandwidth performance across rural mountain and coastal corridors.',
  },
];

export const EXPENSE_EXAMPLE_ROWS = [
  { item: 'State Transport Bus Tickets (4 travellers)', paidBy: 'Aarav', amount: '₹2,400', split: 'Equal (₹600 each)' },
  { item: 'Community Homestay Deposit (1 night)', paidBy: 'Meera', amount: '₹3,600', split: 'Equal (₹900 each)' },
  { item: 'Local Meals & Water Refills', paidBy: 'Rohan', amount: '₹1,600', split: 'Equal (₹400 each)' },
  { item: 'Fort Guide & Local Entry Fees', paidBy: 'Sanya', amount: '₹800', split: 'Equal (₹200 each)' },
];

export const DEFAULT_CHECKLIST = [
  { id: 'chk-personal', label: 'Replaced cover page placeholders with real student name, roll ID, college, and mentor details.' },
  { id: 'chk-dates', label: 'Confirmed cohort/batch identifier and final submission date.' },
  { id: 'chk-status', label: 'Verified each feature and tech stack status reflects actual repository implementation.' },
  { id: 'chk-shots', label: 'Uploaded genuine application screenshots (replaced all placeholder frames where implemented).' },
  { id: 'chk-repo', label: 'Inserted valid, accessible GitHub repository URL and verified README setup steps.' },
  { id: 'chk-proofread', label: 'Reviewed final exported PDF/DOCX layout for page breaks, margins, and page numbering.' },
];

export const TOC_ENTRIES = [
  { num: '—', title: 'Cover Page & Institutional Identification', page: 1, target: 'sec-cover' },
  { num: '—', title: 'Declaration, Abstract & Table of Contents', page: 2, target: 'sec-toc' },
  { num: '01', title: 'Selected SDG and Reason for Selection', page: 3, target: 'sec-1' },
  { num: '02', title: 'Problem Statement', page: 4, target: 'sec-2' },
  { num: '03', title: 'Proposed Solution & System Architecture', page: 5, target: 'sec-3' },
  { num: '04', title: 'Project Features (AI vs. Standard Logic)', page: 7, target: 'sec-4' },
  { num: '05', title: 'Technology Stack & Technical Feasibility', page: 9, target: 'sec-5' },
  { num: '06', title: 'Project Screenshots (Proof of Work)', page: 10, target: 'sec-6' },
  { num: '07', title: 'Open Source Repository & Documentation', page: 13, target: 'sec-7' },
  { num: '08', title: 'Future Scope & Phased Roadmap', page: 14, target: 'sec-8' },
  { num: '09', title: 'Conclusion, Limitations & References', page: 15, target: 'sec-9' },
];
