import { CheckCircle2, Download, FileEdit, Printer, SlidersHorizontal } from 'lucide-react';
import { useEffect, useState } from 'react';
import { CapstoneReport } from './components/CapstoneReport';
import { EditDetailsDrawer } from './components/EditDetailsDrawer';
import {
  CORE_FEATURES,
  DEFAULT_CHECKLIST,
  DEFAULT_METADATA,
  DEFAULT_SCREENSHOTS,
  TECH_STACK_ITEMS,
  TOC_ENTRIES,
} from './data/capstoneData';
import type { CapstoneState, ImplementationStatus, StudentMetadata } from './types/capstone';
import { exportCapstoneDocx } from './utils/docxExport';

const STORAGE_KEY = 'ghumo_leap_capstone_state_v1';

function buildInitialState(): CapstoneState {
  const featureStatuses: Record<string, ImplementationStatus> = {};
  CORE_FEATURES.forEach((f) => {
    featureStatuses[f.id] = f.defaultStatus;
  });

  const techStatuses: Record<string, ImplementationStatus> = {};
  TECH_STACK_ITEMS.forEach((t) => {
    techStatuses[t.id] = t.defaultStatus;
  });

  return {
    metadata: { ...DEFAULT_METADATA },
    featureStatuses,
    techStatuses,
    screenshots: DEFAULT_SCREENSHOTS.map((s) => ({ ...s })),
    checklist: {},
  };
}

function loadState(): CapstoneState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return buildInitialState();
    const parsed = JSON.parse(raw) as Partial<CapstoneState>;
    const base = buildInitialState();
    return {
      metadata: { ...base.metadata, ...(parsed.metadata || {}) },
      featureStatuses: { ...base.featureStatuses, ...(parsed.featureStatuses || {}) },
      techStatuses: { ...base.techStatuses, ...(parsed.techStatuses || {}) },
      screenshots: Array.isArray(parsed.screenshots)
        ? base.screenshots.map((def) => {
            const match = parsed.screenshots?.find((p) => p.id === def.id);
            return match ? { ...def, ...match } : def;
          })
        : base.screenshots,
      checklist: parsed.checklist || {},
    };
  } catch {
    return buildInitialState();
  }
}

export default function App() {
  const [state, setState] = useState<CapstoneState>(loadState);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState<string>('sec-cover');

  // Persist to localStorage safely
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      setNotice('Browser storage is full; large screenshots remain active for this session.');
    }
  }, [state]);

  // Clear transient notice
  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(null), 3600);
    return () => window.clearTimeout(timer);
  }, [notice]);

  // Track visible section for subtle left rail highlight
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-12% 0px -65% 0px', threshold: [0, 0.2] },
    );

    TOC_ENTRIES.forEach((entry) => {
      const el = document.getElementById(entry.target);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleMetadataChange = (patch: Partial<StudentMetadata>) => {
    setState((prev) => ({
      ...prev,
      metadata: { ...prev.metadata, ...patch },
    }));
  };

  const handleFeatureStatusChange = (id: string, status: ImplementationStatus) => {
    setState((prev) => ({
      ...prev,
      featureStatuses: { ...prev.featureStatuses, [id]: status },
    }));
  };

  const handleTechStatusChange = (id: string, status: ImplementationStatus) => {
    setState((prev) => ({
      ...prev,
      techStatuses: { ...prev.techStatuses, [id]: status },
    }));
  };

  const handleUploadScreenshot = (id: string, dataUrl: string, fileName: string) => {
    const today = new Date().toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
    setState((prev) => ({
      ...prev,
      screenshots: prev.screenshots.map((slot) =>
        slot.id === id
          ? { ...slot, imageDataUrl: dataUrl, fileName, capturedDate: today }
          : slot,
      ),
    }));
    setNotice(`Attached screenshot to ${id.replace('ss-', '').toUpperCase()} slot.`);
  };

  const handleRemoveScreenshot = (id: string) => {
    setState((prev) => ({
      ...prev,
      screenshots: prev.screenshots.map((slot) =>
        slot.id === id
          ? { ...slot, imageDataUrl: null, fileName: null, capturedDate: '' }
          : slot,
      ),
    }));
  };

  const handleCaptionChange = (id: string, caption: string) => {
    setState((prev) => ({
      ...prev,
      screenshots: prev.screenshots.map((slot) =>
        slot.id === id ? { ...slot, caption } : slot,
      ),
    }));
  };

  const handleToggleChecklist = (id: string) => {
    setState((prev) => ({
      ...prev,
      checklist: { ...prev.checklist, [id]: !prev.checklist[id] },
    }));
  };

  const handleResetAll = () => {
    const fresh = buildInitialState();
    setState(fresh);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore storage removal errors
    }
    setNotice('Restored default placeholders and screenshot frames.');
  };

  const handleExportDocx = async () => {
    if (exporting) return;
    setExporting(true);
    try {
      await exportCapstoneDocx(state);
      setNotice('DOCX file downloaded successfully.');
    } catch {
      setNotice('Could not generate DOCX. Please try again or use Save PDF.');
    } finally {
      setExporting(false);
    }
  };

  const handlePrintPdf = () => {
    window.print();
  };

  const uploadedCount = state.screenshots.filter((s) => s.imageDataUrl).length;
  const completedChecks = DEFAULT_CHECKLIST.filter((c) => state.checklist[c.id]).length;

  return (
    <div className="min-h-screen flex flex-col bg-[#F3F4F6] text-[#111827]">
      {/* Strict 3-Zone Top Bar */}
      <header className="no-print sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-neutral-200">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 h-14 flex items-center justify-between gap-8">
          {/* Zone 1: Single text wordmark */}
          <a
            href="#sec-cover"
            className="font-serif text-[18px] font-bold tracking-tight text-neutral-900 whitespace-nowrap shrink-0"
          >
            Ghumo Capstone
          </a>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav
            aria-label="Document sections"
            className="hidden md:flex items-center gap-6 text-[13px] font-medium text-neutral-600"
          >
            <a href="#sec-1" className="hover:text-neutral-900 transition-colors whitespace-nowrap shrink-0">
              Overview
            </a>
            <a href="#sec-3" className="hover:text-neutral-900 transition-colors whitespace-nowrap shrink-0">
              Solution
            </a>
            <a href="#sec-5" className="hover:text-neutral-900 transition-colors whitespace-nowrap shrink-0">
              Architecture
            </a>
            <a href="#sec-6" className="hover:text-neutral-900 transition-colors whitespace-nowrap shrink-0">
              Evidence
            </a>
            <a href="#sec-7" className="hover:text-neutral-900 transition-colors whitespace-nowrap shrink-0">
              Repository
            </a>
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={handleExportDocx}
              disabled={exporting}
              className="inline-flex items-center gap-2 px-4 py-2 text-[12px] font-semibold text-white bg-[#1E3A8A] rounded-md hover:bg-[#1E40AF] disabled:opacity-60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              {exporting ? 'Generating...' : 'Export DOCX'}
            </button>
          </div>
        </div>
      </header>

      {/* Secondary Workspace Utility Bar (scrolls naturally to respect mobile sticky cap) */}
      <div className="no-print border-b border-neutral-200 bg-white">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 py-3 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] text-neutral-600 tabular-nums">
            <span className="font-medium text-neutral-900">15-Page A4 Assignment</span>
            <span aria-hidden="true">·</span>
            <span>UN SDG 11</span>
            <span aria-hidden="true">·</span>
            <span>Screenshots: {uploadedCount}/6 uploaded</span>
            <span aria-hidden="true">·</span>
            <span>Checklist: {completedChecks}/{DEFAULT_CHECKLIST.length} complete</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[12px] font-medium text-neutral-800 bg-white border border-neutral-300 rounded-md hover:bg-neutral-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <FileEdit className="w-3.5 h-3.5 text-neutral-600" />
              Edit Details
            </button>
            <button
              type="button"
              onClick={handlePrintPdf}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[12px] font-medium text-neutral-800 bg-white border border-neutral-300 rounded-md hover:bg-neutral-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5 text-neutral-600" />
              Save PDF
            </button>
          </div>
        </div>
      </div>

      {/* Inline Toast Feedback */}
      {notice && (
        <div className="no-print fixed bottom-5 right-5 z-40 flex items-center gap-2 px-4 py-2.5 bg-neutral-900 text-white text-[12px] rounded-md shadow-lg">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{notice}</span>
        </div>
      )}

      {/* Main Document Studio Layout */}
      <main className="flex-1 max-w-[1380px] w-full mx-auto px-4 sm:px-8 pt-7 print-container">
        <div className="flex items-start gap-8 print-container">
          {/* Sticky Editorial Section Outline (Desktop) */}
          <aside className="no-print hidden xl:block w-60 shrink-0 sticky top-20 pt-1">
            <p className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-neutral-500 mb-3">
              Contents Outline
            </p>
            <nav aria-label="Contents outline" className="space-y-0.5">
              {TOC_ENTRIES.map((entry) => {
                const isActive = activeSection === entry.target;
                return (
                  <a
                    key={entry.target}
                    href={`#${entry.target}`}
                    className={`flex items-baseline justify-between gap-2 px-2.5 py-1.5 text-[12px] rounded transition-colors ${
                      isActive
                        ? 'bg-white text-[#1E3A8A] font-semibold shadow-2xs border border-neutral-200'
                        : 'text-neutral-600 hover:text-neutral-900 hover:bg-neutral-200/50 border border-transparent'
                    }`}
                  >
                    <span className="truncate">
                      {entry.num !== '—' ? `${entry.num}. ` : ''}
                      {entry.title}
                    </span>
                    <span className="font-mono text-[10px] text-neutral-400 shrink-0 tabular-nums">
                      {entry.page}
                    </span>
                  </a>
                );
              })}
            </nav>

            <div className="mt-6 pt-5 border-t border-neutral-200">
              <p className="text-[11px] font-medium text-neutral-700 mb-1.5">Ready to submit?</p>
              <p className="text-[11px] text-neutral-500 leading-relaxed mb-3">
                Fill in your student details, upload real screenshots in Section 06, then export as Word (.docx) or A4 PDF via browser print.
              </p>
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 text-[11.5px] font-medium text-neutral-800 bg-white border border-neutral-300 rounded-md hover:bg-neutral-50 transition-colors cursor-pointer"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                Open Submission Editor
              </button>
            </div>
          </aside>

          {/* A4 Document Sheets */}
          <div className="flex-1 min-w-0 print-container">
            <CapstoneReport
              state={state}
              onUploadScreenshot={handleUploadScreenshot}
              onRemoveScreenshot={handleRemoveScreenshot}
              onCaptionChange={handleCaptionChange}
              onToggleChecklist={handleToggleChecklist}
            />
          </div>
        </div>
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="no-print border-t border-neutral-200 bg-white py-5 px-5 sm:px-8 mt-6">
        <div className="max-w-[1380px] mx-auto flex flex-wrap items-center justify-between gap-3 text-[11.5px] text-neutral-500">
          <span>Ghumo — Lenovo LEAP AI Capstone Project Assignment Draft · UN SDG 11</span>
          <span>Use Save PDF (Destination: Save as PDF, Margins: None) or Export DOCX for submission.</span>
        </div>
      </footer>

      {/* Customization Drawer */}
      <EditDetailsDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        state={state}
        onMetadataChange={handleMetadataChange}
        onFeatureStatusChange={handleFeatureStatusChange}
        onTechStatusChange={handleTechStatusChange}
        onToggleChecklist={handleToggleChecklist}
        onResetAll={handleResetAll}
      />
    </div>
  );
}
