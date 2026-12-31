export function SdgImpactFlowDiagram() {
  return (
    <figure className="avoid-break my-5 border border-neutral-200 bg-neutral-50/60 p-4 rounded-sm">
      <svg
        id="svg-sdg-flow"
        viewBox="0 0 760 170"
        className="w-full h-auto block"
        role="img"
        aria-label="Diagram mapping UN SDG 11 targets to Ghumo mechanisms and expected social impact"
      >
        <defs>
          <marker id="arrow-lapis" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="#1E3A8A" />
          </marker>
        </defs>

        {/* Column 1: Problem */}
        <rect x="12" y="20" width="166" height="128" rx="4" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
        <rect x="12" y="20" width="166" height="26" rx="4" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="1" />
        <text x="95" y="37" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="10.5" fontWeight="700" fill="#1E293B">
          CURRENT CHALLENGES
        </text>
        <text x="24" y="66" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="10" fill="#334155">• Seasonal crowding at</text>
        <text x="32" y="80" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="10" fill="#334155">popular hill stations</text>
        <text x="24" y="100" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="10" fill="#334155">• Low visibility for</text>
        <text x="32" y="114" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="10" fill="#334155">rural &amp; heritage towns</text>
        <text x="24" y="134" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="10" fill="#334155">• Fragmented planning</text>

        {/* Arrow 1 */}
        <line x1="178" y1="84" x2="208" y2="84" stroke="#1E3A8A" strokeWidth="1.6" markerEnd="url(#arrow-lapis)" />

        {/* Column 2: Ghumo */}
        <rect x="210" y="20" width="176" height="128" rx="4" fill="#FFFFFF" stroke="#1E3A8A" strokeWidth="1.4" />
        <rect x="210" y="20" width="176" height="26" rx="4" fill="#1E3A8A" />
        <text x="298" y="37" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="10.5" fontWeight="700" fill="#FFFFFF">
          GHUMO INTERVENTIONS
        </text>
        <text x="222" y="66" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="10" fill="#1E293B">• AI-assisted offbeat</text>
        <text x="230" y="80" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="10" fill="#1E293B">destination discovery</text>
        <text x="222" y="100" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="10" fill="#1E293B">• Public transit &amp; eco</text>
        <text x="230" y="114" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="10" fill="#1E293B">etiquette advisories</text>
        <text x="222" y="134" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="10" fill="#1E293B">• Budget &amp; group splits</text>

        {/* Arrow 2 */}
        <line x1="386" y1="84" x2="416" y2="84" stroke="#1E3A8A" strokeWidth="1.6" markerEnd="url(#arrow-lapis)" />

        {/* Column 3: SDG Targets */}
        <rect x="418" y="20" width="152" height="128" rx="4" fill="#FFFFFF" stroke="#14532D" strokeWidth="1.2" />
        <rect x="418" y="20" width="152" height="26" rx="4" fill="#14532D" />
        <text x="494" y="37" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="10.5" fontWeight="700" fill="#FFFFFF">
          UN SDG 11 TARGETS
        </text>
        <text x="430" y="68" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="10" fontWeight="600" fill="#14532D">11.2  <tspan fontWeight="400" fill="#334155">Sustainable transit</tspan></text>
        <text x="430" y="90" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="10" fontWeight="600" fill="#14532D">11.3  <tspan fontWeight="400" fill="#334155">Balanced settlements</tspan></text>
        <text x="430" y="112" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="10" fontWeight="600" fill="#14532D">11.4  <tspan fontWeight="400" fill="#334155">Heritage protection</tspan></text>
        <text x="430" y="134" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="10" fontWeight="600" fill="#14532D">11.a  <tspan fontWeight="400" fill="#334155">Urban–rural links</tspan></text>

        {/* Arrow 3 */}
        <line x1="570" y1="84" x2="600" y2="84" stroke="#1E3A8A" strokeWidth="1.6" markerEnd="url(#arrow-lapis)" />

        {/* Column 4: Expected Outcomes */}
        <rect x="602" y="20" width="146" height="128" rx="4" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
        <rect x="602" y="20" width="146" height="26" rx="4" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="1" />
        <text x="675" y="37" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="10.5" fontWeight="700" fill="#1E293B">
          EXPECTED IMPACT
        </text>
        <text x="614" y="66" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="10" fill="#334155">• Distributed visitor</text>
        <text x="622" y="80" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="10" fill="#334155">demand across regions</text>
        <text x="614" y="100" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="10" fill="#334155">• Support for local</text>
        <text x="622" y="114" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="10" fill="#334155">homestays &amp; guides</text>
        <text x="614" y="134" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="10" fill="#334155">• Informed eco-habits</text>
      </svg>
      <figcaption className="mt-2.5 text-[11px] text-neutral-600 font-serif italic text-center">
        Figure 1.1 — Conceptual alignment connecting regional tourism challenges, Ghumo interventions, and UN SDG 11 targets (qualitative design framework).
      </figcaption>
    </figure>
  );
}

export function SystemArchitectureDiagram() {
  return (
    <figure className="avoid-break my-5 border border-neutral-200 bg-neutral-50/60 p-4 rounded-sm">
      <svg
        id="svg-system-arch"
        viewBox="0 0 760 236"
        className="w-full h-auto block"
        role="img"
        aria-label="Proposed high-level layered system architecture diagram for Ghumo"
      >
        <defs>
          <marker id="arr-dark" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
            <path d="M0,0 L7,3.5 L0,7 Z" fill="#475569" />
          </marker>
        </defs>

        {/* Layer 1: Client */}
        <rect x="20" y="18" width="160" height="200" rx="4" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.2" />
        <rect x="20" y="18" width="160" height="28" rx="4" fill="#1E293B" />
        <text x="100" y="36" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="10.5" fontWeight="700" fill="#FFFFFF">
          1. CLIENT LAYER
        </text>
        <text x="100" y="64" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="10" fontWeight="600" fill="#0F172A">React + TypeScript SPA</text>
        <rect x="36" y="78" width="128" height="28" rx="3" fill="#F8FAFC" stroke="#CBD5E1" />
        <text x="100" y="96" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="9.5" fill="#334155">AI Assistant Prompt UI</text>
        <rect x="36" y="114" width="128" height="28" rx="3" fill="#F8FAFC" stroke="#CBD5E1" />
        <text x="100" y="132" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="9.5" fill="#334155">Trip &amp; Itinerary Board</text>
        <rect x="36" y="150" width="128" height="28" rx="3" fill="#F8FAFC" stroke="#CBD5E1" />
        <text x="100" y="168" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="9.5" fill="#334155">Budget &amp; Expense UI</text>
        <text x="100" y="202" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="8.5" fill="#64748B">HTTPS / JSON REST</text>

        {/* Arrows Client -> Backend */}
        <line x1="180" y1="118" x2="218" y2="118" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arr-dark)" />

        {/* Layer 2: Backend API */}
        <rect x="220" y="18" width="230" height="200" rx="4" fill="#FFFFFF" stroke="#1E3A8A" strokeWidth="1.4" />
        <rect x="220" y="18" width="230" height="28" rx="4" fill="#1E3A8A" />
        <text x="335" y="36" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="10.5" fontWeight="700" fill="#FFFFFF">
          2. APPLICATION &amp; API LAYER
        </text>
        <text x="335" y="62" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="10" fontWeight="600" fill="#1E3A8A">Node.js + Express.js Server</text>

        {/* Sub-box: Deterministic */}
        <rect x="234" y="74" width="202" height="62" rx="3" fill="#F0FDF4" stroke="#86EFAC" />
        <text x="335" y="90" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="9.2" fontWeight="700" fill="#14532D">Deterministic Business Services</text>
        <text x="335" y="106" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="9" fill="#166534">• Auth, Input &amp; Schema Validation</text>
        <text x="335" y="121" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="9" fill="#166534">• Budget Math &amp; Debt Settlement</text>

        {/* Sub-box: AI Orchestration */}
        <rect x="234" y="144" width="202" height="62" rx="3" fill="#EFF6FF" stroke="#93C5FD" />
        <text x="335" y="160" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="9.2" fontWeight="700" fill="#1E3A8A">AI Orchestration Proxy</text>
        <text x="335" y="176" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="9" fill="#1E40AF">• Prompt Templates &amp; Guardrails</text>
        <text x="335" y="191" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="9" fill="#1E40AF">• JSON Parsing &amp; Fallback Handler</text>

        {/* Arrows Backend -> Data & External */}
        <line x1="450" y1="78" x2="494" y2="62" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arr-dark)" />
        <line x1="450" y1="168" x2="494" y2="146" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arr-dark)" />
        <line x1="450" y1="184" x2="494" y2="196" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arr-dark)" />

        {/* Layer 3: Data & External */}
        <rect x="496" y="18" width="244" height="80" rx="4" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.2" />
        <rect x="496" y="18" width="244" height="24" rx="4" fill="#334155" />
        <text x="618" y="34" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="10" fontWeight="700" fill="#FFFFFF">
          3A. DATA STORAGE
        </text>
        <text x="618" y="57" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="9.5" fontWeight="600" fill="#0F172A">PostgreSQL / Firestore (Proposed)</text>
        <text x="618" y="73" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="9" fill="#475569">Users · Trips · Expenses · Destinations</text>
        <text x="618" y="88" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="9" fill="#475569">Curated Sustainability Guidelines</text>

        <rect x="496" y="108" width="244" height="54" rx="4" fill="#FFFFFF" stroke="#93C5FD" strokeWidth="1.2" />
        <text x="618" y="128" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="10" fontWeight="700" fill="#1E3A8A">3B. EXTERNAL LLM API</text>
        <text x="618" y="144" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="9" fill="#475569">Gemini / Hosted LLM (Key in server .env)</text>

        <rect x="496" y="172" width="244" height="46" rx="4" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.2" />
        <text x="618" y="191" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="10" fontWeight="700" fill="#334155">3C. MAPS &amp; WEATHER APIS</text>
        <text x="618" y="207" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="9" fill="#475569">Geocoding · Routes · Seasonal Weather</text>
      </svg>
      <figcaption className="mt-2.5 text-[11px] text-neutral-600 font-serif italic text-center">
        Figure 3.1 — Proposed layered system architecture keeping API secrets, AI prompt orchestration, and deterministic calculations safely on the server.
      </figcaption>
    </figure>
  );
}

export function AiVsRuleBoundaryDiagram() {
  return (
    <figure className="avoid-break my-5 border border-neutral-200 bg-neutral-50/60 p-4 rounded-sm">
      <svg
        id="svg-ai-boundary"
        viewBox="0 0 760 158"
        className="w-full h-auto block"
        role="img"
        aria-label="Comparison diagram separating AI-powered responsibilities from deterministic application logic"
      >
        {/* Left: AI Domain */}
        <rect x="16" y="16" width="352" height="126" rx="4" fill="#FFFFFF" stroke="#1E3A8A" strokeWidth="1.3" />
        <rect x="16" y="16" width="352" height="28" rx="4" fill="#EFF6FF" stroke="#BFDBFE" />
        <text x="192" y="34" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="10.5" fontWeight="700" fill="#1E3A8A">
          PROBABILISTIC AI RESPONSIBILITIES (LLM API)
        </text>
        <text x="32" y="64" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="10" fill="#1E293B">• Parsing open-ended natural language trip requests</text>
        <text x="32" y="84" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="10" fill="#1E293B">• Drafting initial day-wise itinerary sequences</text>
        <text x="32" y="104" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="10" fill="#1E293B">• Suggesting lesser-known thematic alternatives</text>
        <text x="32" y="124" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="10" fill="#1E293B">• Contextualizing eco-tips to destination type</text>

        {/* Center divider badge */}
        <line x1="380" y1="12" x2="380" y2="146" stroke="#94A3B8" strokeDasharray="4 4" strokeWidth="1.2" />

        {/* Right: Deterministic Domain */}
        <rect x="392" y="16" width="352" height="126" rx="4" fill="#FFFFFF" stroke="#14532D" strokeWidth="1.3" />
        <rect x="392" y="16" width="352" height="28" rx="4" fill="#F0FDF4" stroke="#BBF7D0" />
        <text x="568" y="34" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="10.5" fontWeight="700" fill="#14532D">
          DETERMINISTIC LOGIC (STANDARD CODE)
        </text>
        <text x="408" y="64" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="10" fill="#1E293B">• Group expense splitting &amp; minimum-transfer math</text>
        <text x="408" y="84" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="10" fill="#1E293B">• Category-wise budget sums &amp; per-person totals</text>
        <text x="408" y="104" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="10" fill="#1E293B">• Authentication, database CRUD &amp; access control</text>
        <text x="408" y="124" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="10" fill="#1E293B">• Region/season catalog filtering &amp; schema validation</text>
      </svg>
      <figcaption className="mt-2.5 text-[11px] text-neutral-600 font-serif italic text-center">
        Figure 3.2 — Engineering boundary separating probabilistic LLM assistance from auditable, deterministic application code. Financial math never depends on AI output.
      </figcaption>
    </figure>
  );
}

export function ExpenseSettlementDiagram() {
  return (
    <figure className="avoid-break my-4 border border-neutral-200 bg-neutral-50/60 p-4 rounded-sm">
      <svg
        id="svg-expense-demo"
        viewBox="0 0 760 156"
        className="w-full h-auto block"
        role="img"
        aria-label="Illustrative group expense simplification graph showing three transfers settling four travellers"
      >
        <defs>
          <marker id="arr-settle" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="#1E3A8A" />
          </marker>
        </defs>

        {/* Left: Debtors */}
        <rect x="28" y="20" width="180" height="48" rx="4" fill="#FFFFFF" stroke="#B91C1C" strokeWidth="1.2" />
        <text x="118" y="41" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="11" fontWeight="700" fill="#111827">Sanya (Paid ₹800)</text>
        <text x="118" y="57" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="10" fill="#B91C1C">Net: −₹1,300 (Owes)</text>

        <rect x="28" y="88" width="180" height="48" rx="4" fill="#FFFFFF" stroke="#B91C1C" strokeWidth="1.2" />
        <text x="118" y="109" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="11" fontWeight="700" fill="#111827">Rohan (Paid ₹1,600)</text>
        <text x="118" y="125" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="10" fill="#B91C1C">Net: −₹500 (Owes)</text>

        {/* Right: Creditors */}
        <rect x="552" y="20" width="180" height="48" rx="4" fill="#FFFFFF" stroke="#14532D" strokeWidth="1.2" />
        <text x="642" y="41" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="11" fontWeight="700" fill="#111827">Meera (Paid ₹3,600)</text>
        <text x="642" y="57" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="10" fill="#14532D">Net: +₹1,500 (Receives)</text>

        <rect x="552" y="88" width="180" height="48" rx="4" fill="#FFFFFF" stroke="#14532D" strokeWidth="1.2" />
        <text x="642" y="109" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="11" fontWeight="700" fill="#111827">Aarav (Paid ₹2,400)</text>
        <text x="642" y="125" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="10" fill="#14532D">Net: +₹300 (Receives)</text>

        {/* Simplified Transfer Arrows */}
        <line x1="208" y1="42" x2="548" y2="42" stroke="#1E3A8A" strokeWidth="1.7" markerEnd="url(#arr-settle)" />
        <rect x="330" y="28" width="100" height="19" rx="3" fill="#FFFFFF" stroke="#CBD5E1" />
        <text x="380" y="41" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fontWeight="600" fill="#1E3A8A">1. Pays ₹1,300</text>

        <line x1="208" y1="100" x2="548" y2="54" stroke="#1E3A8A" strokeWidth="1.7" markerEnd="url(#arr-settle)" />
        <rect x="334" y="69" width="92" height="19" rx="3" fill="#FFFFFF" stroke="#CBD5E1" />
        <text x="380" y="82" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fontWeight="600" fill="#1E3A8A">2. Pays ₹200</text>

        <line x1="208" y1="118" x2="548" y2="118" stroke="#1E3A8A" strokeWidth="1.7" markerEnd="url(#arr-settle)" />
        <rect x="334" y="108" width="92" height="19" rx="3" fill="#FFFFFF" stroke="#CBD5E1" />
        <text x="380" y="121" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fontWeight="600" fill="#1E3A8A">3. Pays ₹300</text>
      </svg>
      <figcaption className="mt-2.5 text-[11px] text-neutral-600 font-serif italic text-center">
        Figure 4.1 — Illustrative algorithmic walkthrough (total trip spend ₹8,400 ÷ 4 = ₹2,100 each). Not a live application output; demonstrates deterministic 3-transfer settlement.
      </figcaption>
    </figure>
  );
}
