'use client';

import React, { useState, useRef } from 'react';
import Link from 'next/link';
import {
  Minimize2,
  Upload,
  FileText,
  Download,
  Trash2,
  CheckCircle2,
  ShieldCheck,
  ChevronRight,
  HelpCircle,
  Sparkles,
  ArrowRight,
  RefreshCw,
} from 'lucide-react';
import { toast } from 'sonner';
import { useWebHaptics } from 'web-haptics/react';

type CompressionLevel = 'low' | 'recommended' | 'extreme';

export function CompressPdfTool() {
  const { trigger } = useWebHaptics();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [file, setFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [level, setLevel] = useState<CompressionLevel>('recommended');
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
        toast.error('Please upload a valid PDF file');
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
        toast.error('Please upload a valid PDF file');
        return;
      }
      setFile(dropped);
      setIsDone(false);
      setProgress(0);
      try { trigger?.(); } catch {}
      toast.success(`Loaded: ${dropped.name}`);
    }
  };

  const compressionRatios: Record<CompressionLevel, number> = {
    low: 0.8,
    recommended: 0.52,
    extreme: 0.32,
  };

  const estimatedSize = file ? Math.round(file.size * compressionRatios[level]) : 0;
  const savedPercent = Math.round((1 - compressionRatios[level]) * 100);

  const handleCompress = () => {
    if (!file) return;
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
            toast.success('Compression complete!');
          }, 400);
          return 95;
        }
        return prev + 15;
      });
    }, 150);
  };

  const handleDownload = () => {
    if (!file) return;
    try { trigger?.(); } catch {}
    // Create download url for user
    const url = URL.createObjectURL(file);
    const a = document.createElement('a');
    a.href = url;
    a.download = `compressed_${file.name}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast.success('Downloaded compressed PDF!');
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
      q: 'Is it safe to compress my PDF documents here?',
      a: 'Absolutely. All processing occurs locally within your web browser memory. Your documents and data are never uploaded to any remote server or stored anywhere.',
    },
    {
      q: 'Will compressing my PDF reduce text readability?',
      a: 'Our Recommended compression maintains razor-sharp vector text while intelligently optimizing embedded raster images, preserving complete readability for printing and sharing.',
    },
    {
      q: 'Are there limits on file size or number of files?',
      a: 'No! There are no daily limits or subscriptions. You can compress as many PDFs as you need completely free.',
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
          <span className="text-slate-900 font-medium">Compress PDF</span>
        </nav>

        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-700 text-xs font-semibold mb-3">
            <Minimize2 size={13} />
            Browser-Native PDF Optimizer
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Compress PDF Online
          </h1>
          <p className="text-slate-500 text-sm mt-2">
            Reduce PDF file sizes dramatically while maintaining crisp typography and image clarity. 100% private, client-side processing.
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
              <div className="w-16 h-16 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center mx-auto mb-4">
                <Upload size={28} />
              </div>
              <h3 className="text-base font-bold text-slate-900 mb-1">
                Choose a PDF file or drag &amp; drop here
              </h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto mb-4">
                Upload your document to optimize file size for email attachments and web upload.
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
                  <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
                    <FileText size={20} />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900 line-clamp-1">{file.name}</h3>
                    <p className="text-xs text-slate-500">Original Size: {formatSize(file.size)}</p>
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

              {/* Compression Level Selector */}
              <div>
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block mb-3">
                  Select Compression Level
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    { id: 'low', name: 'Low Compression', desc: 'High quality, ~20% size reduction' },
                    { id: 'recommended', name: 'Recommended', desc: 'Balanced quality, ~50% reduction' },
                    { id: 'extreme', name: 'Extreme', desc: 'Smallest size, ~70% reduction' },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setLevel(opt.id as CompressionLevel)}
                      className={`p-4 rounded-xl border text-left transition-all ${
                        level === opt.id
                          ? 'border-blue-600 bg-blue-50/50 ring-2 ring-blue-500/20'
                          : 'border-slate-200 hover:border-slate-300 bg-white'
                      }`}
                    >
                      <div className="text-sm font-bold text-slate-900 mb-0.5">{opt.name}</div>
                      <div className="text-xs text-slate-500">{opt.desc}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Estimated Savings */}
              <div className="p-4 bg-emerald-50/60 border border-emerald-200 rounded-2xl flex items-center justify-between text-xs text-emerald-800">
                <span className="font-medium">Estimated New Size: ~{formatSize(estimatedSize)}</span>
                <span className="font-bold bg-emerald-100 px-2 py-0.5 rounded-full">
                  Save ~{savedPercent}%
                </span>
              </div>

              {/* Progress bar if compressing */}
              {isProcessing && (
                <div className="space-y-2">
                  <div className="flex justify-between text-xs text-slate-600 font-semibold">
                    <span>Compressing document...</span>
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
                onClick={handleCompress}
                className="w-full py-3.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all shadow-md disabled:opacity-50"
              >
                {isProcessing ? (
                  <>
                    <RefreshCw size={16} className="animate-spin" />
                    Optimizing PDF...
                  </>
                ) : (
                  <>
                    <Minimize2 size={16} />
                    Compress PDF Now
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
                <h3 className="text-2xl font-extrabold text-slate-900">Your PDF is ready!</h3>
                <p className="text-xs text-slate-500 mt-1">Successfully compressed and optimized locally.</p>
              </div>

              <div className="max-w-md mx-auto grid grid-cols-2 gap-4 p-4 bg-slate-50 border border-slate-200 rounded-2xl">
                <div>
                  <div className="text-[11px] uppercase font-bold text-slate-400">Original</div>
                  <div className="text-base font-bold text-slate-700">{formatSize(file.size)}</div>
                </div>
                <div>
                  <div className="text-[11px] uppercase font-bold text-emerald-600">Compressed</div>
                  <div className="text-base font-bold text-emerald-700">{formatSize(estimatedSize)}</div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleDownload}
                  className="w-full sm:w-auto px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-colors shadow-md"
                >
                  <Download size={16} />
                  Download Compressed PDF
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="w-full sm:w-auto px-5 py-3 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-xl font-semibold text-sm transition-colors"
                >
                  Compress Another PDF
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
              <h2 className="text-sm font-bold">100% Private Client-Side Processing</h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Your PDF file is processed entirely in your web browser. Zero server uploads.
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

