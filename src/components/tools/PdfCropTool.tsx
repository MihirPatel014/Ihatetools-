'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import Link from 'next/link';
import {
  Crop,
  ChevronRight,
  Upload,
  Download,
  Loader2,
  ShieldCheck,
  RotateCcw,
} from 'lucide-react';
import { PDFDocument } from 'pdf-lib';
import { toast } from 'sonner';
import { downloadPdfBytes, getPdfJs } from '@/lib/pdf-utils';
import { trackToolUse, trackDownload } from '@/lib/analytics';
import { EcommerceToolGuide } from '@/components/tools/EcommerceToolGuide';

interface CropBoxPct {
  x: number;
  y: number;
  w: number;
  h: number;
}

export function PdfCropTool() {
  const [file, setFile] = useState<File | null>(null);
  const [pdfBytes, setPdfBytes] = useState<ArrayBuffer | null>(null);
  const [numPages, setNumPages] = useState<number>(0);
  const [previewPage, setPreviewPage] = useState<number>(1);
  const [cropBox, setCropBox] = useState<CropBoxPct>({ x: 0.04, y: 0.02, w: 0.92, h: 0.54 });
  const [isDrawing, setIsDrawing] = useState<boolean>(false);
  const [dragStart, setDragStart] = useState<{ x: number; y: number } | null>(null);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const renderPagePreview = useCallback(async (bytes: ArrayBuffer, pageNum: number) => {
    try {
      const pdfjsLib = await getPdfJs();
      const doc = await pdfjsLib.getDocument({ data: new Uint8Array(bytes.slice(0)) }).promise;
      setNumPages(doc.numPages);
      const page = await doc.getPage(pageNum);
      const viewport = page.getViewport({ scale: 1.25 });
      const canvas = canvasRef.current;
      if (canvas) {
        canvas.width = viewport.width;
        canvas.height = viewport.height;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          await page.render({ canvasContext: ctx, viewport, canvas }).promise;
        }
      }
      await doc.cleanup();
    } catch (err) {
      console.error(err);
      toast.error('Could not render PDF preview.');
    }
  }, []);

  useEffect(() => {
    if (pdfBytes) {
      renderPagePreview(pdfBytes, previewPage);
    }
  }, [pdfBytes, previewPage, renderPagePreview]);

  const handleFileSelect = async (incoming: FileList | null) => {
    const selected = incoming?.[0];
    if (!selected) return;
    if (selected.type !== 'application/pdf' && !selected.name.toLowerCase().endsWith('.pdf')) {
      toast.error('Please select a valid PDF file.');
      return;
    }
    const buf = await selected.arrayBuffer();
    setFile(selected);
    setPdfBytes(buf);
    setPreviewPage(1);
    toast.success(`Loaded ${selected.name}`);
  };

  const getRelativeCoords = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    const y = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height));
    return { x, y };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!pdfBytes) return;
    const pt = getRelativeCoords(e);
    setIsDrawing(true);
    setDragStart(pt);
    setCropBox({ x: pt.x, y: pt.y, w: 0.01, h: 0.01 });
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDrawing || !dragStart) return;
    const pt = getRelativeCoords(e);
    const x = Math.min(dragStart.x, pt.x);
    const y = Math.min(dragStart.y, pt.y);
    const w = Math.max(0.02, Math.abs(pt.x - dragStart.x));
    const h = Math.max(0.02, Math.abs(pt.y - dragStart.y));
    setCropBox({ x, y, w, h });
  };

  const handlePointerUp = () => {
    setIsDrawing(false);
    setDragStart(null);
  };

  const handleBatchCrop = async () => {
    if (!pdfBytes || !file) {
      toast.error('Upload a PDF file first.');
      return;
    }
    setIsProcessing(true);
    try {
      const pdfDoc = await PDFDocument.load(pdfBytes);
      const pages = pdfDoc.getPages();

      for (const page of pages) {
        const { width, height } = page.getSize();
        const cropX = cropBox.x * width;
        const cropW = Math.max(20, cropBox.w * width);
        // Convert top-down canvas percentage to bottom-up PDF coordinates
        const cropY = Math.max(0, (1 - (cropBox.y + cropBox.h)) * height);
        const cropH = Math.max(20, cropBox.h * height);

        page.setCropBox(cropX, cropY, cropW, cropH);
        page.setMediaBox(cropX, cropY, cropW, cropH);
      }

      const outBytes = await pdfDoc.save();
      const baseName = file.name.replace(/\.pdf$/i, '');
      downloadPdfBytes(outBytes, `${baseName}_cropped.pdf`);
      trackToolUse('pdf_crop', 'ecommerce-tools');
      trackDownload('pdf_crop');
      toast.success(`Cropped all ${pages.length} page${pages.length > 1 ? 's' : ''}!`);
    } catch (err) {
      console.error(err);
      toast.error('Failed to crop PDF.');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50/60 pt-20 pb-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="flex items-center gap-1.5 text-sm text-gray-500 mb-6" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-gray-900 transition-colors">
            Home
          </Link>
          <ChevronRight className="w-4 h-4" />
          <Link href="/tools?category=ecommerce-tools" className="hover:text-gray-900 transition-colors">
            E-Commerce Tools
          </Link>
          <ChevronRight className="w-4 h-4" />
          <span className="text-gray-900 font-medium">PDF Crop</span>
        </nav>

        <div className="mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-50 text-orange-700 text-xs font-semibold mb-3 border border-orange-200">
            <Crop className="w-3.5 h-3.5" />
            <span>100% Free · Batch Crop All Pages</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">
            PDF Crop for Shipping Labels
          </h1>
          <p className="mt-2 text-base text-gray-600 max-w-2xl">
            Drop a multi-page PDF, draw a rectangle over the shipping label area, and download a clean cropped file
            ready for thermal printing.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Interactive Preview Canvas */}
          <div className="lg:col-span-8 bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
            {!pdfBytes ? (
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="w-full border-2 border-dashed border-gray-300 hover:border-orange-400 rounded-2xl py-20 px-6 text-center transition-colors cursor-pointer bg-gray-50/50 hover:bg-orange-50/30"
              >
                <Upload className="w-10 h-10 text-orange-500 mx-auto mb-3" />
                <p className="text-base font-medium text-gray-900">Drop or click to upload a PDF</p>
                <p className="text-xs text-gray-500 mt-1">Runs 100% in your browser · No upload</p>
              </button>
            ) : (
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <span className="text-sm font-medium text-gray-700 truncate">
                    {file?.name} ({numPages} page{numPages > 1 ? 's' : ''})
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={previewPage <= 1}
                      onClick={() => setPreviewPage((p) => Math.max(1, p - 1))}
                      className="px-2.5 py-1 text-xs font-medium rounded-lg border border-gray-200 disabled:opacity-40 cursor-pointer"
                    >
                      Prev
                    </button>
                    <span className="text-xs text-gray-600">
                      Page {previewPage} / {numPages}
                    </span>
                    <button
                      type="button"
                      disabled={previewPage >= numPages}
                      onClick={() => setPreviewPage((p) => Math.min(numPages, p + 1))}
                      className="px-2.5 py-1 text-xs font-medium rounded-lg border border-gray-200 disabled:opacity-40 cursor-pointer"
                    >
                      Next
                    </button>
                  </div>
                </div>

                <p className="text-xs text-gray-500 mb-3">
                  Click and drag anywhere on the preview below to draw your crop box.
                </p>

                <div
                  className="relative inline-block border border-gray-300 rounded-lg overflow-hidden select-none touch-none cursor-crosshair max-w-full"
                  onPointerDown={handlePointerDown}
                  onPointerMove={handlePointerMove}
                  onPointerUp={handlePointerUp}
                  onPointerLeave={handlePointerUp}
                >
                  <canvas ref={canvasRef} className="block max-w-full h-auto" />
                  <div
                    className="absolute border-2 border-orange-500 bg-orange-500/15 pointer-events-none"
                    style={{
                      left: `${cropBox.x * 100}%`,
                      top: `${cropBox.y * 100}%`,
                      width: `${cropBox.w * 100}%`,
                      height: `${cropBox.h * 100}%`,
                    }}
                  />
                </div>
              </div>
            )}

            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,application/pdf"
              aria-label="Upload PDF to crop"
              onChange={(e) => handleFileSelect(e.target.files)}
              className="hidden"
            />
          </div>

          {/* Controls */}
          <div className="lg:col-span-4 bg-white rounded-2xl border border-gray-200 p-6 shadow-sm space-y-5 h-fit">
            <h2 className="text-lg font-semibold text-gray-900">Crop Controls</h2>

            <div className="space-y-2">
              <span className="block text-xs font-semibold uppercase tracking-wider text-gray-500">
                Quick Presets
              </span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setCropBox({ x: 0.03, y: 0.02, w: 0.94, h: 0.55 })}
                  className="px-3 py-2 text-xs font-medium rounded-xl border border-gray-200 hover:bg-gray-50 text-gray-700 cursor-pointer"
                >
                  Meesho Top Label
                </button>
                <button
                  type="button"
                  onClick={() => setCropBox({ x: 0, y: 0, w: 1, h: 1 })}
                  className="px-3 py-2 text-xs font-medium rounded-xl border border-gray-200 hover:bg-gray-50 text-gray-700 cursor-pointer inline-flex items-center justify-center gap-1"
                >
                  <RotateCcw className="w-3 h-3" />
                  Full Page
                </button>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-gray-50 border border-gray-100 text-xs text-gray-600 space-y-1">
              <div>Left: {(cropBox.x * 100).toFixed(0)}% · Top: {(cropBox.y * 100).toFixed(0)}%</div>
              <div>Width: {(cropBox.w * 100).toFixed(0)}% · Height: {(cropBox.h * 100).toFixed(0)}%</div>
            </div>

            {pdfBytes && (
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-300 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors cursor-pointer"
              >
                Choose Another PDF
              </button>
            )}

            <button
              type="button"
              disabled={!pdfBytes || isProcessing}
              onClick={handleBatchCrop}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-orange-600 hover:bg-orange-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-semibold text-sm transition-colors cursor-pointer"
            >
              {isProcessing ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Cropping All Pages...
                </>
              ) : (
                <>
                  <Download className="w-4 h-4" />
                  Crop &amp; Download PDF
                </>
              )}
            </button>

            <div className="flex items-center gap-2 text-xs text-gray-500">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>100% browser-based. Your PDFs never leave your device.</span>
            </div>
          </div>
        </div>

        <EcommerceToolGuide
          howItWorksTitle="How to Batch Crop a PDF in 3 Steps"
          steps={[
            {
              title: 'Upload Your Multi-Page PDF',
              description:
                'Select any shipping label or document PDF from your device. Page 1 renders immediately on the canvas.',
            },
            {
              title: 'Draw the Crop Box',
              description:
                'Click and drag a rectangle over the shipping label area you want to keep, or use the Meesho Top Label preset.',
            },
            {
              title: 'Batch Crop & Download',
              description:
                'Click Crop & Download PDF to apply that exact crop rectangle to every page in the file at once.',
            },
          ]}
          tipsTitle="Tips for a Clean Label Crop"
          tips={[
            'Leave a small white margin around the barcode and customer address so nothing gets clipped when printing.',
            'Use the Prev / Next page buttons to double-check that your crop box fits other pages in the batch.',
            'Works for any marketplace shipping label PDF (Meesho, Amazon, Flipkart) or general PDF margin trimming.',
            '100% private: runs locally in your browser with zero uploads and no watermarks.',
          ]}
          faqs={[
            {
              question: 'Does the crop apply to every page in the PDF?',
              answer:
                'Yes. The rectangle you draw on the preview is applied uniformly to all pages in your uploaded PDF.',
            },
            {
              question: 'Why crop shipping labels before printing?',
              answer:
                'Marketplace PDFs often place the shipping label on top and a large tax invoice below on an A4 page. Cropping removes the extra half so it fits thermal paper or multi-up A4 sheets cleanly.',
            },
            {
              question: 'Can I combine the cropped labels onto an A4 sheet?',
              answer:
                'Yes! After downloading your cropped PDF, open our PDF Layout tool to arrange 2, 4, 6, or 8 labels per A4 page.',
            },
          ]}
          relatedTools={[
            {
              name: 'PDF Layout',
              href: '/tools/pdf-layout',
              description: 'Combine 2, 4, 6, or 8 labels onto one A4 sheet.',
            },
            {
              name: 'Label Crop & Sort',
              href: '/tools/label-crop-sort',
              description: 'Auto-crop invoices and sort labels by SKU or courier.',
            },
            {
              name: 'Meesho QR Labels',
              href: '/tools/meesho-qr-labels',
              description: 'Add your Meesho shop QR code to every shipping label.',
            },
            {
              name: 'Price & Profit Calculator',
              href: '/tools/price-profit-calculator',
              description: 'Calculate real profit after returns, GST & RTO.',
            },
          ]}
        />
      </div>
    </div>
  );
}
