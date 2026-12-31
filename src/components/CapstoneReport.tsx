import { Check } from 'lucide-react';
import {
  API_ENDPOINTS,
  CORE_FEATURES,
  DEFAULT_CHECKLIST,
  EXPENSE_EXAMPLE_ROWS,
  FUTURE_SCOPE_ITEMS,
  PERSONA_PROFILES,
  PROBLEM_MATRIX_ROWS,
  REPOSITORY_STRUCTURE,
  ROADMAP_PHASES,
  SDG_ALIGNMENT_ROWS,
  TECH_STACK_ITEMS,
  TOC_ENTRIES,
} from '../data/capstoneData';
import type { CapstoneState, ImplementationStatus } from '../types/capstone';
import {
  AiVsRuleBoundaryDiagram,
  ExpenseSettlementDiagram,
  SdgImpactFlowDiagram,
  SystemArchitectureDiagram,
} from './Diagrams';
import { DocumentSheet } from './DocumentSheet';
import { ScreenshotSlot } from './ScreenshotSlot';

interface CapstoneReportProps {
  state: CapstoneState;
  onUploadScreenshot: (id: string, dataUrl: string, fileName: string) => void;
  onRemoveScreenshot: (id: string) => void;
  onCaptionChange: (id: string, caption: string) => void;
  onToggleChecklist: (id: string) => void;
}

const TOTAL_PAGES = 15;

function statusTextClass(status: ImplementationStatus): string {
  if (status === 'Implemented') return 'text-[#14532D] font-semibold';
  if (status === 'In Progress') return 'text-[#1E3A8A] font-semibold';
  return 'text-neutral-600 font-medium';
}

function SectionHeading({ number, title, subtitle }: { number: string; title: string; subtitle?: string }) {
  return (
    <div className="mb-5 pb-3 border-b border-neutral-300">
      <p className="text-[10.5px] font-semibold tracking-[0.14em] uppercase text-[#1E3A8A] mb-1">
        Section {number}
      </p>
      <h2 className="font-serif text-[23px] leading-tight font-semibold text-neutral-900 balance-headline">
        {title}
      </h2>
      {subtitle && <p className="text-[12px] text-neutral-600 mt-1">{subtitle}</p>}
    </div>
  );
}

function SubHeading({ title }: { title: string }) {
  return (
    <h3 className="font-serif text-[15px] font-semibold text-neutral-900 mt-5 mb-2">
      {title}
    </h3>
  );
}

export function CapstoneReport({
  state,
  onUploadScreenshot,
  onRemoveScreenshot,
  onCaptionChange,
  onToggleChecklist,
}: CapstoneReportProps) {
  const { metadata, featureStatuses, techStatuses, screenshots, checklist } = state;

  return (
    <div className="print-container flex flex-col gap-7 pb-14">
      {/* ==================== PAGE 1: COVER PAGE ==================== */}
      <DocumentSheet id="sec-cover" pageNumber={1} totalPages={TOTAL_PAGES} sectionLabel="Cover Page" isCover>
        <div className="flex-1 flex flex-col justify-between">
          {/* Top Institutional Header */}
          <div className="border-t-4 border-[#1E3A8A] pt-7">
            <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#1E3A8A]">
              Lenovo LEAP Capstone Project
            </p>
            <p className="text-[13px] font-medium text-neutral-700 mt-1.5">
              Lenovo LEAP: NextGen Scholar Program · Implemented by BharatCares
            </p>
            <div className="mt-5 h-px bg-neutral-200 w-full" />
          </div>

          {/* Center Title Block */}
          <div className="my-auto py-12">
            <p className="text-[12px] font-medium tracking-wide text-neutral-500 mb-3">
              AI-Powered Travel Planning and Sustainable Tourism Platform
            </p>
            <h1 className="font-serif text-[44px] sm:text-[52px] leading-[1.08] font-bold tracking-tight text-neutral-950">
              Ghumo
            </h1>
            <p className="font-serif text-[19px] leading-snug text-neutral-700 mt-4 max-w-xl balance-headline">
              Simplifying regional trip planning, budget clarity, and responsible destination discovery across Maharashtra and beyond.
            </p>

            <div className="mt-10 pt-5 border-t border-b border-neutral-200 py-4 grid grid-cols-1 sm:grid-cols-2 gap-4 text-[12px]">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-neutral-500">
                  Selected United Nations SDG
                </p>
                <p className="font-semibold text-[#14532D] mt-1">
                  SDG 11 — Sustainable Cities and Communities
                </p>
              </div>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-neutral-500">
                  Project Focus &amp; Scope
                </p>
                <p className="font-medium text-neutral-800 mt-1">
                  Student AI Capstone Design &amp; Technical Proposal
                </p>
              </div>
            </div>
          </div>

          {/* Student & Submission Metadata Table */}
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-neutral-500 mb-2.5">
              Submission Information
            </p>
            <table className="w-full border-collapse border border-neutral-200 text-[12px]">
              <tbody>
                <tr className="border-b border-neutral-200">
                  <th className="w-[36%] text-left font-medium text-neutral-600 bg-neutral-50 px-3.5 py-2.5 border-r border-neutral-200">
                    Student Name
                  </th>
                  <td className="px-3.5 py-2.5 font-medium text-neutral-900">{metadata.studentName}</td>
                </tr>
                <tr className="border-b border-neutral-200">
                  <th className="text-left font-medium text-neutral-600 bg-neutral-50 px-3.5 py-2.5 border-r border-neutral-200">
                    Roll / Registration ID
                  </th>
                  <td className="px-3.5 py-2.5 text-neutral-800 tabular-nums">{metadata.rollNumber}</td>
                </tr>
                <tr className="border-b border-neutral-200">
                  <th className="text-left font-medium text-neutral-600 bg-neutral-50 px-3.5 py-2.5 border-r border-neutral-200">
                    Student Email
                  </th>
                  <td className="px-3.5 py-2.5 text-neutral-800">{metadata.studentEmail}</td>
                </tr>
                <tr className="border-b border-neutral-200">
                  <th className="text-left font-medium text-neutral-600 bg-neutral-50 px-3.5 py-2.5 border-r border-neutral-200">
                    College / Institution
                  </th>
                  <td className="px-3.5 py-2.5 text-neutral-800">{metadata.institutionName}</td>
                </tr>
                <tr className="border-b border-neutral-200">
                  <th className="text-left font-medium text-neutral-600 bg-neutral-50 px-3.5 py-2.5 border-r border-neutral-200">
                    Department &amp; Degree
                  </th>
                  <td className="px-3.5 py-2.5 text-neutral-800">{metadata.departmentDegree}</td>
                </tr>
                <tr className="border-b border-neutral-200">
                  <th className="text-left font-medium text-neutral-600 bg-neutral-50 px-3.5 py-2.5 border-r border-neutral-200">
                    Academic Year · Cohort
                  </th>
                  <td className="px-3.5 py-2.5 text-neutral-800">
                    {metadata.academicYear} · {metadata.batchCohort}
                  </td>
                </tr>
                <tr className="border-b border-neutral-200">
                  <th className="text-left font-medium text-neutral-600 bg-neutral-50 px-3.5 py-2.5 border-r border-neutral-200">
                    Faculty / Program Mentor
                  </th>
                  <td className="px-3.5 py-2.5 text-neutral-800">{metadata.mentorName}</td>
                </tr>
                <tr>
                  <th className="text-left font-medium text-neutral-600 bg-neutral-50 px-3.5 py-2.5 border-r border-neutral-200">
                    Submission Date
                  </th>
                  <td className="px-3.5 py-2.5 text-neutral-800">{metadata.submissionDate}</td>
                </tr>
              </tbody>
            </table>

            <div className="mt-7 pt-3 border-t border-neutral-200 flex items-center justify-between text-[10.5px] text-neutral-500">
              <span>Academic Capstone Assignment · Original Document Draft</span>
              <span className="tabular-nums">Page 1 of {TOTAL_PAGES}</span>
            </div>
          </div>
        </div>
      </DocumentSheet>

      {/* ==================== PAGE 2: DECLARATION, ABSTRACT & TOC ==================== */}
      <DocumentSheet id="sec-toc" pageNumber={2} totalPages={TOTAL_PAGES} sectionLabel="Abstract & Contents">
        <div className="space-y-6">
          {/* Student Declaration */}
          <section>
            <h2 className="font-serif text-[18px] font-semibold text-neutral-900 pb-2 border-b border-neutral-200 mb-3">
              Student Declaration
            </h2>
            <div className="doc-prose">
              <p>
                I hereby declare that this capstone project assignment entitled <strong>“Ghumo: AI-Powered Travel Planning and Sustainable Tourism Platform”</strong> is submitted for the <strong>Lenovo LEAP: NextGen Scholar Program</strong> (implemented by BharatCares). All architectural designs, proposed features, placeholder sections, and implementation statuses have been documented transparently. Where external screenshots, live deployments, or repository links remain pending completion, they are explicitly marked as placeholders rather than fabricated claims.
              </p>
            </div>
            <div className="mt-4 pt-3 flex items-center justify-between text-[11.5px] text-neutral-600 border-t border-dashed border-neutral-200">
              <span>Signature: _______________________________</span>
              <span>
                {metadata.studentName} · {metadata.submissionDate}
              </span>
            </div>
          </section>

          {/* Abstract */}
          <section>
            <h2 className="font-serif text-[18px] font-semibold text-neutral-900 pb-2 border-b border-neutral-200 mb-3">
              Executive Summary &amp; Abstract
            </h2>
            <div className="doc-prose">
              <p>
                Travellers exploring Maharashtra—and India more broadly—routinely navigate fragmented information spread across blogs, maps, chat threads, and hotel portals. As a result, weekend and holiday trips often concentrate heavily on a small number of crowded destinations, while lesser-known cultural, heritage, and rural communities remain under-visited. Group travellers simultaneously face budget uncertainty and friction when reconciling shared expenses.
              </p>
              <p>
                <strong>Ghumo</strong> is proposed as an integrated, AI-assisted travel planning and sustainable tourism platform aligned with <strong>United Nations SDG 11 (Sustainable Cities and Communities)</strong>. The system combines natural-language AI recommendations and draft itinerary generation with reliable, deterministic software tools for category-wise budgeting, minimum-transfer group expense settlements, structured travel information, and practical responsible-tourism guidance.
              </p>
            </div>
          </section>

          {/* Transparency Notice */}
          <section className="border border-neutral-200 bg-neutral-50 p-4 rounded-sm">
            <h3 className="text-[12px] font-semibold text-neutral-900 mb-1.5">
              Academic Transparency Note: AI vs. Standard Logic &amp; Implementation Status
            </h3>
            <p className="text-[11.5px] leading-relaxed text-neutral-700">
              This document strictly separates <strong>AI-powered capabilities</strong> (natural-language intent understanding, itinerary drafting, contextual suggestions) from <strong>standard deterministic logic</strong> (financial arithmetic, expense settlement algorithms, database filtering, and authentication). Furthermore, all technologies and features default to <em>Proposed</em> status unless explicitly updated to reflect verified code in the submitted repository. No unverified benchmarks, fabricated statistics, or synthetic screenshots are included.
            </p>
          </section>

          {/* Table of Contents */}
          <section>
            <h2 className="font-serif text-[18px] font-semibold text-neutral-900 pb-2 border-b border-neutral-200 mb-3">
              Table of Contents
            </h2>
            <ul className="divide-y divide-neutral-100 text-[12.5px]">
              {TOC_ENTRIES.map((entry) => (
                <li key={entry.target} className="flex items-baseline justify-between gap-4 py-2">
                  <a
                    href={`#${entry.target}`}
                    className="flex items-baseline gap-3 text-neutral-800 hover:text-[#1E3A8A] transition-colors min-w-0"
                  >
                    <span className="font-mono text-[11px] text-neutral-500 w-6 shrink-0 tabular-nums">
                      {entry.num}
                    </span>
                    <span className="font-medium truncate">{entry.title}</span>
                  </a>
                  <span className="flex-1 border-b border-dotted border-neutral-300 mx-2 hidden sm:inline" />
                  <span className="font-mono text-[11px] text-neutral-600 tabular-nums shrink-0">
                    {String(entry.page).padStart(2, '0')}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </DocumentSheet>

      {/* ==================== PAGE 3: SECTION 1 — SDG 11 ==================== */}
      <DocumentSheet id="sec-1" pageNumber={3} totalPages={TOTAL_PAGES} sectionLabel="Section 01 · SDG 11">
        <SectionHeading
          number="01"
          title="Selected SDG and Reason for Selection"
          subtitle="Aligning intelligent travel planning with UN Sustainable Development Goal 11"
        />

        <div className="doc-prose">
          <SubHeading title="1.1 Introduction to United Nations SDG 11" />
          <p>
            <strong>SDG 11 — Sustainable Cities and Communities</strong> aims to <em>“make cities and human settlements inclusive, safe, resilient and sustainable.”</em> Adopted by the United Nations General Assembly as part of the 2030 Agenda for Sustainable Development, SDG 11 recognizes that how people move, gather, consume resources, and protect shared heritage directly shapes the long-term livability of urban, coastal, and rural settlements.
          </p>

          <SubHeading title="1.2 What SDG 11 Focuses On" />
          <p>
            Rather than focusing narrowly on urban infrastructure alone, SDG 11 encompasses safe and accessible transport systems (<strong>Target 11.2</strong>), inclusive and balanced settlement planning (<strong>Target 11.3</strong>), safeguarding cultural and natural heritage (<strong>Target 11.4</strong>), lowering per-capita environmental strain such as unmanaged waste (<strong>Target 11.6</strong>), and strengthening positive economic and social links between urban, peri-urban, and rural areas (<strong>Target 11.a</strong>).
          </p>

          <SubHeading title="1.3 Connection with Sustainable Tourism" />
          <p>
            Domestic tourism directly connects metropolitan cities with smaller heritage towns, hill stations, coastal villages, and ecological reserves. When travel demand clusters unpredictably in a handful of famous locations, host communities face traffic congestion, waste-management overload, water stress, and seasonal price spikes. Conversely, thoughtfully distributed and well-informed tourism channels visitor spending toward local homestays, artisans, regional food providers, and public transit—supporting local livelihoods while helping preserve cultural and environmental assets.
          </p>

          <SubHeading title="1.4 Why This Problem Is Important" />
          <p>
            In Maharashtra—home to historic Sahyadri forts, the Konkan coastline, cave complexes, agricultural plateaus, and biodiversity zones—weekend and festive travel continues to be a major cultural activity for students, families, and working professionals. However, travel information online heavily favors already-crowded commercial hubs. Without accessible tools that encourage balanced exploration, responsible visitor habits, and transparent budgeting, tourism inadvertently increases pressure on popular towns while bypassing communities that could benefit meaningfully from sustainable visitors.
          </p>

          <SubHeading title="1.5 How Ghumo Contributes to SDG 11" />
          <p>
            Ghumo operationalizes sustainable tourism at the moment travellers make decisions—during trip discovery and itinerary planning. Rather than presenting sustainability as an abstract slogan, the platform embeds offbeat regional alternatives, public-transit notes, heritage etiquette reminders, and local business highlights directly into practical workflows travellers already want (fast trip planning, budgeting, and group expense management).
          </p>
        </div>

        <SdgImpactFlowDiagram />

        <div className="mt-2 avoid-break">
          <p className="text-[11px] font-semibold text-neutral-800 mb-2">
            Table 1.1 — Mapping of Selected UN SDG 11 Targets to Ghumo Capabilities
          </p>
          <table className="w-full border-collapse border border-neutral-200 text-[11px]">
            <thead>
              <tr className="bg-neutral-50 text-left text-neutral-700 border-b border-neutral-300">
                <th className="p-2.5 font-semibold w-[14%] border-r border-neutral-200">SDG Target</th>
                <th className="p-2.5 font-semibold w-[24%] border-r border-neutral-200">Target Focus</th>
                <th className="p-2.5 font-semibold w-[33%] border-r border-neutral-200">Ghumo Mechanism</th>
                <th className="p-2.5 font-semibold w-[29%]">Expected Contribution</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-200 text-neutral-700">
              {SDG_ALIGNMENT_ROWS.map((row) => (
                <tr key={row.target}>
                  <td className="p-2.5 font-semibold text-[#14532D] border-r border-neutral-200 align-top">
                    {row.target}
                  </td>
                  <td className="p-2.5 border-r border-neutral-200 align-top">{row.focus}</td>
                  <td className="p-2.5 border-r border-neutral-200 align-top">{row.ghumoMechanism}</td>
                  <td className="p-2.5 align-top">{row.expectedOutcome}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </DocumentSheet>

      {/* ==================== PAGE 4: SECTION 2 — PROBLEM STATEMENT ==================== */}
      <DocumentSheet id="sec-2" pageNumber={4} totalPages={TOTAL_PAGES} sectionLabel="Section 02 · Problem Statement">
        <SectionHeading
          number="02"
          title="Problem Statement"
          subtitle="Understanding practical traveller friction and community impact in regional tourism"
        />

        <div className="doc-prose">
          <SubHeading title="2.1 What Is the Problem?" />
          <p>
            Planning a short regional or group trip today requires manually stitching together disconnected tools: video reels for inspiration, search engines for attractions, map apps for travel distances, note apps for rough schedules, messaging groups for discussions, and spreadsheets or mental math for shared budgets. In addition, mainstream recommendation lists rarely account for individual constraints such as travel budget, season, pace, public transport availability, or environmental sensitivity.
          </p>

          <SubHeading title="2.2 Where Does the Problem Exist?" />
          <p>
            This challenge is visible across popular weekend corridors in <strong>Maharashtra</strong>—such as Lonavala, Mahabaleshwar, Matheran, and coastal Alibaug—where holiday arrivals frequently overwhelm road capacity, parking, and local municipal services. Meanwhile, nearby heritage forts, Konkan interior villages, rural craft towns in Marathwada, and eco-cultural sites across Vidarbha remain poorly indexed for everyday travellers. Similar imbalances exist across domestic tourism circuits throughout India.
          </p>

          <SubHeading title="2.3 Who Is Affected?" />
          <p>
            Multiple stakeholder groups experience direct consequences: <strong>(a) Student, solo, and budget travellers</strong> who lack structured guidance and risk overspending; <strong>(b) Friend and family groups</strong> who struggle to coordinate preferences and settle shared bills fairly; <strong>(c) Local small businesses</strong>—including family-run homestays, local guides, and regional eateries—that lack digital visibility compared to large hotel chains; and <strong>(d) Host residents and civic ecosystems</strong> managing seasonal congestion, litter, and infrastructure strain.
          </p>

          <SubHeading title="2.4 Why Is It Serious?" />
          <p>
            Tourism represents both an important livelihood opportunity and a tangible environmental load. When travellers arrive unprepared without clear route logic, realistic budgets, or heritage etiquette, trip quality declines for visitors while local communities absorb the side effects of crowding and unmanaged waste. Poor group expense transparency also creates unnecessary interpersonal conflict and discourages organized shared travel using public or pooled transport.
          </p>

          <SubHeading title="2.5 Realistic Illustrative Scenario (Qualitative Example)" />
          <div className="border border-neutral-200 bg-neutral-50/80 p-4 rounded-sm text-[12.5px] leading-relaxed text-neutral-700 my-2.5">
            <p>
              Consider a group of five college students in Pune planning a two-day monsoon weekend trip. Because their search results surface only two famous hill stations, they default to a heavily congested route. Their draft plan lives in an unstructured chat thread, nobody tracks who booked bus tickets versus snacks, and their final spend exceeds expectations due to unplanned local taxis and peak-season food prices. A quieter, train-accessible heritage town with a local homestay—and clear eco-guidelines—never enters their consideration set simply because no single tool surfaced it with budget clarity.
            </p>
          </div>

          <SubHeading title="2.6 What Happens If the Problem Remains Unsolved?" />
          <p>
            Without better planning infrastructure, peak-season bottlenecks at established hotspots are likely to worsen, diminishing resident quality of life and putting further strain on fragile fort, coastal, and forest environments. Smaller regional communities will continue to miss out on equitable tourism income, and everyday domestic travellers will remain stuck with time-consuming, fragmented, and budget-uncertain trip preparation.
          </p>
        </div>

        <div className="mt-4 avoid-break">
          <p className="text-[11px] font-semibold text-neutral-800 mb-2">
            Table 2.1 — Structured Problem–Impact Summary Matrix
          </p>
          <table className="w-full border-collapse border border-neutral-200 text-[11px]">
            <thead>
              <tr className="bg-neutral-50 text-left text-neutral-700 border-b border-neutral-300">
                <th className="p-2.5 font-semibold w-[23%] border-r border-neutral-200">Core Challenge</th>
                <th className="p-2.5 font-semibold w-[25%] border-r border-neutral-200">Where Observed</th>
                <th className="p-2.5 font-semibold w-[22%] border-r border-neutral-200">Primary Affected Groups</th>
                <th className="p-2.5 font-semibold w-[30%]">Practical Consequence</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-200 text-neutral-700">
              {PROBLEM_MATRIX_ROWS.map((row) => (
                <tr key={row.challenge}>
                  <td className="p-2.5 font-medium text-neutral-900 border-r border-neutral-200 align-top">
                    {row.challenge}
                  </td>
                  <td className="p-2.5 border-r border-neutral-200 align-top">{row.whereObserved}</td>
                  <td className="p-2.5 border-r border-neutral-200 align-top">{row.affectedGroup}</td>
                  <td className="p-2.5 align-top">{row.consequence}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </DocumentSheet>

      {/* ==================== PAGE 5: SECTION 3 — PROPOSED SOLUTION (PART A) ==================== */}
      <DocumentSheet id="sec-3" pageNumber={5} totalPages={TOTAL_PAGES} sectionLabel="Section 03 · Proposed Solution">
        <SectionHeading
          number="03"
          title="Proposed Solution & System Architecture"
          subtitle="How Ghumo integrates AI-assisted discovery with reliable trip planning workflows"
        />

        <div className="doc-prose">
          <SubHeading title="3.1 What Is Ghumo?" />
          <p>
            <strong>Ghumo</strong> (inspired by the everyday Hindi/Marathi invitation to explore and travel) is an integrated, AI-assisted travel planning and sustainable tourism web platform initially curated for <strong>Maharashtra</strong>, with an extensible architecture suitable for expansion across India. It brings destination discovery, personalized natural-language trip assistance, day-by-day itinerary structuring, budget estimation, group expense management, and responsible-tourism advisories into a single cohesive workspace.
          </p>

          <SubHeading title="3.2 How Does the Platform Work? (End-to-End User Workflow)" />
          <p>
            The platform is structured around five sequential, low-friction stages designed for everyday travellers:
          </p>
        </div>

        <ol className="my-3 border border-neutral-200 divide-y divide-neutral-200 text-[12px]">
          <li className="flex gap-4 p-3 bg-white">
            <span className="font-mono text-[11px] font-semibold text-[#1E3A8A] shrink-0 w-16 tabular-nums">
              Step 01
            </span>
            <span className="text-neutral-700 leading-relaxed">
              <strong className="text-neutral-900">Requirement Input:</strong> Users either browse curated Maharashtra destinations by region/season or type natural-language preferences (e.g., trip duration, approximate budget, group size, interests, and preferred transport).
            </span>
          </li>
          <li className="flex gap-4 p-3 bg-neutral-50/60">
            <span className="font-mono text-[11px] font-semibold text-[#1E3A8A] shrink-0 w-16 tabular-nums">
              Step 02
            </span>
            <span className="text-neutral-700 leading-relaxed">
              <strong className="text-neutral-900">AI-Assisted Discovery &amp; Drafting:</strong> The backend AI proxy combines user requirements with curated destination context and sustainability prompts to return structured recommendations—explicitly pairing popular choices with lesser-known alternatives.
            </span>
          </li>
          <li className="flex gap-4 p-3 bg-white">
            <span className="font-mono text-[11px] font-semibold text-[#1E3A8A] shrink-0 w-16 tabular-nums">
              Step 03
            </span>
            <span className="text-neutral-700 leading-relaxed">
              <strong className="text-neutral-900">Structured Itinerary &amp; Eco Advisories:</strong> Users review and edit a day-wise schedule containing Morning/Afternoon/Evening slots, transit hub references, and location-specific responsible-tourism checklists.
            </span>
          </li>
          <li className="flex gap-4 p-3 bg-neutral-50/60">
            <span className="font-mono text-[11px] font-semibold text-[#1E3A8A] shrink-0 w-16 tabular-nums">
              Step 04
            </span>
            <span className="text-neutral-700 leading-relaxed">
              <strong className="text-neutral-900">Deterministic Budget Planning:</strong> The Budget Estimator computes transparent, rule-based category estimates (transport, stay, food, entries, contingency) and per-person ranges without relying on LLM arithmetic.
            </span>
          </li>
          <li className="flex gap-4 p-3 bg-white">
            <span className="font-mono text-[11px] font-semibold text-[#1E3A8A] shrink-0 w-16 tabular-nums">
              Step 05
            </span>
            <span className="text-neutral-700 leading-relaxed">
              <strong className="text-neutral-900">Shared Trip Tracking &amp; Settlement:</strong> During and after the trip, group members log actual shared bills; a deterministic minimum-cash-flow algorithm calculates exact net balances and simplified settlement steps.
            </span>
          </li>
        </ol>

        <SubHeading title="3.3 Proposed High-Level System Architecture" />
        <p className="doc-prose">
          To remain realistic, secure, and maintainable as a student AI capstone, Ghumo follows a clean three-tier web architecture. Critically, all external API keys (such as LLM keys) reside strictly on the backend server rather than in browser code, and deterministic business logic executes separately from AI orchestration.
        </p>

        <SystemArchitectureDiagram />
      </DocumentSheet>

      {/* ==================== PAGE 6: SECTION 3 — PROPOSED SOLUTION (PART B) ==================== */}
      <DocumentSheet pageNumber={6} totalPages={TOTAL_PAGES} sectionLabel="Section 03 · Solution (cont.)">
        <div className="doc-prose">
          <SubHeading title="3.4 How Does AI Contribute to Solving the Problem?" />
          <p>
            Traditional filter-based travel sites force users to translate nuanced plans into rigid dropdown boxes. Ghumo applies a hosted Large Language Model (LLM) via structured prompting to bridge unstructured traveller intent with organized trip planning. Specifically, AI contributes in three clearly scoped ways:
          </p>
          <p>
            <strong>(1) Natural-Language Intent Parsing:</strong> Users can describe needs conversationally (e.g., <em>“Two-day peaceful fort trip from Pune by bus under ₹3,000 per student”</em>), and AI extracts structured constraints for planning. <strong>(2) Contextual Itinerary Synthesis:</strong> AI drafts balanced daily sequences that respect geography and avoid excessive backtracking. <strong>(3) Sustainable Contextualization:</strong> AI weaves relevant local etiquette, off-peak alternatives, and small-business highlights into the suggestion output rather than relying on static generic banners.
          </p>
          <p>
            Equally important for responsible AI engineering is knowing where <em>not</em> to use AI. Financial arithmetic, budget sums, group debt simplification, authentication, and database access are intentionally implemented using standard deterministic code so outputs remain exact, testable, and auditable.
          </p>
        </div>

        <AiVsRuleBoundaryDiagram />

        <div className="doc-prose">
          <SubHeading title="3.5 Benefits to Travellers and Local Communities" />
          <p>
            <strong>For Travellers:</strong> Consolidates research, itinerary editing, transit reference notes, budgets, and shared group settlements in one workspace—reducing planning fatigue, lowering unexpected cost surprises, and introducing travellers to rewarding less-crowded destinations.
          </p>
          <p>
            <strong>For Local Communities:</strong> Increases digital discoverability for heritage towns, rural homestays, local guides, and regional food cooperatives that lack commercial advertising budgets. Encouraging respectful visitor preparation also supports long-term care of shared cultural and natural sites.
          </p>

          <SubHeading title="3.6 Who Will Use the Application?" />
          <p>
            Table 3.1 summarizes the primary direct user groups and indirect community beneficiaries addressed by the Ghumo design.
          </p>
        </div>

        <div className="mt-3 avoid-break">
          <p className="text-[11px] font-semibold text-neutral-800 mb-2">
            Table 3.1 — Target User Profiles and Expected Platform Value
          </p>
          <table className="w-full border-collapse border border-neutral-200 text-[11px]">
            <thead>
              <tr className="bg-neutral-50 text-left text-neutral-700 border-b border-neutral-300">
                <th className="p-2.5 font-semibold w-[24%] border-r border-neutral-200">User Group</th>
                <th className="p-2.5 font-semibold w-[25%] border-r border-neutral-200">Typical Travel Context</th>
                <th className="p-2.5 font-semibold w-[24%] border-r border-neutral-200">Primary Pain Point</th>
                <th className="p-2.5 font-semibold w-[27%]">Value Delivered by Ghumo</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-200 text-neutral-700">
              {PERSONA_PROFILES.map((p) => (
                <tr key={p.persona}>
                  <td className="p-2.5 font-medium text-neutral-900 border-r border-neutral-200 align-top">
                    {p.persona}
                  </td>
                  <td className="p-2.5 border-r border-neutral-200 align-top">{p.travelContext}</td>
                  <td className="p-2.5 border-r border-neutral-200 align-top">{p.primaryPainPoint}</td>
                  <td className="p-2.5 align-top">{p.ghumoValue}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-5 border border-neutral-200 bg-neutral-50/70 p-4 rounded-sm avoid-break">
          <h4 className="text-[12px] font-semibold text-neutral-900 mb-1.5">
            Design Principle: Practicality Before Hype
          </h4>
          <p className="text-[11.5px] leading-relaxed text-neutral-700">
            Sustainable tourism platforms succeed when responsible options are the easiest options to adopt. Ghumo avoids preaching or guilt-based prompts; instead, it pairs everyday convenience (clear transit steps, realistic student budgets, effortless bill splitting) with quietly surfaced low-impact choices and official verification disclaimers wherever prices or timetables may change.
          </p>
        </div>
      </DocumentSheet>

      {/* ==================== PAGE 7: SECTION 4 — FEATURES (PART A) ==================== */}
      <DocumentSheet id="sec-4" pageNumber={7} totalPages={TOTAL_PAGES} sectionLabel="Section 04 · Project Features">
        <SectionHeading
          number="04"
          title="Project Features"
          subtitle="Detailed breakdown distinguishing actual AI capabilities from ordinary application features"
        />

        <p className="doc-prose mb-4">
          Ghumo comprises seven cohesive modules. Table 4.1 provides a transparent at-a-glance classification separating <strong>AI-powered</strong>, <strong>hybrid</strong>, and <strong>standard deterministic</strong> features alongside their editable implementation status.
        </p>

        {/* Feature Overview Matrix */}
        <div className="avoid-break mb-5">
          <p className="text-[11px] font-semibold text-neutral-800 mb-2">
            Table 4.1 — Feature Classification and Implementation Transparency Matrix
          </p>
          <table className="w-full border-collapse border border-neutral-200 text-[10.8px]">
            <thead>
              <tr className="bg-neutral-50 text-left text-neutral-700 border-b border-neutral-300">
                <th className="p-2 font-semibold w-[8%] border-r border-neutral-200">ID</th>
                <th className="p-2 font-semibold w-[26%] border-r border-neutral-200">Feature Module</th>
                <th className="p-2 font-semibold w-[28%] border-r border-neutral-200">Technical Classification</th>
                <th className="p-2 font-semibold w-[23%] border-r border-neutral-200">Primary SDG Link</th>
                <th className="p-2 font-semibold w-[15%]">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-200 text-neutral-700">
              {CORE_FEATURES.map((feat) => {
                const status = featureStatuses[feat.id] ?? feat.defaultStatus;
                return (
                  <tr key={feat.id}>
                    <td className="p-2 font-mono text-[10px] text-neutral-500 border-r border-neutral-200 tabular-nums">
                      {feat.number}
                    </td>
                    <td className="p-2 font-medium text-neutral-900 border-r border-neutral-200">
                      {feat.name}
                    </td>
                    <td className="p-2 border-r border-neutral-200">
                      <span
                        className={
                          feat.category === 'AI-Powered'
                            ? 'text-[#1E3A8A] font-medium'
                            : feat.category === 'Hybrid (AI + Rule Logic)'
                              ? 'text-neutral-800 font-medium'
                              : 'text-[#14532D] font-medium'
                        }
                      >
                        {feat.category}
                      </span>
                    </td>
                    <td className="p-2 border-r border-neutral-200 text-neutral-600">
                      {feat.id === 'group-expenses' || feat.id === 'budget-estimator'
                        ? 'SDG 11.2 / Inclusive access'
                        : feat.id === 'sustainable-travel'
                          ? 'SDG 11.4 / Heritage care'
                          : 'SDG 11.3 & 11.a / Dispersal'}
                    </td>
                    <td className={`p-2 ${statusTextClass(status)}`}>{status}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Detailed Descriptions 4.1 - 4.4 */}
        <div className="space-y-4">
          {CORE_FEATURES.slice(0, 4).map((feat) => {
            const status = featureStatuses[feat.id] ?? feat.defaultStatus;
            return (
              <section key={feat.id} className="avoid-break border border-neutral-200 p-4 rounded-sm bg-white">
                <div className="flex flex-wrap items-baseline justify-between gap-2 pb-2 mb-2 border-b border-neutral-100">
                  <h3 className="font-serif text-[14.5px] font-semibold text-neutral-900">
                    {feat.number} {feat.name}
                  </h3>
                  <span className="text-[10.5px] text-neutral-500 font-sans">
                    <span>{feat.category}</span>
                    <span className="mx-1.5" aria-hidden="true">·</span>
                    <span className={statusTextClass(status)}>{status}</span>
                  </span>
                </div>
                <p className="text-[12px] leading-relaxed text-neutral-700 mb-2">
                  {feat.shortDescription}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-[11px] pt-1.5 border-t border-neutral-100">
                  <p className="text-neutral-600">
                    <strong className="text-neutral-800">AI vs. Logic Role:</strong> {feat.aiRole}
                  </p>
                  <p className="text-neutral-600">
                    <strong className="text-neutral-800">Inputs &amp; Outputs:</strong> {feat.inputsAndOutputs}
                  </p>
                </div>
              </section>
            );
          })}
        </div>
      </DocumentSheet>

      {/* ==================== PAGE 8: SECTION 4 — FEATURES (PART B) ==================== */}
      <DocumentSheet pageNumber={8} totalPages={TOTAL_PAGES} sectionLabel="Section 04 · Features (cont.)">
        <div className="space-y-4">
          {CORE_FEATURES.slice(4).map((feat) => {
            const status = featureStatuses[feat.id] ?? feat.defaultStatus;
            return (
              <section key={feat.id} className="avoid-break border border-neutral-200 p-4 rounded-sm bg-white">
                <div className="flex flex-wrap items-baseline justify-between gap-2 pb-2 mb-2 border-b border-neutral-100">
                  <h3 className="font-serif text-[14.5px] font-semibold text-neutral-900">
                    {feat.number} {feat.name}
                  </h3>
                  <span className="text-[10.5px] text-neutral-500 font-sans">
                    <span>{feat.category}</span>
                    <span className="mx-1.5" aria-hidden="true">·</span>
                    <span className={statusTextClass(status)}>{status}</span>
                  </span>
                </div>
                <p className="text-[12px] leading-relaxed text-neutral-700 mb-2">
                  {feat.shortDescription}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-[11px] pt-1.5 border-t border-neutral-100">
                  <p className="text-neutral-600">
                    <strong className="text-neutral-800">AI vs. Logic Role:</strong> {feat.aiRole}
                  </p>
                  <p className="text-neutral-600">
                    <strong className="text-neutral-800">SDG 11 Contribution:</strong> {feat.sdgContribution}
                  </p>
                </div>
              </section>
            );
          })}
        </div>

        {/* Illustrative Deterministic Group Expense Example */}
        <div className="mt-6 avoid-break">
          <SubHeading title="4.8 Illustrative Walkthrough: Deterministic Group Expense Settlement" />
          <p className="doc-prose mb-3">
            To demonstrate how Ghumo prevents LLM hallucination in financial calculations, the table and diagram below illustrate a sample 4-person weekend trip ledger processed purely by deterministic settlement logic (greedy creditor–debtor matching). <em>These sample numbers are illustrative algorithmic examples and do not represent live user telemetry.</em>
          </p>

          <table className="w-full border-collapse border border-neutral-200 text-[11px] mb-3 tabular-nums">
            <thead>
              <tr className="bg-neutral-50 text-left text-neutral-700 border-b border-neutral-300">
                <th className="p-2 font-semibold border-r border-neutral-200">Expense Description</th>
                <th className="p-2 font-semibold w-[16%] border-r border-neutral-200">Paid By</th>
                <th className="p-2 font-semibold w-[16%] border-r border-neutral-200 text-right">Amount</th>
                <th className="p-2 font-semibold w-[24%]">Split Rule</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-200 text-neutral-700">
              {EXPENSE_EXAMPLE_ROWS.map((row) => (
                <tr key={row.item}>
                  <td className="p-2 border-r border-neutral-200">{row.item}</td>
                  <td className="p-2 border-r border-neutral-200">{row.paidBy}</td>
                  <td className="p-2 border-r border-neutral-200 text-right font-mono">{row.amount}</td>
                  <td className="p-2">{row.split}</td>
                </tr>
              ))}
              <tr className="bg-neutral-50 font-semibold text-neutral-900">
                <td className="p-2 border-r border-neutral-200">Total Shared Trip Spend</td>
                <td className="p-2 border-r border-neutral-200">4 Travellers</td>
                <td className="p-2 border-r border-neutral-200 text-right font-mono">₹8,400</td>
                <td className="p-2">Fair share: ₹2,100 each</td>
              </tr>
            </tbody>
          </table>

          <ExpenseSettlementDiagram />
        </div>
      </DocumentSheet>

      {/* ==================== PAGE 9: SECTION 5 — TECHNOLOGY STACK ==================== */}
      <DocumentSheet id="sec-5" pageNumber={9} totalPages={TOTAL_PAGES} sectionLabel="Section 05 · Technology Stack">
        <SectionHeading
          number="05"
          title="Technology Stack & Technical Feasibility"
          subtitle="Practical student-level architecture organized across all six engineering layers"
        />

        <div className="border border-neutral-200 bg-neutral-50 p-3.5 rounded-sm mb-4 text-[11.5px] leading-relaxed text-neutral-700">
          <strong className="text-neutral-900">Implementation Honesty Statement:</strong> The stack below is the recommended, practical architecture for building Ghumo as a student AI capstone. <em>No technology listed in Table 5.1 is claimed to be deployed or implemented unless explicitly updated to “Implemented” to match verified code in the student’s submitted repository.</em>
        </div>

        <div className="avoid-break mb-5">
          <p className="text-[11px] font-semibold text-neutral-800 mb-2">
            Table 5.1 — Proposed Technology Stack by Architectural Layer
          </p>
          <table className="w-full border-collapse border border-neutral-200 text-[10.8px]">
            <thead>
              <tr className="bg-neutral-50 text-left text-neutral-700 border-b border-neutral-300">
                <th className="p-2.5 font-semibold w-[19%] border-r border-neutral-200">Layer</th>
                <th className="p-2.5 font-semibold w-[24%] border-r border-neutral-200">Recommended Tools</th>
                <th className="p-2.5 font-semibold w-[24%] border-r border-neutral-200">Primary Purpose</th>
                <th className="p-2.5 font-semibold w-[21%] border-r border-neutral-200">Why Student-Suitable</th>
                <th className="p-2.5 font-semibold w-[12%]">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-200 text-neutral-700">
              {TECH_STACK_ITEMS.map((item) => {
                const status = techStatuses[item.id] ?? item.defaultStatus;
                return (
                  <tr key={item.id}>
                    <td className="p-2.5 font-medium text-neutral-900 border-r border-neutral-200 align-top">
                      {item.layer}
                    </td>
                    <td className="p-2.5 font-mono text-[10px] text-[#1E3A8A] border-r border-neutral-200 align-top">
                      {item.technology}
                    </td>
                    <td className="p-2.5 border-r border-neutral-200 align-top">{item.purpose}</td>
                    <td className="p-2.5 border-r border-neutral-200 align-top">{item.rationale}</td>
                    <td className={`p-2.5 align-top ${statusTextClass(status)}`}>{status}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="doc-prose space-y-3">
          <SubHeading title="5.1 Database Selection Rationale (Relational vs. Document)" />
          <p>
            For a student prototype, two viable database pathways are recommended: <strong>PostgreSQL</strong> (well-suited to structured foreign keys connecting users, trips, expenses, and split participants with ACID transaction safety) or <strong>Firebase Firestore / MongoDB</strong> (useful for rapid schema iteration and real-time client synchronization). Either option avoids unnecessary operational complexity while remaining free-tier friendly for academic demos.
          </p>

          <SubHeading title="5.2 Security, Privacy & API Cost Controls" />
          <p>
            Calling LLM APIs directly from browser JavaScript exposes secret API keys and invites abuse. Ghumo routes all AI requests through a server-side proxy reading keys from environment variables (<code>.env</code>, excluded via <code>.gitignore</code>). Additional capstone-level safeguards include basic request rate limiting, strict input-length bounds, schema validation of AI JSON output before rendering, and keeping private group expense records scoped strictly to trip participants.
          </p>

          <SubHeading title="5.3 Feasibility & Maintainability Assessment" />
          <p>
            Rather than attempting to fine-tune or train a custom foundation model—which demands prohibitive compute and labeled travel datasets—Ghumo leverages existing hosted LLM APIs with careful prompt engineering and curated local data. This keeps development costs minimal, speeds up iteration, and makes the project realistically achievable within a single academic capstone cycle.
          </p>
        </div>
      </DocumentSheet>

      {/* ==================== PAGE 10: SECTION 6 — SCREENSHOTS (PART 1) ==================== */}
      <DocumentSheet id="sec-6" pageNumber={10} totalPages={TOTAL_PAGES} sectionLabel="Section 06 · Proof of Work">
        <SectionHeading
          number="06"
          title="Project Screenshots (Proof of Work)"
          subtitle="Dedicated evidence slots for verified application captures — zero fabricated mockups"
        />

        <div className="border border-neutral-200 bg-neutral-50 p-3.5 rounded-sm mb-5 text-[11.5px] leading-relaxed text-neutral-700">
          <strong className="text-neutral-900">Academic Integrity Guidelines:</strong> Do <strong>not</strong> insert AI-generated imagery or fabricated UI mockups as proof of work. Click any slot below (or drag &amp; drop a PNG/JPG) to embed genuine screenshots from your running prototype. Un-uploaded frames remain transparently marked as placeholders in both PDF and DOCX exports.
        </div>

        <div className="space-y-6">
          {screenshots.slice(0, 2).map((slot) => (
            <ScreenshotSlot
              key={slot.id}
              slot={slot}
              onUpload={onUploadScreenshot}
              onRemove={onRemoveScreenshot}
              onCaptionChange={onCaptionChange}
            />
          ))}
        </div>
      </DocumentSheet>

      {/* ==================== PAGE 11: SECTION 6 — SCREENSHOTS (PART 2) ==================== */}
      <DocumentSheet pageNumber={11} totalPages={TOTAL_PAGES} sectionLabel="Section 06 · Screenshots (cont.)">
        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-neutral-500 mb-4">
          Section 06 (Continued) — AI Assistant &amp; Trip Planning Dashboard Evidence
        </p>

        <div className="space-y-6">
          {screenshots.slice(2, 4).map((slot) => (
            <ScreenshotSlot
              key={slot.id}
              slot={slot}
              onUpload={onUploadScreenshot}
              onRemove={onRemoveScreenshot}
              onCaptionChange={onCaptionChange}
            />
          ))}
        </div>
      </DocumentSheet>

      {/* ==================== PAGE 12: SECTION 6 — SCREENSHOTS (PART 3) ==================== */}
      <DocumentSheet pageNumber={12} totalPages={TOTAL_PAGES} sectionLabel="Section 06 · Screenshots (cont.)">
        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-neutral-500 mb-4">
          Section 06 (Continued) — Group Expenses, Discovery &amp; Evidence Log
        </p>

        <div className="space-y-5">
          {screenshots.slice(4, 6).map((slot) => (
            <ScreenshotSlot
              key={slot.id}
              slot={slot}
              onUpload={onUploadScreenshot}
              onRemove={onRemoveScreenshot}
              onCaptionChange={onCaptionChange}
            />
          ))}
        </div>

        <div className="mt-5 avoid-break">
          <p className="text-[11px] font-semibold text-neutral-800 mb-2">
            Table 6.1 — Screenshot Proof-of-Work Verification Log
          </p>
          <table className="w-full border-collapse border border-neutral-200 text-[10.5px]">
            <thead>
              <tr className="bg-neutral-50 text-left text-neutral-700 border-b border-neutral-300">
                <th className="p-2 font-semibold w-[13%] border-r border-neutral-200">Figure</th>
                <th className="p-2 font-semibold w-[36%] border-r border-neutral-200">Required View</th>
                <th className="p-2 font-semibold w-[22%] border-r border-neutral-200">File / Viewport</th>
                <th className="p-2 font-semibold w-[15%] border-r border-neutral-200">Captured</th>
                <th className="p-2 font-semibold w-[14%]">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-200 text-neutral-700 tabular-nums">
              {screenshots.map((slot) => (
                <tr key={slot.id}>
                  <td className="p-2 font-mono text-[10px] border-r border-neutral-200">{slot.figureNumber}</td>
                  <td className="p-2 border-r border-neutral-200">{slot.title}</td>
                  <td className="p-2 border-r border-neutral-200 truncate max-w-[140px]">
                    {slot.fileName || slot.recommendedViewport}
                  </td>
                  <td className="p-2 border-r border-neutral-200">{slot.capturedDate || '—'}</td>
                  <td className={`p-2 font-medium ${slot.imageDataUrl ? 'text-[#14532D]' : 'text-neutral-500'}`}>
                    {slot.imageDataUrl ? 'Attached' : 'Pending'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </DocumentSheet>

      {/* ==================== PAGE 13: SECTION 7 — OPEN SOURCE REPOSITORY ==================== */}
      <DocumentSheet id="sec-7" pageNumber={13} totalPages={TOTAL_PAGES} sectionLabel="Section 07 · Repository">
        <SectionHeading
          number="07"
          title="Open Source Repository & Documentation"
          subtitle="Source code organization, local setup steps, and planned API reference"
        />

        {/* Repo Metadata Table */}
        <div className="avoid-break mb-4">
          <p className="text-[11px] font-semibold text-neutral-800 mb-2">
            Table 7.1 — Repository Metadata (Update Placeholders Before Submission)
          </p>
          <table className="w-full border-collapse border border-neutral-200 text-[11px]">
            <tbody>
              <tr className="border-b border-neutral-200">
                <th className="w-[30%] text-left font-medium bg-neutral-50 text-neutral-600 p-2.5 border-r border-neutral-200">
                  GitHub Repository URL
                </th>
                <td className="p-2.5 font-mono text-[10.5px] text-[#1E3A8A] break-all">
                  {metadata.githubRepoUrl}
                </td>
              </tr>
              <tr className="border-b border-neutral-200">
                <th className="text-left font-medium bg-neutral-50 text-neutral-600 p-2.5 border-r border-neutral-200">
                  Live Demo URL (Optional)
                </th>
                <td className="p-2.5 font-mono text-[10.5px] text-neutral-700 break-all">
                  {metadata.liveDemoUrl}
                </td>
              </tr>
              <tr className="border-b border-neutral-200">
                <th className="text-left font-medium bg-neutral-50 text-neutral-600 p-2.5 border-r border-neutral-200">
                  Default Branch · License
                </th>
                <td className="p-2.5 text-neutral-800">
                  <span className="font-mono text-[10.5px]">{metadata.repositoryBranch}</span> · {metadata.licenseType}
                </td>
              </tr>
              <tr>
                <th className="text-left font-medium bg-neutral-50 text-neutral-600 p-2.5 border-r border-neutral-200">
                  Short README Description
                </th>
                <td className="p-2.5 text-neutral-700 leading-relaxed">
                  Ghumo is an AI-assisted travel planning and sustainable tourism web platform aligned with UN SDG 11, helping travellers plan regional Maharashtra trips, discover lesser-known communities, estimate budgets, and settle shared group expenses transparently.
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Source Tree + Installation */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 mb-5 avoid-break">
          <div className="lg:col-span-7">
            <p className="text-[11px] font-semibold text-neutral-800 mb-1.5">
              7.1 Proposed Source Code Structure
            </p>
            <pre className="bg-neutral-50 border border-neutral-200 rounded-sm p-3 text-[9.2px] leading-[1.52] font-mono text-neutral-800 overflow-x-auto">
              {REPOSITORY_STRUCTURE}
            </pre>
          </div>
          <div className="lg:col-span-5 flex flex-col gap-3">
            <div>
              <p className="text-[11px] font-semibold text-neutral-800 mb-1.5">
                7.2 Local Installation Instructions
              </p>
              <pre className="bg-neutral-50 border border-neutral-200 rounded-sm p-3 text-[9.5px] leading-[1.6] font-mono text-neutral-800 overflow-x-auto">{`# 1. Prerequisites: Node.js v18+, npm, Git
# 2. Clone your repository
git clone ${metadata.githubRepoUrl}
cd ghumo-capstone

# 3. Install dependencies
npm install

# 4. Configure environment variables
cp .env.example .env
# Add server-side API keys & DB URL to .env

# 5. Start development server
npm run dev

# 6. Build production bundle
npm run build`}</pre>
            </div>
            <div className="border border-neutral-200 bg-white p-3 rounded-sm text-[10.5px] text-neutral-600 leading-relaxed">
              <strong className="text-neutral-900">Repository Hygiene Checklist:</strong> Include a thorough <code>README.md</code>, never commit real <code>.env</code> secrets, maintain clear commit messages, and store verified demo captures inside <code>docs/screenshots/</code>.
            </div>
          </div>
        </div>

        {/* Basic Documentation: API Endpoints */}
        <div className="avoid-break">
          <p className="text-[11px] font-semibold text-neutral-800 mb-2">
            Table 7.2 — Planned REST API Documentation Summary (Reference Specification)
          </p>
          <table className="w-full border-collapse border border-neutral-200 text-[10.5px]">
            <thead>
              <tr className="bg-neutral-50 text-left text-neutral-700 border-b border-neutral-300">
                <th className="p-2 font-semibold w-[10%] border-r border-neutral-200">Method</th>
                <th className="p-2 font-semibold w-[28%] border-r border-neutral-200">Endpoint Path</th>
                <th className="p-2 font-semibold w-[16%] border-r border-neutral-200">Module</th>
                <th className="p-2 font-semibold w-[33%] border-r border-neutral-200">Description</th>
                <th className="p-2 font-semibold w-[13%]">Auth</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-200 text-neutral-700">
              {API_ENDPOINTS.map((ep) => (
                <tr key={`${ep.method}-${ep.path}`}>
                  <td className="p-2 font-mono text-[9.5px] font-semibold text-[#1E3A8A] border-r border-neutral-200">
                    {ep.method}
                  </td>
                  <td className="p-2 font-mono text-[9.5px] border-r border-neutral-200 break-all">
                    {ep.path}
                  </td>
                  <td className="p-2 border-r border-neutral-200">{ep.category}</td>
                  <td className="p-2 border-r border-neutral-200">{ep.description}</td>
                  <td className="p-2 text-neutral-600">{ep.authRequired}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </DocumentSheet>

      {/* ==================== PAGE 14: SECTION 8 — FUTURE SCOPE ==================== */}
      <DocumentSheet id="sec-8" pageNumber={14} totalPages={TOTAL_PAGES} sectionLabel="Section 08 · Future Scope">
        <SectionHeading
          number="08"
          title="Future Scope & Phased Roadmap"
          subtitle="Realistic evolution pathways beyond the student capstone prototype"
        />

        <p className="doc-prose mb-4">
          To keep the capstone deliverable achievable within a single academic program while demonstrating long-term product vision, Ghumo separates immediate prototype priorities from future enhancements across regional expansion, language access, institutional partnerships, and mobile usability.
        </p>

        <div className="grid grid-cols-1 gap-3 mb-6">
          {FUTURE_SCOPE_ITEMS.map((item) => (
            <div key={item.title} className="avoid-break border border-neutral-200 bg-white px-4 py-3 rounded-sm">
              <h3 className="font-serif text-[13.5px] font-semibold text-neutral-900 mb-1">
                {item.title}
              </h3>
              <p className="text-[11.8px] leading-relaxed text-neutral-700">{item.body}</p>
            </div>
          ))}
        </div>

        <div className="avoid-break">
          <p className="text-[11px] font-semibold text-neutral-800 mb-2">
            Table 8.1 — Indicative Three-Phase Development Roadmap
          </p>
          <table className="w-full border-collapse border border-neutral-200 text-[11px]">
            <thead>
              <tr className="bg-neutral-50 text-left text-neutral-700 border-b border-neutral-300">
                <th className="p-2.5 font-semibold w-[24%] border-r border-neutral-200">Phase</th>
                <th className="p-2.5 font-semibold w-[19%] border-r border-neutral-200">Horizon</th>
                <th className="p-2.5 font-semibold w-[21%] border-r border-neutral-200">Strategic Focus</th>
                <th className="p-2.5 font-semibold w-[36%]">Key Planned Deliverables</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-200 text-neutral-700">
              {ROADMAP_PHASES.map((rp) => (
                <tr key={rp.phase}>
                  <td className="p-2.5 font-medium text-neutral-900 border-r border-neutral-200 align-top">
                    {rp.phase}
                  </td>
                  <td className="p-2.5 font-mono text-[10px] text-neutral-600 border-r border-neutral-200 align-top">
                    {rp.timeline}
                  </td>
                  <td className="p-2.5 border-r border-neutral-200 align-top">{rp.focus}</td>
                  <td className="p-2.5 align-top">{rp.deliverables}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </DocumentSheet>

      {/* ==================== PAGE 15: SECTION 9 — CONCLUSION, REFERENCES & CHECKLIST ==================== */}
      <DocumentSheet id="sec-9" pageNumber={15} totalPages={TOTAL_PAGES} sectionLabel="Section 09 · Conclusion">
        <SectionHeading
          number="09"
          title="Conclusion, Limitations & References"
          subtitle="Expected social impact, ethical AI guardrails, references, and submission checklist"
        />

        <div className="doc-prose">
          <SubHeading title="9.1 Conclusion and Expected Social Impact" />
          <p>
            <strong>Ghumo</strong> demonstrates how practical artificial intelligence—paired with disciplined, deterministic software engineering—can turn an everyday student and family challenge into an instrument for sustainable regional development. By simplifying trip discovery, itinerary organization, budget estimation, and group expense settlement within a single platform, Ghumo lowers the effort barrier to exploring Maharashtra responsibly.
          </p>
          <p>
            Aligned with <strong>United Nations SDG 11 (Sustainable Cities and Communities)</strong>, the project’s expected social impact centers on three qualitative outcomes: <strong>(1) Balanced Destination Awareness</strong>, encouraging travellers to consider lesser-known heritage, rural, and coastal communities alongside peak-season hotspots; <strong>(2) Local Economic Inclusion</strong>, guiding everyday travel spending toward family-run homestays, local guides, and regional food providers; and <strong>(3) Responsible Visitor Preparedness</strong>, placing practical heritage etiquette, waste-reduction reminders, and public-transit options directly into the itinerary workflow.
          </p>

          <SubHeading title="9.2 Known Limitations and Ethical AI Considerations" />
          <p>
            As a student-level capstone proposal, Ghumo acknowledges key boundaries: hosted LLM outputs can occasionally contain outdated opening hours or approximate fare estimates (<em>hallucination risk</em>), requiring visible advisories prompting users to confirm critical schedules with official transport portals. Rural connectivity constraints mean offline caching will be essential for future mobile versions, and group expense data must remain strictly access-controlled to protect member privacy.
          </p>

          <SubHeading title="9.3 References" />
          <ol className="list-decimal pl-5 space-y-1.5 text-[11.5px] leading-relaxed text-neutral-700 mt-1.5">
            <li>
              United Nations, Department of Economic and Social Affairs. <em>Sustainable Development Goal 11: Make cities and human settlements inclusive, safe, resilient and sustainable.</em>{' '}
              <span className="font-mono text-[10px] text-neutral-500">sdgs.un.org/goals/goal11</span>
            </li>
            <li>
              UN Tourism (formerly UNWTO). <em>Sustainable Development and Tourism Guidelines.</em>{' '}
              <span className="font-mono text-[10px] text-neutral-500">unwto.org/sustainable-development</span>
            </li>
            <li>
              Ministry of Tourism, Government of India. <em>National Strategy for Sustainable Tourism &amp; Responsible Traveller Advisories.</em>{' '}
              <span className="font-mono text-[10px] text-neutral-500">tourism.gov.in</span>
            </li>
            <li>
              Maharashtra Tourism Development Corporation (MTDC). <em>Official Destination &amp; Heritage Information Portal.</em>{' '}
              <span className="font-mono text-[10px] text-neutral-500">maharashtratourism.gov.in</span>
            </li>
            <li>
              OWASP Foundation. <em>API Security Top 10 — Server-Side Secret Protection &amp; Input Validation Guidance.</em>{' '}
              <span className="font-mono text-[10px] text-neutral-500">owasp.org</span>
            </li>
          </ol>
        </div>

        {/* Appendix Pre-Submission Checklist */}
        <div className="mt-7 pt-5 border-t border-neutral-300 avoid-break">
          <h3 className="font-serif text-[15px] font-semibold text-neutral-900 mb-1.5">
            Appendix A — Pre-Submission Readiness Checklist
          </h3>
          <p className="text-[11px] text-neutral-600 mb-3">
            Use this checklist (interactive on screen, printable as verification) to confirm all placeholders and evidence items are finalized prior to Lenovo LEAP evaluation.
          </p>

          <div className="space-y-2">
            {DEFAULT_CHECKLIST.map((item) => {
              const checked = Boolean(checklist[item.id]);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onToggleChecklist(item.id)}
                  className="w-full text-left flex items-start gap-2.5 px-3 py-2 border border-neutral-200 rounded-sm bg-neutral-50/40 hover:bg-neutral-50 transition-colors cursor-pointer"
                >
                  <span
                    className={`mt-0.5 w-3.5 h-3.5 rounded-[2px] flex items-center justify-center shrink-0 border ${
                      checked
                        ? 'bg-[#14532D] border-[#14532D] text-white'
                        : 'bg-white border-neutral-400'
                    }`}
                  >
                    {checked && <Check className="w-2.5 h-2.5" />}
                  </span>
                  <span className="text-[11px] text-neutral-700 leading-snug">{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Closing Sign-off */}
        <div className="mt-auto pt-8 flex items-end justify-between text-[11px] text-neutral-600">
          <div>
            <p className="font-semibold text-neutral-900">End of Capstone Project Assignment</p>
            <p className="mt-0.5">Ghumo · UN SDG 11 · Lenovo LEAP: NextGen Scholar Program</p>
          </div>
          <div className="text-right">
            <p className="font-medium text-neutral-800">{metadata.studentName}</p>
            <p className="text-neutral-500">{metadata.institutionName}</p>
          </div>
        </div>
      </DocumentSheet>
    </div>
  );
}
