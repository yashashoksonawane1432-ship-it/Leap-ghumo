import type { ReactNode } from 'react';

interface DocumentSheetProps {
  id?: string;
  pageNumber: number;
  totalPages: number;
  sectionLabel: string;
  isCover?: boolean;
  children: ReactNode;
}

export function DocumentSheet({
  id,
  pageNumber,
  totalPages,
  sectionLabel,
  isCover = false,
  children,
}: DocumentSheetProps) {
  if (isCover) {
    return (
      <article id={id} className="doc-sheet px-12 py-12 sm:px-16 sm:py-14">
        {children}
      </article>
    );
  }

  return (
    <article id={id} className="doc-sheet px-10 py-9 sm:px-14 sm:py-10">
      {/* Running Header */}
      <header className="flex items-center justify-between gap-4 pb-3 border-b border-neutral-200 text-[10.5px] tracking-wide text-neutral-500 font-sans">
        <span className="truncate font-medium text-neutral-700">
          Ghumo — Lenovo LEAP AI Capstone Project Assignment
        </span>
        <span className="shrink-0 whitespace-nowrap">{sectionLabel}</span>
      </header>

      {/* Main Sheet Content */}
      <div className="flex-1 py-6 flex flex-col">{children}</div>

      {/* Running Footer */}
      <footer className="flex items-center justify-between gap-4 pt-3 border-t border-neutral-200 text-[10.5px] text-neutral-500 font-sans tabular-nums">
        <span className="truncate">
          Lenovo LEAP: NextGen Scholar Program · Implemented by BharatCares · SDG 11
        </span>
        <span className="shrink-0 whitespace-nowrap font-medium text-neutral-700">
          Page {pageNumber} of {totalPages}
        </span>
      </footer>
    </article>
  );
}
