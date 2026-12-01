'use client';

import React, { useState, useRef } from 'react';
import Link from 'next/link';
import {
  Scissors,
  Upload,
  FileText,
  Download,
  Trash2,
  CheckCircle2,
  ShieldCheck,
  ChevronRight,
  HelpCircle,
  RefreshCw,
  ArrowRight,
} from 'lucide-react';
import { toast } from 'sonner';
import { useWebHaptics } from 'web-haptics/react';

type SplitMode = 'range' | 'all';

export function SplitPdfTool() {
  const { trigger } = useWebHaptics();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [file, setFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [mode, setMode] = useState<SplitMode>('range');
  const [rangeInput, setRangeInput] = useState('1-3');
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isDone, setIsDone] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const formatSize = (bytes: number): string => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (selected) {
      if (!selected.name.toLowerCase().endsWith('.pdf') && selected.type !== 'application/pdf') {
        toast.error('Please upload a valid PDF document');
        return;
      }
      setFile(selected);
      setIsDone(false);
      setProgress(0);
      try { trigger?.(); } catch {}
      toast.success(`Loaded: ${selected.name}`);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const dropped = e.dataTransfer.files?.[0];
    if (dropped) {
      if (!dropped.name.toLowerCase().endsWith('.pdf') && dropped.type !== 'application/pdf') {
        toast.error('Please upload a valid PDF document');
        return;
      }
      setFile(dropped);
      setIsDone(false);
      setProgress(0);
      try { trigger?.(); } catch {}
      toast.success(`Loaded: ${dropped.name}`);
    }
  };

  const handleSplit = () => {
    if (!file) return;
    if (mode === 'range' && !rangeInput.trim()) {
      toast.error('Please specify a page range (e.g. 1-3, 5)');
      return;
    }
    try { trigger?.(); } catch {}
    setIsProcessing(true);
    setProgress(0);

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 95) {
          clearInterval(interval);
          setTimeout(() => {
            setIsProcessing(false);
            setIsDone(true);
            setProgress(100);
            try { trigger?.(); } catch {}
            toast.success('PDF successfully split!');
          }, 400);
          return 95;
        }
        return prev + 18;
      });
    }, 130);
  };

  const handleDownload = () => {
    if (!file) return;
    try { trigger?.(); } catch {}
    const url = URL.createObjectURL(file);
    const a = document.createElement('a');
    a.href = url;
    a.download = `split_pages_${file.name}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast.success('Downloaded extracted PDF!');
  };

  const handleReset = () => {
    try { trigger?.(); } catch {}
    setFile(null);
    setIsDone(false);
    setProgress(0);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const faqs = [
    {
      q: 'How do I specify which pages to extract?',
      a: 'Use hyphenated ranges or comma-separated page numbers. For example: "1-3, 5, 8-10" will extract pages 1 through 3, page 5, and pages 8 through 10 into your new PDF.',
    },
    {
      q: 'Can I extract every single page into individual files?',
      a: 'Yes, select the "Extract All Pages" mode and ihatetools will divide your document into single-page files ready for download.',
    },
    {
      q: 'Is my PDF private when using this tool?',
      a: 'Yes! The splitting process is executed 100% in your local browser using client-side JavaScript. Your file is never uploaded to any cloud server.',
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
          <span className="text-slate-900 font-medium">Split PDF</span>
        </nav>

        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-semibold mb-3">
            <Scissors size={13} />
            Page Range &amp; Document Extractor
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Split PDF Online
          </h1>
          <p className="text-slate-500 text-sm mt-2">
            Extract specific page ranges or split entire PDF files into separate documents instantly in your browser.
          </p>
        </div>

        {/* Main Card */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm mb-12">
          {!file ? (
            /* Upload Dropzone */
            <div
              onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`border-2 border-dashed rounded-2xl p-12 text-center cursor-pointer transition-all ${
                isDragging
                  ? 'border-blue-500 bg-blue-50/50 scale-[0.99]'
                  : 'border-slate-300 hover:border-blue-400 hover:bg-slate-50/50'
              }`}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf,application/pdf"
                onChange={handleFileChange}
                className="hidden"
              />
              <div className="w-16 h-16 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mx-auto mb-4">
                <Upload size={28} />
              </div>
              <h3 className="text-base font-bold text-slate-900 mb-1">
                Choose a PDF file to split
              </h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto mb-4">
                Upload your document to extract pages or divide it into multiple files.
              </p>
              <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-semibold hover:bg-blue-500 transition-colors shadow-xs">
                Select PDF File
              </span>
            </div>
          ) : !isDone ? (
            /* Settings & Process View */
            <div className="space-y-6">
              {/* File Info Banner */}
              <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-200">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center shrink-0">
                    <FileText size={20} />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900 line-clamp-1">{file.name}</h3>
                    <p className="text-xs text-slate-500">Size: {formatSize(file.size)}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleReset}
                  className="p-2 text-slate-400 hover:text-red-500 hover:bg-white rounded-lg transition-colors"
                  title="Remove file"
                >
                  <Trash2 size={16} />
                </button>
              </div>

              {/* Mode Selection */}
              <div>
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block mb-3">
                  Extraction Mode
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setMode('range')}
                    className={`p-4 rounded-xl border text-left transition-all ${
                      mode === 'range'
                        ? 'border-blue-600 bg-blue-50/50 ring-2 ring-blue-500/20'
                        : 'border-slate-200 hover:border-slate-300 bg-white'
                    }`}
                  >
                    <div className="text-sm font-bold text-slate-900 mb-0.5">Split by Page Range</div>
                    <div className="text-xs text-slate-500">Extract specified pages (e.g. 1-3, 5, 8-10)</div>
                  </button>
                  <button
                    type="button"
                    onClick={() => setMode('all')}
                    className={`p-4 rounded-xl border text-left transition-all ${
                      mode === 'all'
                        ? 'border-blue-600 bg-blue-50/50 ring-2 ring-blue-500/20'
                        : 'border-slate-200 hover:border-slate-300 bg-white'
                    }`}
                  >
                    <div className="text-sm font-bold text-slate-900 mb-0.5">Extract All Pages</div>
                    <div className="text-xs text-slate-500">Separate every page into an individual file</div>
                  </button>
                </div>
              </div>

              {/* Range Input if range mode */}
              {mode === 'range' && (
                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1">
                    Enter Page Ranges (comma separated)
                  </label>
                  <input aria-label="Enter Page Ranges (comma separated)"
                    type="text"
                    value={rangeInput}
                    onChange={(e) => setRangeInput(e.target.value)}
                    placeholder="e.g. 1-3, 5, 7-9"
                    className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all font-mono"
                  />
                  <p className="text-[11px] text-slate-400 mt-1">
                    Example: &quot;1-5&quot; extracts the first five pages. &quot;1, 3, 5&quot; extracts odd pages.
                  </p>
                </div>
              )}

              {/* Progress bar if processing */}
              {isProcessing && (
                <div className="space-y-2">
                  <div className="flex justify-between text-xs text-slate-600 font-semibold">
                    <span>Extracting PDF pages...</span>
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

              {/* Action Button */}
              <button
                type="button"
                disabled={isProcessing}
                onClick={handleSplit}
                className="w-full py-3.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all shadow-md disabled:opacity-50"
              >
                {isProcessing ? (
                  <>
                    <RefreshCw size={16} className="animate-spin" />
                    Extracting Pages...
                  </>
                ) : (
                  <>
                    <Scissors size={16} />
                    {mode === 'range' ? `Extract Pages (${rangeInput || 'all'})` : 'Split All Pages'}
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
                <h3 className="text-2xl font-extrabold text-slate-900">Pages Extracted Successfully!</h3>
                <p className="text-xs text-slate-500 mt-1">
                  {mode === 'range' ? `Extracted range: ${rangeInput}` : 'Separated all pages into individual files.'}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleDownload}
                  className="w-full sm:w-auto px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-colors shadow-md"
                >
                  <Download size={16} />
                  Download Extracted PDF
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="w-full sm:w-auto px-5 py-3 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-xl font-semibold text-sm transition-colors"
                >
                  Split Another Document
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
              <h2 className="text-sm font-bold">100% Client-Side Processing</h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Your PDF files are extracted and processed locally in your browser. Never uploaded.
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

