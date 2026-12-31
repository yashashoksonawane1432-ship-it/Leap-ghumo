import {
  AlignmentType,
  BorderStyle,
  Document,
  Footer,
  Header,
  HeadingLevel,
  ImageRun,
  Packer,
  PageBreak,
  PageNumber,
  Paragraph,
  ShadingType,
  Table,
  TableCell,
  TableRow,
  TextRun,
  WidthType,
} from 'docx';
import { saveAs } from 'file-saver';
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
} from '../data/capstoneData';
import type { CapstoneState } from '../types/capstone';

const COLOR_ACCENT = '1E3A8A';
const COLOR_SDG = '14532D';
const COLOR_INK = '111827';
const COLOR_MUTED = '4B5563';
const COLOR_BORDER = 'D1D5DB';
const COLOR_HEADER_BG = 'F3F4F6';

const CELL_BORDERS = {
  top: { style: BorderStyle.SINGLE, size: 4, color: COLOR_BORDER },
  bottom: { style: BorderStyle.SINGLE, size: 4, color: COLOR_BORDER },
  left: { style: BorderStyle.SINGLE, size: 4, color: COLOR_BORDER },
  right: { style: BorderStyle.SINGLE, size: 4, color: COLOR_BORDER },
};

const CELL_MARGINS = { top: 90, bottom: 90, left: 110, right: 110 };

function sectionKicker(label: string): Paragraph {
  return new Paragraph({
    spacing: { before: 120, after: 40 },
    children: [
      new TextRun({
        text: label.toUpperCase(),
        bold: true,
        size: 18,
        color: COLOR_ACCENT,
        font: 'Calibri',
      }),
    ],
  });
}

function sectionTitle(title: string): Paragraph {
  return new Paragraph({
    heading: HeadingLevel.HEADING_1,
    spacing: { before: 0, after: 140 },
    border: {
      bottom: { color: COLOR_BORDER, space: 6, style: BorderStyle.SINGLE, size: 8 },
    },
    children: [
      new TextRun({
        text: title,
        bold: true,
        size: 32,
        color: COLOR_INK,
        font: 'Georgia',
      }),
    ],
  });
}

function subTitle(title: string): Paragraph {
  return new Paragraph({
    heading: HeadingLevel.HEADING_2,
    spacing: { before: 180, after: 70 },
    children: [
      new TextRun({
        text: title,
        bold: true,
        size: 22,
        color: COLOR_INK,
        font: 'Georgia',
      }),
    ],
  });
}

function bodyParagraph(text: string, opts?: { italics?: boolean; boldPrefix?: string }): Paragraph {
  const runs: TextRun[] = [];
  if (opts?.boldPrefix) {
    runs.push(
      new TextRun({
        text: opts.boldPrefix,
        bold: true,
        size: 20,
        color: COLOR_INK,
        font: 'Calibri',
      }),
    );
  }
  runs.push(
    new TextRun({
      text,
      italics: opts?.italics,
      size: 20,
      color: '1F2937',
      font: 'Calibri',
    }),
  );
  return new Paragraph({
    spacing: { after: 110, line: 276 },
    children: runs,
  });
}

function tableCaption(text: string): Paragraph {
  return new Paragraph({
    spacing: { before: 140, after: 60 },
    children: [
      new TextRun({
        text,
        bold: true,
        size: 18,
        color: COLOR_INK,
        font: 'Calibri',
      }),
    ],
  });
}

function codeBlockParagraph(code: string): Paragraph {
  const lines = code.split('\n');
  const runs: TextRun[] = [];
  lines.forEach((line, idx) => {
    runs.push(
      new TextRun({
        text: line,
        font: 'Courier New',
        size: 15,
        color: COLOR_INK,
        break: idx === 0 ? 0 : 1,
      }),
    );
  });
  return new Paragraph({
    spacing: { before: 80, after: 120, line: 230 },
    shading: { fill: 'F8FAFC', type: ShadingType.CLEAR },
    border: {
      top: { style: BorderStyle.SINGLE, size: 4, color: COLOR_BORDER },
      bottom: { style: BorderStyle.SINGLE, size: 4, color: COLOR_BORDER },
      left: { style: BorderStyle.SINGLE, size: 4, color: COLOR_BORDER },
      right: { style: BorderStyle.SINGLE, size: 4, color: COLOR_BORDER },
    },
    indent: { left: 100, right: 100 },
    children: runs,
  });
}

function makeTable(headers: string[], rows: string[][], colWidthsPct: number[]): Table {
  const headerRow = new TableRow({
    tableHeader: true,
    children: headers.map(
      (h, i) =>
        new TableCell({
          width: { size: colWidthsPct[i], type: WidthType.PERCENTAGE },
          borders: CELL_BORDERS,
          margins: CELL_MARGINS,
          shading: { fill: COLOR_HEADER_BG, type: ShadingType.CLEAR },
          children: [
            new Paragraph({
              children: [
                new TextRun({
                  text: h,
                  bold: true,
                  size: 17,
                  color: COLOR_INK,
                  font: 'Calibri',
                }),
              ],
            }),
          ],
        }),
    ),
  });

  const bodyRows = rows.map(
    (cells) =>
      new TableRow({
        children: cells.map(
          (val, i) =>
            new TableCell({
              width: { size: colWidthsPct[i], type: WidthType.PERCENTAGE },
              borders: CELL_BORDERS,
              margins: CELL_MARGINS,
              children: [
                new Paragraph({
                  spacing: { line: 240 },
                  children: [
                    new TextRun({
                      text: val,
                      size: 17,
                      color: '374151',
                      font: 'Calibri',
                    }),
                  ],
                }),
              ],
            }),
        ),
      }),
  );

  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: [headerRow, ...bodyRows],
  });
}

function calloutBox(title: string, body: string): Table {
  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: [
      new TableRow({
        children: [
          new TableCell({
            borders: CELL_BORDERS,
            margins: { top: 120, bottom: 120, left: 160, right: 160 },
            shading: { fill: 'F8FAFC', type: ShadingType.CLEAR },
            children: [
              new Paragraph({
                spacing: { after: 50 },
                children: [
                  new TextRun({ text: title, bold: true, size: 19, color: COLOR_INK, font: 'Calibri' }),
                ],
              }),
              new Paragraph({
                spacing: { line: 250 },
                children: [
                  new TextRun({ text: body, size: 18, color: COLOR_MUTED, font: 'Calibri' }),
                ],
              }),
            ],
          }),
        ],
      }),
    ],
  });
}

async function svgElementToPngBytes(elementId: string, widthPx = 1100): Promise<{ data: Uint8Array; w: number; h: number } | null> {
  const svgEl = document.getElementById(elementId) as SVGSVGElement | null;
  if (!svgEl) return null;

  try {
    const vb = svgEl.getAttribute('viewBox')?.split(' ').map(Number);
    const ratio = vb && vb.length === 4 && vb[2] > 0 ? vb[3] / vb[2] : 0.3;
    const heightPx = Math.round(widthPx * ratio);

    const cloned = svgEl.cloneNode(true) as SVGSVGElement;
    cloned.setAttribute('width', String(widthPx));
    cloned.setAttribute('height', String(heightPx));
    const serialized = new XMLSerializer().serializeToString(cloned);
    const blob = new Blob([serialized], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);

    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = reject;
      image.src = url;
    });

    const canvas = document.createElement('canvas');
    canvas.width = widthPx;
    canvas.height = heightPx;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      URL.revokeObjectURL(url);
      return null;
    }
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, widthPx, heightPx);
    ctx.drawImage(img, 0, 0, widthPx, heightPx);
    URL.revokeObjectURL(url);

    const pngBlob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/png'));
    if (!pngBlob) return null;
    const buf = await pngBlob.arrayBuffer();
    return { data: new Uint8Array(buf), w: 560, h: Math.round(560 * ratio) };
  } catch {
    return null;
  }
}

async function dataUrlToPngBytes(dataUrl: string): Promise<{ data: Uint8Array; type: 'png' | 'jpg'; w: number; h: number } | null> {
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const i = new Image();
      i.onload = () => resolve(i);
      i.onerror = reject;
      i.src = dataUrl;
    });
    const maxW = 540;
    const scale = img.naturalWidth > maxW ? maxW / img.naturalWidth : 1;
    const w = Math.max(120, Math.round(img.naturalWidth * scale));
    const h = Math.max(80, Math.round(img.naturalHeight * scale));
    const isJpg = dataUrl.startsWith('data:image/jpeg') || dataUrl.startsWith('data:image/jpg');
    const isPng = dataUrl.startsWith('data:image/png');

    if (isJpg || isPng) {
      const res = await fetch(dataUrl);
      const buf = await res.arrayBuffer();
      return { data: new Uint8Array(buf), type: isJpg ? 'jpg' : 'png', w, h };
    }

    // Convert WebP or other formats to PNG via canvas for Word compatibility
    const canvas = document.createElement('canvas');
    canvas.width = img.naturalWidth;
    canvas.height = img.naturalHeight;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;
    ctx.drawImage(img, 0, 0);
    const pngBlob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/png'));
    if (!pngBlob) return null;
    return { data: new Uint8Array(await pngBlob.arrayBuffer()), type: 'png', w, h };
  } catch {
    return null;
  }
}

export async function exportCapstoneDocx(state: CapstoneState): Promise<void> {
  const { metadata, featureStatuses, techStatuses, screenshots, checklist } = state;

  // Rasterize inline SVG diagrams safely
  const [sdgImg, archImg, boundaryImg, expenseImg] = await Promise.all([
    svgElementToPngBytes('svg-sdg-flow'),
    svgElementToPngBytes('svg-system-arch'),
    svgElementToPngBytes('svg-ai-boundary'),
    svgElementToPngBytes('svg-expense-demo'),
  ]);

  const screenshotRuns = await Promise.all(
    screenshots.map(async (slot) => {
      if (!slot.imageDataUrl) return { slot, bytes: null };
      const bytes = await dataUrlToPngBytes(slot.imageDataUrl);
      return { slot, bytes };
    }),
  );

  const coverChildren = [
    new Paragraph({
      spacing: { before: 240, after: 80 },
      border: { top: { color: COLOR_ACCENT, space: 12, style: BorderStyle.SINGLE, size: 24 } },
      children: [
        new TextRun({
          text: 'LENOVO LEAP CAPSTONE PROJECT',
          bold: true,
          size: 22,
          color: COLOR_ACCENT,
          font: 'Calibri',
        }),
      ],
    }),
    new Paragraph({
      spacing: { after: 600 },
      children: [
        new TextRun({
          text: 'Lenovo LEAP: NextGen Scholar Program  ·  Implemented by BharatCares',
          size: 22,
          color: COLOR_MUTED,
          font: 'Calibri',
        }),
      ],
    }),
    new Paragraph({
      spacing: { before: 400, after: 120 },
      children: [
        new TextRun({
          text: 'AI-Powered Travel Planning and Sustainable Tourism Platform',
          size: 22,
          color: COLOR_MUTED,
          font: 'Calibri',
        }),
      ],
    }),
    new Paragraph({
      spacing: { after: 200 },
      children: [
        new TextRun({
          text: 'Ghumo',
          bold: true,
          size: 76,
          color: COLOR_INK,
          font: 'Georgia',
        }),
      ],
    }),
    new Paragraph({
      spacing: { after: 500, line: 320 },
      children: [
        new TextRun({
          text: 'Simplifying regional trip planning, budget clarity, and responsible destination discovery across Maharashtra and beyond.',
          size: 26,
          color: '374151',
          font: 'Georgia',
        }),
      ],
    }),
    new Paragraph({
      spacing: { after: 600 },
      border: {
        top: { color: COLOR_BORDER, space: 10, style: BorderStyle.SINGLE, size: 6 },
        bottom: { color: COLOR_BORDER, space: 10, style: BorderStyle.SINGLE, size: 6 },
      },
      children: [
        new TextRun({
          text: 'Selected United Nations SDG:  ',
          bold: true,
          size: 20,
          color: COLOR_MUTED,
          font: 'Calibri',
        }),
        new TextRun({
          text: 'SDG 11 — Sustainable Cities and Communities',
          bold: true,
          size: 20,
          color: COLOR_SDG,
          font: 'Calibri',
        }),
      ],
    }),
    tableCaption('SUBMISSION INFORMATION'),
    makeTable(
      ['Field', 'Details'],
      [
        ['Student Name', metadata.studentName],
        ['Roll / Registration ID', metadata.rollNumber],
        ['Student Email', metadata.studentEmail],
        ['College / Institution', metadata.institutionName],
        ['Department & Degree', metadata.departmentDegree],
        ['Academic Year · Cohort', `${metadata.academicYear} · ${metadata.batchCohort}`],
        ['Faculty / Program Mentor', metadata.mentorName],
        ['Submission Date', metadata.submissionDate],
      ],
      [35, 65],
    ),
    new Paragraph({ children: [new PageBreak()] }),
  ];

  const docChildren: (Paragraph | Table)[] = [
    ...coverChildren,

    // DECLARATION, ABSTRACT & TRANSPARENCY
    sectionKicker('Front Matter'),
    sectionTitle('Student Declaration & Executive Summary'),
    bodyParagraph(
      `I hereby declare that this capstone project assignment entitled “Ghumo: AI-Powered Travel Planning and Sustainable Tourism Platform” is submitted for the Lenovo LEAP: NextGen Scholar Program (implemented by BharatCares). All architectural designs, feature classifications, and implementation statuses are documented honestly, with clearly marked placeholders for pending student information, screenshots, and repository URLs.`,
    ),
    new Paragraph({
      spacing: { before: 120, after: 200 },
      children: [
        new TextRun({
          text: `Signature: ________________________    |    ${metadata.studentName}    |    ${metadata.submissionDate}`,
          size: 18,
          color: COLOR_MUTED,
          font: 'Calibri',
        }),
      ],
    }),
    subTitle('Executive Summary'),
    bodyParagraph(
      'Travellers exploring Maharashtra—and India more broadly—routinely navigate fragmented information spread across blogs, maps, chat threads, and hotel portals. Popular destinations face seasonal crowding while lesser-known cultural, heritage, and rural communities remain under-visited. Group travellers simultaneously experience budget uncertainty and friction when settling shared expenses.',
    ),
    bodyParagraph(
      'Ghumo is proposed as an integrated, AI-assisted travel planning and sustainable tourism platform aligned with UN SDG 11 (Sustainable Cities and Communities). It pairs natural-language AI recommendations and draft itinerary synthesis with deterministic software modules for budgeting, minimum-transfer group expense settlements, structured travel information, and practical responsible-tourism guidance.',
    ),
    calloutBox(
      'Academic Transparency Note',
      'This document distinguishes AI-powered features (natural-language intent parsing, itinerary drafting, contextual suggestions) from standard deterministic application logic (financial math, debt simplification, filtering, authentication). Technologies and features default to Proposed status unless explicitly marked otherwise to reflect verified code.',
    ),
    subTitle('Document Structure Overview'),
    makeTable(
      ['Section', 'Title'],
      [
        ['01', 'Selected SDG and Reason for Selection (UN SDG 11)'],
        ['02', 'Problem Statement & Stakeholder Impact Matrix'],
        ['03', 'Proposed Solution, Workflow & System Architecture'],
        ['04', 'Project Features (AI vs. Deterministic Logic)'],
        ['05', 'Technology Stack & Technical Feasibility'],
        ['06', 'Project Screenshots (Proof of Work)'],
        ['07', 'Open Source Repository & Documentation'],
        ['08', 'Future Scope & Phased Roadmap'],
        ['09', 'Conclusion, Limitations, References & Appendix Checklist'],
      ],
      [14, 86],
    ),
    new Paragraph({ children: [new PageBreak()] }),

    // SECTION 1
    sectionKicker('Section 01'),
    sectionTitle('Selected SDG and Reason for Selection'),
    subTitle('1.1 Introduction to United Nations SDG 11'),
    bodyParagraph(
      'SDG 11 — Sustainable Cities and Communities aims to “make cities and human settlements inclusive, safe, resilient and sustainable.” It addresses transport accessibility, inclusive settlement planning, cultural and natural heritage preservation, waste reduction, and strong urban–rural economic links.',
    ),
    subTitle('1.2 Connection with Sustainable Tourism & Why It Matters'),
    bodyParagraph(
      'Domestic tourism connects urban hubs with smaller heritage towns, hill stations, coastal villages, and biodiversity pockets. When demand clusters heavily in a few famous spots across Maharashtra, host communities face congestion, waste strain, and seasonal price spikes, while smaller towns miss equitable livelihood opportunities. Embedding responsible discovery and practical transit guidance at the planning stage directly supports sustainable tourism.',
    ),
    subTitle('1.3 How Ghumo Contributes to SDG 11'),
    bodyParagraph(
      'Ghumo integrates offbeat regional destinations, public-transit notes, heritage etiquette reminders, and local business highlights directly into practical everyday trip-planning workflows.',
    ),
    ...(sdgImg
      ? [
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { before: 120, after: 40 },
            children: [
              new ImageRun({
                data: sdgImg.data,
                type: 'png',
                transformation: { width: sdgImg.w, height: sdgImg.h },
              }),
            ],
          }),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { after: 100 },
            children: [
              new TextRun({
                text: 'Figure 1.1 — Conceptual alignment connecting regional challenges, Ghumo interventions, and UN SDG 11 targets.',
                italics: true,
                size: 16,
                color: COLOR_MUTED,
                font: 'Georgia',
              }),
            ],
          }),
        ]
      : []),
    tableCaption('Table 1.1 — Mapping UN SDG 11 Targets to Ghumo Capabilities'),
    makeTable(
      ['Target', 'Target Focus', 'Ghumo Mechanism', 'Expected Contribution'],
      SDG_ALIGNMENT_ROWS.map((r) => [r.target, r.focus, r.ghumoMechanism, r.expectedOutcome]),
      [14, 24, 33, 29],
    ),
    new Paragraph({ children: [new PageBreak()] }),

    // SECTION 2
    sectionKicker('Section 02'),
    sectionTitle('Problem Statement'),
    subTitle('2.1 What Is the Problem & Where Does It Exist?'),
    bodyParagraph(
      'Travellers planning regional or group trips must manually combine blogs, maps, chat threads, and spreadsheets. Mainstream platforms frequently highlight already-crowded hubs in Maharashtra (such as Lonavala, Mahabaleshwar, Matheran, and Alibaug), while lesser-known Konkan villages, Marathwada heritage towns, and Vidarbha eco-sites remain under-discovered. Similar imbalances exist across India.',
    ),
    subTitle('2.2 Who Is Affected & Why Is It Serious?'),
    bodyParagraph(
      'Students, families, and solo travellers face planning fatigue, budget overruns, and messy group expense settlements. Local homestays, artisans, and guides struggle for digital visibility. Host residents and ecosystems absorb seasonal crowding, traffic, and waste strain.',
    ),
    subTitle('2.3 Realistic Qualitative Scenario'),
    calloutBox(
      'Illustrative Example (No Unsupported Statistics)',
      'A group of five college students in Pune planning a two-day monsoon trip defaults to two heavily crowded hill stations surfaced by generic searches. Their schedule sits in a chat thread, shared bills go untracked, and peak-season costs exceed expectations—while a quieter, train-accessible heritage town with a local homestay is never discovered.',
    ),
    subTitle('2.4 What Happens If It Remains Unsolved?'),
    bodyParagraph(
      'Peak-season bottlenecks at established hotspots will continue degrading visitor experience and local infrastructure, smaller regional communities will remain excluded from sustainable tourism income, and domestic travellers will continue relying on fragmented, budget-uncertain planning.',
    ),
    tableCaption('Table 2.1 — Problem–Impact Summary Matrix'),
    makeTable(
      ['Core Challenge', 'Where Observed', 'Affected Groups', 'Consequence'],
      PROBLEM_MATRIX_ROWS.map((r) => [r.challenge, r.whereObserved, r.affectedGroup, r.consequence]),
      [23, 24, 23, 30],
    ),
    new Paragraph({ children: [new PageBreak()] }),

    // SECTION 3
    sectionKicker('Section 03'),
    sectionTitle('Proposed Solution & System Architecture'),
    subTitle('3.1 What Is Ghumo & How It Works'),
    bodyParagraph(
      'Ghumo is an AI-assisted travel planning and sustainable tourism web platform starting with Maharashtra and architected to scale across India. Its workflow guides users across five stages: (1) Requirement Input, (2) AI-Assisted Discovery & Drafting, (3) Structured Day-Wise Itinerary & Eco Advisories, (4) Deterministic Budget Estimation, and (5) Shared Group Expense Tracking & Simplified Settlement.',
    ),
    ...(archImg
      ? [
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { before: 120, after: 40 },
            children: [
              new ImageRun({
                data: archImg.data,
                type: 'png',
                transformation: { width: archImg.w, height: archImg.h },
              }),
            ],
          }),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { after: 100 },
            children: [
              new TextRun({
                text: 'Figure 3.1 — Proposed three-tier layered system architecture keeping API secrets and business logic server-side.',
                italics: true,
                size: 16,
                color: COLOR_MUTED,
                font: 'Georgia',
              }),
            ],
          }),
        ]
      : []),
    subTitle('3.2 AI Contribution vs. Deterministic Logic'),
    bodyParagraph(
      'AI is applied specifically where language flexibility adds genuine value: interpreting natural-language trip requests, drafting initial day-wise itineraries, matching open-ended interests to lesser-known places, and contextualizing eco-tips. Critical financial calculations, group expense splits, authentication, and database access use strictly deterministic code so results remain auditable and exact.',
    ),
    ...(boundaryImg
      ? [
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { before: 100, after: 40 },
            children: [
              new ImageRun({
                data: boundaryImg.data,
                type: 'png',
                transformation: { width: boundaryImg.w, height: boundaryImg.h },
              }),
            ],
          }),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { after: 100 },
            children: [
              new TextRun({
                text: 'Figure 3.2 — Engineering boundary between probabilistic AI assistance and deterministic application code.',
                italics: true,
                size: 16,
                color: COLOR_MUTED,
                font: 'Georgia',
              }),
            ],
          }),
        ]
      : []),
    tableCaption('Table 3.1 — Target User Profiles & Expected Value'),
    makeTable(
      ['User Group', 'Travel Context', 'Primary Pain Point', 'Ghumo Value'],
      PERSONA_PROFILES.map((p) => [p.persona, p.travelContext, p.primaryPainPoint, p.ghumoValue]),
      [23, 25, 24, 28],
    ),
    new Paragraph({ children: [new PageBreak()] }),

    // SECTION 4
    sectionKicker('Section 04'),
    sectionTitle('Project Features'),
    bodyParagraph(
      'Ghumo organizes core functionality into seven modules. Each feature below identifies whether it relies on AI, hybrid orchestration, or standard deterministic logic, alongside its current implementation status.',
    ),
    tableCaption('Table 4.1 — Feature Classification & Status Matrix'),
    makeTable(
      ['ID', 'Feature', 'Classification', 'Status'],
      CORE_FEATURES.map((f) => [f.number, f.name, f.category, featureStatuses[f.id] ?? f.defaultStatus]),
      [10, 32, 38, 20],
    ),
    ...CORE_FEATURES.flatMap((f) => [
      subTitle(`${f.number} ${f.name} (${f.category} · ${featureStatuses[f.id] ?? f.defaultStatus})`),
      bodyParagraph(f.shortDescription),
      bodyParagraph(f.aiRole, { boldPrefix: 'AI vs. Logic Role: ' }),
      bodyParagraph(f.inputsAndOutputs, { boldPrefix: 'Inputs & Outputs: ' }),
    ]),
    subTitle('4.8 Illustrative Walkthrough: Group Expense Simplification'),
    bodyParagraph(
      'The example below demonstrates deterministic minimum-transfer settlement math (not live app output). Total trip spend of ₹8,400 divided across 4 travellers equals ₹2,100 each.',
    ),
    makeTable(
      ['Expense Item', 'Paid By', 'Amount', 'Split Rule'],
      [
        ...EXPENSE_EXAMPLE_ROWS.map((r) => [r.item, r.paidBy, r.amount, r.split]),
        ['Total Shared Spend', '4 Travellers', '₹8,400', 'Fair share: ₹2,100 each'],
      ],
      [42, 18, 16, 24],
    ),
    ...(expenseImg
      ? [
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { before: 120, after: 40 },
            children: [
              new ImageRun({
                data: expenseImg.data,
                type: 'png',
                transformation: { width: expenseImg.w, height: expenseImg.h },
              }),
            ],
          }),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { after: 100 },
            children: [
              new TextRun({
                text: 'Figure 4.1 — Illustrative 3-transfer deterministic settlement (Sanya → Meera ₹1,300; Rohan → Meera ₹200; Rohan → Aarav ₹300).',
                italics: true,
                size: 16,
                color: COLOR_MUTED,
                font: 'Georgia',
              }),
            ],
          }),
        ]
      : []),
    new Paragraph({ children: [new PageBreak()] }),

    // SECTION 5
    sectionKicker('Section 05'),
    sectionTitle('Technology Stack & Technical Feasibility'),
    calloutBox(
      'Implementation Honesty Statement',
      'No technology in Table 5.1 is claimed to be deployed or implemented unless explicitly updated to “Implemented” to match verified code inside the submitted repository.',
    ),
    tableCaption('Table 5.1 — Proposed Technology Stack'),
    makeTable(
      ['Layer', 'Recommended Technology', 'Purpose', 'Rationale', 'Status'],
      TECH_STACK_ITEMS.map((t) => [
        t.layer,
        t.technology,
        t.purpose,
        t.rationale,
        techStatuses[t.id] ?? t.defaultStatus,
      ]),
      [17, 23, 25, 23, 12],
    ),
    subTitle('5.1 Security & Feasibility Considerations'),
    bodyParagraph(
      'LLM API keys are stored exclusively on the backend server via environment variables (.env, excluded from version control). Calling hosted foundation models via structured JSON prompting avoids costly model training and keeps the project realistic within a student capstone timeline.',
    ),
    new Paragraph({ children: [new PageBreak()] }),

    // SECTION 6
    sectionKicker('Section 06'),
    sectionTitle('Project Screenshots (Proof of Work)'),
    calloutBox(
      'Academic Integrity Notice',
      'Only genuine application screenshots may be inserted as proof of work. Slots without an uploaded screenshot remain clearly marked as placeholders and must be captured prior to final grading.',
    ),
    ...screenshotRuns.flatMap(({ slot, bytes }) => {
      if (bytes) {
        return [
          subTitle(`${slot.figureNumber} — ${slot.title}`),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { before: 60, after: 40 },
            children: [
              new ImageRun({
                data: bytes.data,
                type: bytes.type,
                transformation: { width: bytes.w, height: bytes.h },
              }),
            ],
          }),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { after: 140 },
            children: [
              new TextRun({
                text: `${slot.figureNumber}: ${slot.caption} (Captured: ${slot.capturedDate || 'Verified upload'})`,
                italics: true,
                size: 16,
                color: COLOR_MUTED,
                font: 'Georgia',
              }),
            ],
          }),
        ];
      }
      return [
        new Paragraph({ spacing: { before: 120, after: 40 } }),
        calloutBox(
          `[ Screenshot Placeholder — ${slot.figureNumber}: ${slot.title} ]`,
          `Status: Pending upload (actual screenshot required). Capture guidance: ${slot.guidance} Recommended viewport: ${slot.recommendedViewport}. Caption: ${slot.caption}`,
        ),
      ];
    }),
    new Paragraph({ children: [new PageBreak()] }),

    // SECTION 7
    sectionKicker('Section 07'),
    sectionTitle('Open Source Repository & Documentation'),
    tableCaption('Table 7.1 — Repository Metadata'),
    makeTable(
      ['Field', 'Value'],
      [
        ['GitHub Repository URL', metadata.githubRepoUrl],
        ['Live Demo URL (Optional)', metadata.liveDemoUrl],
        ['Branch · License', `${metadata.repositoryBranch} · ${metadata.licenseType}`],
        [
          'Project Description',
          'Ghumo is an AI-assisted travel planning and sustainable tourism web platform aligned with UN SDG 11, helping travellers plan regional Maharashtra trips, discover lesser-known communities, estimate budgets, and settle shared group expenses transparently.',
        ],
      ],
      [30, 70],
    ),
    subTitle('7.1 Proposed Source Code Structure'),
    codeBlockParagraph(REPOSITORY_STRUCTURE),
    subTitle('7.2 Local Installation Instructions'),
    codeBlockParagraph(
      `# 1. Prerequisites: Node.js v18+, npm, Git\ngit clone ${metadata.githubRepoUrl}\ncd ghumo-capstone\n\n# 2. Install dependencies & configure environment\nnpm install\ncp .env.example .env\n\n# 3. Run locally & build\nnpm run dev\nnpm run build`,
    ),
    tableCaption('Table 7.2 — Planned REST API Endpoints'),
    makeTable(
      ['Method', 'Endpoint Path', 'Module', 'Description', 'Auth'],
      API_ENDPOINTS.map((e) => [e.method, e.path, e.category, e.description, e.authRequired]),
      [10, 27, 15, 35, 13],
    ),
    new Paragraph({ children: [new PageBreak()] }),

    // SECTION 8
    sectionKicker('Section 08'),
    sectionTitle('Future Scope & Phased Roadmap'),
    ...FUTURE_SCOPE_ITEMS.flatMap((item) => [subTitle(item.title), bodyParagraph(item.body)]),
    tableCaption('Table 8.1 — Indicative Three-Phase Development Roadmap'),
    makeTable(
      ['Phase', 'Horizon', 'Strategic Focus', 'Planned Deliverables'],
      ROADMAP_PHASES.map((r) => [r.phase, r.timeline, r.focus, r.deliverables]),
      [24, 18, 22, 36],
    ),
    new Paragraph({ children: [new PageBreak()] }),

    // SECTION 9
    sectionKicker('Section 09'),
    sectionTitle('Conclusion, Limitations & References'),
    subTitle('9.1 Conclusion and Expected Social Impact'),
    bodyParagraph(
      'Ghumo illustrates how AI-assisted planning combined with deterministic software engineering can support UN SDG 11 (Sustainable Cities and Communities). By uniting discovery, itinerary creation, budgeting, and group expense management in one platform, it lowers barriers to responsible travel across Maharashtra—helping distribute visitor attention toward lesser-known destinations, supporting small local hosts, and embedding practical heritage-care habits.',
    ),
    subTitle('9.2 Known Limitations & Ethical AI Considerations'),
    bodyParagraph(
      'Hosted LLM responses can occasionally include outdated schedules or approximate cost estimates; therefore, Ghumo encourages verifying fares and timings via official portals. Privacy of group expense records, input validation, API rate limits, and future offline accessibility for rural routes remain priority engineering considerations.',
    ),
    subTitle('9.3 References'),
    bodyParagraph('1. United Nations — Sustainable Development Goal 11 (sdgs.un.org/goals/goal11)'),
    bodyParagraph('2. UN Tourism (UNWTO) — Sustainable Development Guidelines (unwto.org/sustainable-development)'),
    bodyParagraph('3. Ministry of Tourism, Government of India — Sustainable Tourism Advisories (tourism.gov.in)'),
    bodyParagraph('4. Maharashtra Tourism Development Corporation (MTDC) (maharashtratourism.gov.in)'),
    bodyParagraph('5. OWASP Foundation — API Security Top 10 (owasp.org)'),
    subTitle('Appendix A — Pre-Submission Readiness Checklist'),
    makeTable(
      ['Status', 'Checklist Item'],
      DEFAULT_CHECKLIST.map((c) => [checklist[c.id] ? '☑ Complete' : '☐ Pending', c.label]),
      [18, 82],
    ),
  ];

  const doc = new Document({
    creator: metadata.studentName,
    title: 'Ghumo — Lenovo LEAP AI Capstone Project Assignment',
    description: 'Submission-ready Lenovo LEAP AI Capstone Project Assignment aligned with UN SDG 11.',
    sections: [
      {
        properties: {
          page: {
            size: { width: 11906, height: 16838 }, // A4 twips
            margin: { top: 960, right: 960, bottom: 960, left: 960 },
          },
          titlePage: true,
        },
        headers: {
          default: new Header({
            children: [
              new Paragraph({
                alignment: AlignmentType.RIGHT,
                border: { bottom: { color: COLOR_BORDER, space: 4, style: BorderStyle.SINGLE, size: 4 } },
                children: [
                  new TextRun({
                    text: 'Ghumo — Lenovo LEAP AI Capstone Project Assignment  ·  UN SDG 11',
                    size: 16,
                    color: COLOR_MUTED,
                    font: 'Calibri',
                  }),
                ],
              }),
            ],
          }),
        },
        footers: {
          default: new Footer({
            children: [
              new Paragraph({
                alignment: AlignmentType.CENTER,
                border: { top: { color: COLOR_BORDER, space: 4, style: BorderStyle.SINGLE, size: 4 } },
                children: [
                  new TextRun({
                    text: 'Lenovo LEAP: NextGen Scholar Program (BharatCares)    ·    Page ',
                    size: 16,
                    color: COLOR_MUTED,
                    font: 'Calibri',
                  }),
                  new TextRun({ children: [PageNumber.CURRENT], size: 16, color: COLOR_INK, font: 'Calibri' }),
                  new TextRun({ text: ' of ', size: 16, color: COLOR_MUTED, font: 'Calibri' }),
                  new TextRun({ children: [PageNumber.TOTAL_PAGES], size: 16, color: COLOR_INK, font: 'Calibri' }),
                ],
              }),
            ],
          }),
        },
        children: docChildren,
      },
    ],
  });

  const blob = await Packer.toBlob(doc);
  const safeStudent = metadata.studentName.includes('[')
    ? 'Student'
    : metadata.studentName.trim().replace(/[^a-zA-Z0-9]+/g, '_');
  saveAs(blob, `Ghumo_Lenovo_LEAP_Capstone_${safeStudent}.docx`);
}
