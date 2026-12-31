import { Check, RotateCcw, X } from 'lucide-react';
import { useState } from 'react';
import { CORE_FEATURES, DEFAULT_CHECKLIST, TECH_STACK_ITEMS } from '../data/capstoneData';
import type { CapstoneState, ImplementationStatus, StudentMetadata } from '../types/capstone';

interface EditDetailsDrawerProps {
  open: boolean;
  onClose: () => void;
  state: CapstoneState;
  onMetadataChange: (patch: Partial<StudentMetadata>) => void;
  onFeatureStatusChange: (id: string, status: ImplementationStatus) => void;
  onTechStatusChange: (id: string, status: ImplementationStatus) => void;
  onToggleChecklist: (id: string) => void;
  onResetAll: () => void;
}

type DrawerTab = 'details' | 'status' | 'checklist';

const STATUS_OPTIONS: ImplementationStatus[] = ['Proposed', 'In Progress', 'Implemented'];

const FIELDS: { key: keyof StudentMetadata; label: string; placeholder: string }[] = [
  { key: 'studentName', label: 'Student Full Name', placeholder: 'e.g., Yash Sonawane' },
  { key: 'rollNumber', label: 'Roll Number / Registration ID', placeholder: 'e.g., LEAP-2026-0412' },
  { key: 'studentEmail', label: 'Student Email', placeholder: 'name@college.edu' },
  { key: 'institutionName', label: 'College / University Name', placeholder: 'Full institutional name' },
  { key: 'departmentDegree', label: 'Department & Degree Program', placeholder: 'e.g., B.Tech Computer Engineering' },
  { key: 'academicYear', label: 'Academic Year', placeholder: 'e.g., 2025–2026' },
  { key: 'batchCohort', label: 'Lenovo LEAP Batch / Cohort ID', placeholder: 'e.g., Cohort 4' },
  { key: 'mentorName', label: 'Faculty / Program Mentor Name', placeholder: 'Mentor full name' },
  { key: 'submissionDate', label: 'Submission Date', placeholder: 'e.g., 15 May 2026' },
  { key: 'githubRepoUrl', label: 'GitHub Repository URL', placeholder: 'https://github.com/username/ghumo' },
  { key: 'liveDemoUrl', label: 'Live Demo URL (Optional)', placeholder: 'https://ghumo-demo.vercel.app' },
  { key: 'repositoryBranch', label: 'Default Git Branch', placeholder: 'main' },
  { key: 'licenseType', label: 'License Type', placeholder: 'MIT License' },
];

export function EditDetailsDrawer({
  open,
  onClose,
  state,
  onMetadataChange,
  onFeatureStatusChange,
  onTechStatusChange,
  onToggleChecklist,
  onResetAll,
}: EditDetailsDrawerProps) {
  const [tab, setTab] = useState<DrawerTab>('details');

  if (!open) return null;

  const completedChecks = DEFAULT_CHECKLIST.filter((item) => state.checklist[item.id]).length;

  return (
    <div className="no-print fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Edit Assignment Details">
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close editor"
        onClick={onClose}
        className="absolute inset-0 bg-neutral-900/35 backdrop-blur-[1px] cursor-pointer"
      />

      {/* Slide-over panel */}
      <div className="relative z-10 w-full max-w-md bg-white h-full shadow-2xl border-l border-neutral-200 flex flex-col">
        <div className="flex items-center justify-between px-5 py-4 border-b border-neutral-200">
          <div>
            <h2 className="text-sm font-semibold text-neutral-900">Customize Submission</h2>
            <p className="text-xs text-neutral-500 mt-0.5">
              Changes save automatically in your browser and update PDF &amp; DOCX exports.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close panel"
            className="p-2 text-neutral-500 hover:text-neutral-900 hover:bg-neutral-100 rounded-md transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Segmented Tabs */}
        <div className="px-5 pt-3 pb-2 border-b border-neutral-200 bg-neutral-50">
          <div className="flex items-center gap-1 p-1 bg-neutral-200/70 rounded-lg">
            {(
              [
                { id: 'details', label: 'Details & Repo' },
                { id: 'status', label: 'Status Flags' },
                { id: 'checklist', label: `Checklist (${completedChecks}/${DEFAULT_CHECKLIST.length})` },
              ] as { id: DrawerTab; label: string }[]
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`flex-1 px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  tab === t.id
                    ? 'bg-white text-neutral-900 shadow-xs'
                    : 'text-neutral-600 hover:text-neutral-900'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
          {tab === 'details' && (
            <div className="space-y-3.5">
              {FIELDS.map((field) => (
                <div key={field.key}>
                  <label
                    htmlFor={`field-${field.key}`}
                    className="block text-xs font-medium text-neutral-700 mb-1"
                  >
                    {field.label}
                  </label>
                  <input
                    id={`field-${field.key}`}
                    type="text"
                    value={state.metadata[field.key]}
                    placeholder={field.placeholder}
                    onChange={(e) => onMetadataChange({ [field.key]: e.target.value })}
                    className="w-full px-3 py-2 text-xs text-neutral-900 bg-white border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/20 focus:border-[#1E3A8A]"
                  />
                </div>
              ))}
            </div>
          )}

          {tab === 'status' && (
            <div className="space-y-5">
              <p className="text-xs text-neutral-600 leading-relaxed bg-neutral-50 border border-neutral-200 rounded-md p-3">
                Honesty check: Only mark a feature or technology as <strong className="text-neutral-900">Implemented</strong> if working code actually exists in your submitted repository.
              </p>

              <div>
                <h3 className="text-xs font-semibold text-neutral-900 mb-2.5">Project Features</h3>
                <div className="space-y-2.5">
                  {CORE_FEATURES.map((feat) => (
                    <div key={feat.id} className="flex items-center justify-between gap-3 py-1.5 border-b border-neutral-100">
                      <span className="text-xs text-neutral-800 truncate">{feat.number} {feat.name}</span>
                      <select
                        value={state.featureStatuses[feat.id] ?? feat.defaultStatus}
                        onChange={(e) =>
                          onFeatureStatusChange(feat.id, e.target.value as ImplementationStatus)
                        }
                        aria-label={`Status for ${feat.name}`}
                        className="text-xs px-2 py-1 border border-neutral-300 rounded bg-white text-neutral-800 focus:outline-none focus:border-[#1E3A8A]"
                      >
                        {STATUS_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>{opt}</option>
                        ))}
                      </select>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xs font-semibold text-neutral-900 mb-2.5">Technology Stack</h3>
                <div className="space-y-2.5">
                  {TECH_STACK_ITEMS.map((item) => (
                    <div key={item.id} className="flex items-center justify-between gap-3 py-1.5 border-b border-neutral-100">
                      <span className="text-xs text-neutral-800 truncate">{item.technology}</span>
                      <select
                        value={state.techStatuses[item.id] ?? item.defaultStatus}
                        onChange={(e) =>
                          onTechStatusChange(item.id, e.target.value as ImplementationStatus)
                        }
                        aria-label={`Status for ${item.technology}`}
                        className="text-xs px-2 py-1 border border-neutral-300 rounded bg-white text-neutral-800 focus:outline-none focus:border-[#1E3A8A]"
                      >
                        {STATUS_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>{opt}</option>
                        ))}
                      </select>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {tab === 'checklist' && (
            <div className="space-y-3">
              <p className="text-xs text-neutral-600 leading-relaxed">
                Confirm each item before downloading or printing your final Lenovo LEAP submission file.
              </p>
              {DEFAULT_CHECKLIST.map((item) => {
                const checked = Boolean(state.checklist[item.id]);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onToggleChecklist(item.id)}
                    className={`w-full text-left flex items-start gap-3 p-3 border rounded-md transition-colors cursor-pointer ${
                      checked
                        ? 'border-[#14532D]/30 bg-[#F0FDF4]'
                        : 'border-neutral-200 bg-white hover:bg-neutral-50'
                    }`}
                  >
                    <span
                      className={`mt-0.5 w-4 h-4 rounded-sm flex items-center justify-center shrink-0 border ${
                        checked
                          ? 'bg-[#14532D] border-[#14532D] text-white'
                          : 'bg-white border-neutral-300'
                      }`}
                    >
                      {checked && <Check className="w-3 h-3" />}
                    </span>
                    <span className={`text-xs leading-relaxed ${checked ? 'text-[#14532D]' : 'text-neutral-700'}`}>
                      {item.label}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-5 py-3.5 border-t border-neutral-200 bg-neutral-50 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onResetAll}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-neutral-600 hover:text-neutral-900 px-2 py-1.5 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset Placeholders
          </button>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-white bg-[#1E3A8A] rounded-md hover:bg-[#1E40AF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Done Editing
          </button>
        </div>
      </div>
    </div>
  );
}
