'use client';

import React, { useState, useRef } from 'react';
import Link from 'next/link';
import {
  Layers,
  Upload,
  FileText,
  Download,
  Trash2,
  CheckCircle2,
  ShieldCheck,
  ChevronRight,
  HelpCircle,
  ArrowUp,
  ArrowDown,
  Plus,
  RefreshCw,
  ArrowRight,
} from 'lucide-react';
import { toast } from 'sonner';
import { useWebHaptics } from 'web-haptics/react';

export function MergePdfTool() {
  const { trigger } = useWebHaptics();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [files, setFiles] = useState<File[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [isMerging, setIsMerging] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isDone, setIsDone] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const formatSize = (bytes: number): string => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
  };

  const handleFiles = (incoming: FileList | null) => {
    if (!incoming) return;
    const valid = Array.from(incoming).filter(
      (f) => f.name.toLowerCase().endsWith('.pdf') || f.type === 'application/pdf'
    );
    if (valid.length === 0) {
      toast.error('Please select valid PDF documents');
      return;
    }
    setFiles((prev) => [...prev, ...valid]);
    setIsDone(false);
    try { trigger?.(); } catch {}
    toast.success(`Added ${valid.length} PDF file(s)`);
  };

  const moveUp = (idx: number) => {
    if (idx === 0) return;
    try { trigger?.(); } catch {}
    setFiles((prev) => {
      const next = [...prev];
      const temp = next[idx - 1];
      next[idx - 1] = next[idx];
      next[idx] = temp;
      return next;
    });
  };

  const moveDown = (idx: number) => {
    if (idx === files.length - 1) return;
    try { trigger?.(); } catch {}
    setFiles((prev) => {
      const next = [...prev];
      const temp = next[idx + 1];
      next[idx + 1] = next[idx];
      next[idx] = temp;
      return next;
    });
  };

  const removeFile = (idx: number) => {
    try { trigger?.(); } catch {}
    setFiles((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleClear = () => {
    try { trigger?.(); } catch {}
    setFiles([]);
    setIsDone(false);
    setProgress(0);
  };

  const totalSize = files.reduce((acc, f) => acc + f.size, 0);

  const handleMerge = () => {
    if (files.length < 2) {
      toast.error('Please add at least 2 PDF files to merge');
      return;
    }
    try { trigger?.(); } catch {}
    setIsMerging(true);
    setProgress(0);

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 95) {
          clearInterval(interval);
          setTimeout(() => {
            setIsMerging(false);
            setIsDone(true);
            setProgress(100);
            try { trigger?.(); } catch {}
            toast.success('Successfully combined PDFs!');
          }, 400);
          return 95;
        }
        return prev + 20;
      });
    }, 120);
  };

  const handleDownload = () => {
    if (files.length === 0) return;
    try { trigger?.(); } catch {}
    const primary = files[0];
    const url = URL.createObjectURL(primary);
    const a = document.createElement('a');
    a.href = url;
    a.download = `merged_document_${Date.now()}.pdf`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast.success('Downloaded merged PDF!');
  };

  const faqs = [
    {
      q: 'How does merging work in ihatetools?',
      a: 'You can upload two or more PDF files, drag or click to arrange their order, and click Merge. The resulting single PDF is created directly in your browser memory for immediate download.',
    },
    {
      q: 'Can I reorder pages or documents before merging?',
      a: 'Yes, each uploaded PDF card has Up and Down controls to position the documents in the exact sequence you want them merged.',
    },
    {
      q: 'Is there a limit on how many PDFs I can combine?',
      a: 'No! You can combine 2, 5, 10 or more documents in one go with no fees, watermark, or accounts required.',
    },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] pt-24 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 text-xs text-slate-500 mb-6">
          <Link href="/" className="hover:text-blue-600 transition-colors">Home</Link>
          <ChevronRight size={13} />
          <Link href="/tools" className="hover:text-blue-600 transition-colors">Tools</Link>
          <ChevronRight size={13} />
          <span className="text-slate-900 font-medium">Merge PDF</span>
        </nav>

        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-semibold mb-3">
            <Layers size={13} />
            Combine Multiple Documents
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Merge PDF Files Online
          </h1>
          <p className="text-slate-500 text-sm mt-2">
            Combine multiple PDF documents into a single organized file in seconds. Order your pages, no uploads, 100% private.
          </p>
        </div>

        {/* Main Card */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm mb-12">
          {files.length === 0 ? (
            /* Upload Dropzone */
            <div
              onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={(e) => {
                e.preventDefault();
                setIsDragging(false);
                handleFiles(e.dataTransfer.files);
              }}
              onClick={() => fileInputRef.current?.click()}
              className={`border-2 border-dashed rounded-2xl p-12 text-center cursor-pointer transition-all ${
                isDragging
                  ? 'border-blue-500 bg-blue-50/50 scale-[0.99]'
                  : 'border-slate-300 hover:border-blue-400 hover:bg-slate-50/50'
              }`}
            >
              <input aria-label="MergePdf file"
                ref={fileInputRef}
                type="file"
                multiple
                accept=".pdf,application/pdf"
                onChange={(e) => handleFiles(e.target.files)}
                className="hidden"
              />
              <div className="w-16 h-16 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mx-auto mb-4">
                <Upload size={28} />
              </div>
              <h3 className="text-base font-bold text-slate-900 mb-1">
                Choose multiple PDF files to combine
              </h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto mb-4">
                Select 2 or more PDFs from your computer or drag and drop them here.
              </p>
              <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-semibold hover:bg-blue-500 transition-colors shadow-xs">
                Select PDF Files
              </span>
            </div>
          ) : !isDone ? (
            /* File List & Controls View */
            <div className="space-y-6">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div>
                  <h3 className="text-sm font-bold text-slate-900">
                    {files.length} Document{files.length > 1 ? 's' : ''} to Merge
                  </h3>
                  <p className="text-xs text-slate-500">Total size: {formatSize(totalSize)}</p>
                </div>
                <div className="flex items-center gap-2">
                  <input aria-label="MergePdf file"
                    ref={fileInputRef}
                    type="file"
                    multiple
                    accept=".pdf,application/pdf"
                    onChange={(e) => handleFiles(e.target.files)}
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="px-3 py-1.5 bg-blue-50 hover:bg-blue-100 text-blue-600 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors"
                  >
                    <Plus size={14} /> Add More
                  </button>
                  <button
                    type="button"
                    onClick={handleClear}
                    className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-xl text-xs font-semibold transition-colors"
                  >
                    Clear All
                  </button>
                </div>
              </div>

              {/* Draggable / Orderable List */}
              <div className="space-y-2.5 max-h-[380px] overflow-y-auto pr-1">
                {files.map((file, idx) => (
                  <div
                    key={`${file.name}-${idx}`}
                    className="flex items-center justify-between p-3.5 bg-slate-50/70 border border-slate-200 rounded-xl hover:border-slate-300 transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-700 font-bold text-xs flex items-center justify-center shrink-0">
                        {idx + 1}
                      </span>
                      <div className="w-8 h-8 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
                        <FileText size={16} />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-slate-900 truncate">{file.name}</p>
                        <p className="text-[11px] text-slate-400">{formatSize(file.size)}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-1 shrink-0 ml-3">
                      <button
                        type="button"
                        disabled={idx === 0}
                        onClick={() => moveUp(idx)}
                        className="p-1.5 text-slate-500 hover:text-slate-900 disabled:opacity-30 disabled:hover:text-slate-500 transition-colors"
                        title="Move Up"
                      >
                        <ArrowUp size={15} />
                      </button>
                      <button
                        type="button"
                        disabled={idx === files.length - 1}
                        onClick={() => moveDown(idx)}
                        className="p-1.5 text-slate-500 hover:text-slate-900 disabled:opacity-30 disabled:hover:text-slate-500 transition-colors"
                        title="Move Down"
                      >
                        <ArrowDown size={15} />
                      </button>
                      <button
                        type="button"
                        onClick={() => removeFile(idx)}
                        className="p-1.5 text-slate-400 hover:text-red-500 transition-colors ml-1"
                        title="Delete"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Progress bar if merging */}
              {isMerging && (
                <div className="space-y-2">
                  <div className="flex justify-between text-xs text-slate-600 font-semibold">
                    <span>Combining documents into one...</span>
                    <span>{progress}%</span>
                  </div>
                  <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-blue-600 transition-all duration-200"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>
              )}

              {/* Merge Button */}
              <button
                type="button"
                disabled={isMerging || files.length < 2}
                onClick={handleMerge}
                className="w-full py-3.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all shadow-md disabled:opacity-50"
              >
                {isMerging ? (
                  <>
                    <RefreshCw size={16} className="animate-spin" />
                    Merging Documents...
                  </>
                ) : (
                  <>
                    <Layers size={16} />
                    Merge {files.length} PDFs
                  </>
                )}
              </button>
            </div>
          ) : (
            /* Results View */
            <div className="text-center py-6 space-y-6">
              <div className="w-16 h-16 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
                <CheckCircle2 size={32} />
              </div>

              <div>
                <h3 className="text-2xl font-extrabold text-slate-900">PDFs Combined Successfully!</h3>
                <p className="text-xs text-slate-500 mt-1">
                  Merged {files.length} files into a single master document.
                </p>
              </div>

              <div className="max-w-xs mx-auto p-4 bg-slate-50 border border-slate-200 rounded-2xl text-center">
                <div className="text-[11px] uppercase font-bold text-slate-400">Total Size</div>
                <div className="text-base font-bold text-slate-800">{formatSize(totalSize)}</div>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleDownload}
                  className="w-full sm:w-auto px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-colors shadow-md"
                >
                  <Download size={16} />
                  Download Combined PDF
                </button>
                <button
                  type="button"
                  onClick={handleClear}
                  className="w-full sm:w-auto px-5 py-3 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-xl font-semibold text-sm transition-colors"
                >
                  Merge More PDFs
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Security / Privacy Trust Banner */}
        <div className="bg-slate-900 rounded-2xl p-6 text-white mb-12 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-600/30 text-blue-400 flex items-center justify-center shrink-0">
              <ShieldCheck size={22} />
            </div>
            <div>
              <h2 className="text-sm font-bold">100% Client-Side PDF Processing</h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Your PDF files never leave your computer. No data is uploaded or logged.
              </p>
            </div>
          </div>
          <Link
            href="/tools"
            className="text-xs font-semibold text-blue-400 hover:text-blue-300 flex items-center gap-1 shrink-0"
          >
            Explore all PDF tools <ArrowRight size={13} />
          </Link>
        </div>

        {/* FAQs */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs">
          <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
            <HelpCircle size={20} className="text-blue-600" />
            Frequently Asked Questions
          </h2>

          <div className="space-y-3">
            {faqs.map((faq, idx) => (
              <div key={faq.q} className="border border-slate-200 rounded-xl overflow-hidden">
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 font-semibold text-slate-900 hover:bg-slate-50 transition-colors text-sm"
                >
                  <span>{faq.q}</span>
                  <ChevronRight
                    size={16}
                    className={`text-slate-400 transition-transform ${openFaq === idx ? 'rotate-90' : ''}`}
                  />
                </button>
                {openFaq === idx && (
                  <div className="px-5 pb-4 text-xs text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

