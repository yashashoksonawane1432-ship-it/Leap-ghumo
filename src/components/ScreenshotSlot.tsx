import { ImagePlus, Trash2, Upload } from 'lucide-react';
import { useRef, useState } from 'react';
import type { ScreenshotSlotData } from '../types/capstone';

interface ScreenshotSlotProps {
  slot: ScreenshotSlotData;
  onUpload: (id: string, dataUrl: string, fileName: string) => void;
  onRemove: (id: string) => void;
  onCaptionChange: (id: string, caption: string) => void;
}

export function ScreenshotSlot({ slot, onUpload, onRemove, onCaptionChange }: ScreenshotSlotProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragActive, setDragActive] = useState(false);

  const handleFile = (file: File | undefined) => {
    if (!file || !file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onUpload(slot.id, reader.result, file.name);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <figure className="avoid-break border border-neutral-200 bg-white rounded-sm overflow-hidden flex flex-col">
      {/* Header row */}
      <div className="flex items-center justify-between gap-3 px-4 py-2.5 bg-neutral-50 border-b border-neutral-200">
        <div className="min-w-0">
          <p className="text-[11px] font-semibold text-neutral-900 truncate">
            {slot.figureNumber} — {slot.title}
          </p>
          <p className="text-[10px] text-neutral-500">
            Recommended: {slot.recommendedViewport}
            <span className="mx-1.5" aria-hidden="true">·</span>
            {slot.imageDataUrl ? `Uploaded (${slot.capturedDate || 'Verified image'})` : 'Placeholder — Actual screenshot required'}
          </p>
        </div>

        <div className="no-print flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-medium text-[#1E3A8A] bg-white border border-neutral-300 rounded hover:bg-[#EFF6FF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Upload className="w-3 h-3" />
            {slot.imageDataUrl ? 'Replace' : 'Upload'}
          </button>
          {slot.imageDataUrl && (
            <button
              type="button"
              onClick={() => onRemove(slot.id)}
              title="Remove screenshot"
              aria-label={`Remove screenshot for ${slot.title}`}
              className="inline-flex items-center justify-center p-1.5 text-neutral-500 hover:text-red-700 bg-white border border-neutral-300 rounded hover:bg-red-50 transition-colors cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        <input
          ref={inputRef}
          type="file"
          accept="image/png,image/jpeg,image/webp"
          className="hidden"
          onChange={(e) => {
            handleFile(e.target.files?.[0]);
            e.target.value = '';
          }}
        />
      </div>

      {/* Image / Placeholder Frame */}
      {slot.imageDataUrl ? (
        <div className="bg-neutral-100 p-3 flex items-center justify-center min-h-[210px] max-h-[340px]">
          <img
            src={slot.imageDataUrl}
            alt={`${slot.figureNumber}: ${slot.title}`}
            className="max-h-[316px] w-auto max-w-full object-contain border border-neutral-200 bg-white"
          />
        </div>
      ) : (
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDragActive(true);
          }}
          onDragLeave={() => setDragActive(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragActive(false);
            handleFile(e.dataTransfer.files?.[0]);
          }}
          onClick={() => inputRef.current?.click()}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              inputRef.current?.click();
            }
          }}
          className={`min-h-[195px] px-6 py-8 flex flex-col items-center justify-center text-center border-b border-dashed transition-colors cursor-pointer ${
            dragActive
              ? 'bg-[#EFF6FF] border-[#1E3A8A]'
              : 'bg-[#FAFAFA] border-neutral-300 hover:bg-neutral-50'
          }`}
        >
          <div className="w-10 h-10 rounded-full border border-neutral-300 bg-white flex items-center justify-center text-neutral-500 mb-3 no-print">
            <ImagePlus className="w-4 h-4" />
          </div>
          <p className="text-[11.5px] font-semibold tracking-wide text-neutral-800">
            [ Screenshot Placeholder — {slot.figureNumber} ]
          </p>
          <p className="text-[11px] text-neutral-600 max-w-md mt-1.5 leading-relaxed">
            Insert an authentic screenshot of <span className="font-medium text-neutral-800">{slot.title}</span> prior to submission.{' '}
            {slot.guidance}
          </p>
          <p className="text-[10px] text-neutral-500 mt-3 no-print">
            Click here or drag &amp; drop a PNG / JPG / WebP screenshot (never use fabricated mockups).
          </p>
          <p className="text-[9.5px] text-neutral-400 mt-2 hidden print:block">
            Academic Integrity Notice: No screenshot was attached when this PDF was exported. Replace with verified proof of work before final grading.
          </p>
        </div>
      )}

      {/* Editable Caption */}
      <figcaption className="px-4 py-2.5 bg-white border-t border-neutral-100">
        <div className="flex items-start gap-2 text-[11px] text-neutral-600 font-serif italic">
          <span className="not-italic font-sans font-semibold text-neutral-800 shrink-0">
            {slot.figureNumber}:
          </span>
          <span className="hidden print:inline">{slot.caption}</span>
          <input
            type="text"
            value={slot.caption}
            onChange={(e) => onCaptionChange(slot.id, e.target.value)}
            aria-label={`Caption for ${slot.figureNumber}`}
            className="no-print w-full bg-transparent text-[11px] font-serif italic text-neutral-700 border-b border-transparent focus:border-[#1E3A8A] focus:outline-none py-0"
          />
        </div>
      </figcaption>
    </figure>
  );
}
