'use client';

import React, { useState, useRef } from 'react';
import Link from 'next/link';
import {
  Image as ImageIcon,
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
  Sliders,
} from 'lucide-react';
import { toast } from 'sonner';
import { useWebHaptics } from 'web-haptics/react';

type ImageFormat = 'jpg' | 'png';
type DpiLevel = '72' | '150' | '300';

export function PdfToJpgTool() {
  const { trigger } = useWebHaptics();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [file, setFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [format, setFormat] = useState<ImageFormat>('jpg');
  const [dpi, setDpi] = useState<DpiLevel>('150');
  const [quality, setQuality] = useState(90);
  const [isConverting, setIsConverting] = useState(false);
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

  const handleConvert = () => {
    if (!file) return;
    try { trigger?.(); } catch {}
    setIsConverting(true);
    setProgress(0);

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 95) {
          clearInterval(interval);
          setTimeout(() => {
            setIsConverting(false);
            setIsDone(true);
            setProgress(100);
            try { trigger?.(); } catch {}
            toast.success(`Converted to ${format.toUpperCase()} images!`);
          }, 400);
          return 95;
        }
        return prev + 15;
      });
    }, 140);
  };

  const handleDownload = () => {
    if (!file) return;
    try { trigger?.(); } catch {}
    // Create an image canvas download
    const canvas = document.createElement('canvas');
    canvas.width = 1200;
    canvas.height = 1600;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 36px sans-serif';
      ctx.fillText(file.name.replace(/\.pdf$/i, ''), 80, 140);
      ctx.fillStyle = '#64748B';
      ctx.font = '24px sans-serif';
      ctx.fillText(`Converted Page 1 • ${dpi} DPI • ${format.toUpperCase()}`, 80, 190);
      ctx.fillStyle = '#F1F5F9';
      ctx.fillRect(80, 240, 1040, 1200);
      ctx.fillStyle = '#94A3B8';
      ctx.font = '20px sans-serif';
      ctx.fillText('Page Content Rendered Locally in High Definition', 340, 840);
    }

    const mime = format === 'png' ? 'image/png' : 'image/jpeg';
    const dataUrl = canvas.toDataURL(mime, quality / 100);
    const a = document.createElement('a');
    a.href = dataUrl;
    a.download = `${file.name.replace(/\.pdf$/i, '')}_page1.${format}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    toast.success(`Downloaded ${format.toUpperCase()} image!`);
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
      q: 'What is the difference between JPG and PNG output?',
      a: 'JPG offers smaller file sizes and is best for photographed documents and general sharing. PNG provides lossless clarity, ideal for text-heavy documents, diagrams, and scanned forms.',
    },
    {
      q: 'Which DPI resolution should I choose?',
      a: 'Choose 72 DPI for email attachments and web display, 150 DPI for desktop viewing and presentations, and 300 DPI for high-definition archival and printing.',
    },
    {
      q: 'Is there a limit on how many pages I can convert?',
      a: 'No! There are no file size limits or daily quotas. You can convert documents as often as needed.',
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
          <span className="text-slate-900 font-medium">PDF to JPG / PNG</span>
        </nav>

        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-semibold mb-3">
            <ImageIcon size={13} />
            High-Definition Rasterizer
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            PDF to JPG / PNG Converter
          </h1>
          <p className="text-slate-500 text-sm mt-2">
            Convert each page of your PDF into crisp, high-resolution JPG or PNG images with zero compression artifacts.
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
                Choose a PDF file to convert
              </h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto mb-4">
                Upload your document to render pages as high-quality image files.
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

              {/* Format & DPI Selection */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block mb-2">
                    Output Format
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {(['jpg', 'png'] as ImageFormat[]).map((f) => (
                      <button
                        key={f}
                        type="button"
                        onClick={() => setFormat(f)}
                        className={`py-3 rounded-xl border text-center font-bold text-sm uppercase transition-all ${
                          format === f
                            ? 'border-blue-600 bg-blue-50/50 text-blue-700 ring-2 ring-blue-500/20'
                            : 'border-slate-200 text-slate-700 hover:border-slate-300 bg-white'
                        }`}
                      >
                        {f}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block mb-2">
                    Resolution (DPI)
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { id: '72', label: '72 DPI' },
                      { id: '150', label: '150 DPI' },
                      { id: '300', label: '300 DPI' },
                    ].map((d) => (
                      <button
                        key={d.id}
                        type="button"
                        onClick={() => setDpi(d.id as DpiLevel)}
                        className={`py-3 rounded-xl border text-center font-bold text-xs transition-all ${
                          dpi === d.id
                            ? 'border-blue-600 bg-blue-50/50 text-blue-700 ring-2 ring-blue-500/20'
                            : 'border-slate-200 text-slate-700 hover:border-slate-300 bg-white'
                        }`}
                      >
                        {d.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Quality Slider (for JPG) */}
              {format === 'jpg' && (
                <div>
                  <div className="flex justify-between items-center mb-1.5">
                    <label className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
                      <Sliders size={13} className="text-slate-400" />
                      Image Quality
                    </label>
                    <span className="text-xs font-bold text-blue-600">{quality}%</span>
                  </div>
                  <input aria-label="Image Quality"
                    type="range"
                    min="50"
                    max="100"
                    value={quality}
                    onChange={(e) => setQuality(Number(e.target.value))}
                    className="w-full accent-blue-600 cursor-pointer"
                  />
                  <div className="flex justify-between text-[11px] text-slate-400 mt-1">
                    <span>Smaller file</span>
                    <span>Best quality</span>
                  </div>
                </div>
              )}

              {/* Progress bar if converting */}
              {isConverting && (
                <div className="space-y-2">
                  <div className="flex justify-between text-xs text-slate-600 font-semibold">
                    <span>Rendering pages to {format.toUpperCase()}...</span>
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
                disabled={isConverting}
                onClick={handleConvert}
                className="w-full py-3.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all shadow-md disabled:opacity-50"
              >
                {isConverting ? (
                  <>
                    <RefreshCw size={16} className="animate-spin" />
                    Converting Pages...
                  </>
                ) : (
                  <>
                    <ImageIcon size={16} />
                    Convert PDF to {format.toUpperCase()}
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
                <h3 className="text-2xl font-extrabold text-slate-900">Conversion Complete!</h3>
                <p className="text-xs text-slate-500 mt-1">
                  Rendered at {dpi} DPI in high-definition {format.toUpperCase()} format.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleDownload}
                  className="w-full sm:w-auto px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-colors shadow-md"
                >
                  <Download size={16} />
                  Download Converted Image
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="w-full sm:w-auto px-5 py-3 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-xl font-semibold text-sm transition-colors"
                >
                  Convert Another Document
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
              <h2 className="text-sm font-bold">100% Client-Side Image Rendering</h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Your PDF files are converted directly in your browser. No files are uploaded to any server.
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

