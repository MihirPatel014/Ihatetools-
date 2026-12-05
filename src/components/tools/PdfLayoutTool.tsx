'use client';

import React, { useState, useRef } from 'react';
import Link from 'next/link';
import {
  LayoutGrid,
  ChevronRight,
  Upload,
  Download,
  Trash2,
  Loader2,
  ShieldCheck,
  FileText,
} from 'lucide-react';
import { PDFDocument, rgb } from 'pdf-lib';
import { toast } from 'sonner';
import {
  downloadPdfBytes,
  PT_PER_MM,
  SHEET_SIZES,
  SheetSizeKey,
} from '@/lib/pdf-utils';
import { trackToolUse, trackDownload } from '@/lib/analytics';
import { EcommerceToolGuide } from '@/components/tools/EcommerceToolGuide';

type GridLayoutKey = '2x1' | '2x2' | '2x3' | '2x4';

const GRID_LAYOUTS: Record<GridLayoutKey, { label: string; cols: number; rows: number }> = {
  '2x1': { label: '2×1 (2 labels / page)', cols: 2, rows: 1 },
  '2x2': { label: '2×2 (4 labels / page)', cols: 2, rows: 2 },
  '2x3': { label: '2×3 (6 labels / page)', cols: 2, rows: 3 },
  '2x4': { label: '2×4 (8 labels / page)', cols: 2, rows: 4 },
};

export function PdfLayoutTool() {
  const [files, setFiles] = useState<File[]>([]);
  const [sheetSize, setSheetSize] = useState<SheetSizeKey>('A4');
  const [gridKey, setGridKey] = useState<GridLayoutKey>('2x2');
  const [marginMm, setMarginMm] = useState<number>(6);
  const [gapMm, setGapMm] = useState<number>(4);
  const [drawCutLines, setDrawCutLines] = useState<boolean>(true);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFiles = (incoming: FileList | null) => {
    if (!incoming) return;
    const valid = Array.from(incoming).filter(
      (f) => f.type === 'application/pdf' || f.name.toLowerCase().endsWith('.pdf')
    );
    if (valid.length === 0) {
      toast.error('Please select valid PDF files.');
      return;
    }
    setFiles((prev) => [...prev, ...valid]);
    toast.success(`Added ${valid.length} PDF file${valid.length > 1 ? 's' : ''}`);
  };

  const handleBuildLayout = async () => {
    if (files.length === 0) {
      toast.error('Upload at least one label PDF first.');
      return;
    }
    setIsProcessing(true);
    try {
      const outDoc = await PDFDocument.create();
      const sheet = SHEET_SIZES[sheetSize];
      const { cols, rows } = GRID_LAYOUTS[gridKey];
      const perSheet = cols * rows;

      const marginPt = Math.max(0, marginMm) * PT_PER_MM;
      const gapPt = Math.max(0, gapMm) * PT_PER_MM;
      const cellW = (sheet.width - 2 * marginPt - (cols - 1) * gapPt) / cols;
      const cellH = (sheet.height - 2 * marginPt - (rows - 1) * gapPt) / rows;

      const allEmbedded: Awaited<ReturnType<PDFDocument['embedPage']>>[] = [];
      for (const file of files) {
        const buf = await file.arrayBuffer();
        const srcDoc = await PDFDocument.load(buf);
        const pages = srcDoc.getPages();
        for (const p of pages) {
          allEmbedded.push(await outDoc.embedPage(p));
        }
      }

      for (let i = 0; i < allEmbedded.length; i += perSheet) {
        const sheetPage = outDoc.addPage([sheet.width, sheet.height]);
        const chunk = allEmbedded.slice(i, i + perSheet);

        chunk.forEach((embedded, idx) => {
          const col = idx % cols;
          const row = Math.floor(idx / cols);
          const cellX = marginPt + col * (cellW + gapPt);
          // Top-down row placement in PDF coordinates
          const cellY = sheet.height - marginPt - (row + 1) * cellH - row * gapPt;

          const scale = Math.min(cellW / embedded.width, cellH / embedded.height);
          const drawW = embedded.width * scale;
          const drawH = embedded.height * scale;

          sheetPage.drawPage(embedded, {
            x: cellX + (cellW - drawW) / 2,
            y: cellY + (cellH - drawH) / 2,
            width: drawW,
            height: drawH,
          });

          if (drawCutLines) {
            sheetPage.drawRectangle({
              x: cellX,
              y: cellY,
              width: cellW,
              height: cellH,
              borderColor: rgb(0.75, 0.75, 0.75),
              borderWidth: 0.5,
              borderDashArray: [3, 3],
            });
          }
        });
      }

      const bytes = await outDoc.save();
      downloadPdfBytes(bytes, `labels_${sheetSize}_${gridKey}_${Date.now()}.pdf`);
      trackToolUse('pdf_layout', 'ecommerce-tools');
      trackDownload('pdf_layout');
      toast.success(`Combined ${allEmbedded.length} labels onto ${outDoc.getPageCount()} ${sheetSize} page(s)!`);
    } catch (err) {
      console.error(err);
      toast.error('Failed to create PDF layout.');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50/60 pt-20 pb-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="flex items-center gap-1.5 text-sm text-gray-500 mb-6" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-gray-900 transition-colors">
            Home
          </Link>
          <ChevronRight className="w-4 h-4" />
          <Link href="/tools?category=ecommerce-tools" className="hover:text-gray-900 transition-colors">
            E-Commerce Tools
          </Link>
          <ChevronRight className="w-4 h-4" />
          <span className="text-gray-900 font-medium">PDF Layout</span>
        </nav>

        <div className="mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-50 text-orange-700 text-xs font-semibold mb-3 border border-orange-200">
            <LayoutGrid className="w-3.5 h-3.5" />
            <span>100% Free · Save Ink &amp; Paper</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">
            PDF Label Layout (A4 / Letter)
          </h1>
          <p className="mt-2 text-base text-gray-600 max-w-2xl">
            Combine 2, 4, 6, or 8 shipping labels onto a single A4 or Letter sheet with clean margins and optional cut
            guides. Print, cut, ship.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">1. Upload Label PDFs</h2>

            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="w-full border-2 border-dashed border-gray-300 hover:border-orange-400 rounded-2xl p-8 text-center transition-colors cursor-pointer bg-gray-50/50 hover:bg-orange-50/30"
            >
              <Upload className="w-8 h-8 text-orange-500 mx-auto mb-3" />
              <p className="text-sm font-medium text-gray-900">Click to select one or more label PDFs</p>
              <p className="text-xs text-gray-500 mt-1">All pages will be arranged in your chosen grid</p>
            </button>
            <input
              ref={inputRef}
              type="file"
              accept=".pdf,application/pdf"
              multiple
              aria-label="Upload label PDFs for layout"
              onChange={(e) => handleFiles(e.target.files)}
              className="hidden"
            />

            {files.length > 0 && (
              <ul className="mt-4 space-y-2">
                {files.map((file, idx) => (
                  <li
                    key={`${file.name}-${idx}`}
                    className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-gray-50 border border-gray-200 text-sm"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <FileText className="w-4 h-4 text-orange-600 shrink-0" />
                      <span className="truncate font-medium text-gray-800">{file.name}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setFiles((prev) => prev.filter((_, i) => i !== idx))}
                      aria-label={`Remove ${file.name}`}
                      className="text-gray-400 hover:text-rose-600 p-1 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="lg:col-span-5 bg-white rounded-2xl border border-gray-200 p-6 shadow-sm space-y-5">
            <h2 className="text-lg font-semibold text-gray-900">2. Sheet &amp; Grid Options</h2>

            <div>
              <label htmlFor="sheet-size" className="block text-sm font-medium text-gray-700 mb-1.5">
                Paper Size
              </label>
              <select
                id="sheet-size"
                value={sheetSize}
                onChange={(e) => setSheetSize(e.target.value as SheetSizeKey)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm bg-white text-gray-900 focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none"
              >
                <option value="A4">A4 (210 × 297 mm)</option>
                <option value="Letter">Letter (8.5 × 11 in)</option>
              </select>
            </div>

            <div>
              <label htmlFor="grid-layout" className="block text-sm font-medium text-gray-700 mb-1.5">
                Labels Per Page
              </label>
              <select
                id="grid-layout"
                value={gridKey}
                onChange={(e) => setGridKey(e.target.value as GridLayoutKey)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm bg-white text-gray-900 focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none"
              >
                {Object.entries(GRID_LAYOUTS).map(([key, cfg]) => (
                  <option key={key} value={key}>
                    {cfg.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="margin-mm" className="block text-xs font-medium text-gray-700 mb-1">
                  Page Margin (mm)
                </label>
                <input
                  id="margin-mm"
                  type="number"
                  min={0}
                  max={25}
                  value={marginMm}
                  onChange={(e) => setMarginMm(Number(e.target.value) || 0)}
                  className="w-full px-3 py-2 rounded-xl border border-gray-300 text-sm text-gray-900 outline-none"
                />
              </div>
              <div>
                <label htmlFor="gap-mm" className="block text-xs font-medium text-gray-700 mb-1">
                  Label Gap (mm)
                </label>
                <input
                  id="gap-mm"
                  type="number"
                  min={0}
                  max={20}
                  value={gapMm}
                  onChange={(e) => setGapMm(Number(e.target.value) || 0)}
                  className="w-full px-3 py-2 rounded-xl border border-gray-300 text-sm text-gray-900 outline-none"
                />
              </div>
            </div>

            <label className="flex items-center gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={drawCutLines}
                onChange={(e) => setDrawCutLines(e.target.checked)}
                className="w-4 h-4 rounded border-gray-300 text-orange-600 focus:ring-orange-500"
              />
              <span className="text-sm text-gray-700">Draw dashed cut lines around each label</span>
            </label>

            <button
              type="button"
              disabled={isProcessing || files.length === 0}
              onClick={handleBuildLayout}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-orange-600 hover:bg-orange-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-semibold text-sm transition-colors cursor-pointer"
            >
              {isProcessing ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Building Layout...
                </>
              ) : (
                <>
                  <Download className="w-4 h-4" />
                  Create &amp; Download PDF
                </>
              )}
            </button>

            <div className="flex items-center gap-2 text-xs text-gray-500">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>No watermarks, no signup, 100% private in your browser.</span>
            </div>
          </div>
        </div>

        <EcommerceToolGuide
          howItWorksTitle="How to Combine Labels onto A4 or Letter"
          steps={[
            {
              title: 'Upload Cropped Label PDFs',
              description:
                'Select one or more shipping label PDFs. Need to trim invoices first? Run them through PDF Crop or Label Crop & Sort.',
            },
            {
              title: 'Pick Paper Size & Grid',
              description:
                'Choose A4 or Letter and pick 2×1 (2/page), 2×2 (4/page), 2×3 (6/page), or 2×4 (8/page) with custom margins and gaps.',
            },
            {
              title: 'Download, Print & Cut',
              description:
                'Download your combined sheet with optional dashed cut lines, print at 100% (Actual Size), cut, and ship.',
            },
          ]}
          tipsTitle="4 vs 6 vs 8 Labels Per Sheet — Printing Tips"
          tips={[
            'Use 2×2 (4 per sheet) for larger, easier-to-scan barcodes and faster cutting.',
            'Use 2×3 (6 per sheet) or 2×4 (8 per sheet) to maximize paper savings on high-volume dispatch days.',
            'Always print at 100% / Actual Size — never Fit to Page, which can shrink barcodes.',
            'Do a quick test scan on one printed label with your phone or scanner before printing a large batch.',
          ]}
          faqs={[
            {
              question: 'Should I choose 4 labels (2×2) or 6 labels (2×3) per A4 sheet?',
              answer:
                'Start with 4 per sheet (2×2) if your printer is older or labels have small text. Switch to 6 (2×3) or 8 (2×4) once you confirm barcodes scan reliably at that size.',
            },
            {
              question: 'Can I upload multiple PDFs at once?',
              answer:
                'Yes. All pages from every uploaded PDF are combined sequentially into your chosen A4 or Letter grid.',
            },
            {
              question: 'Are any watermarks added?',
              answer:
                'No. The output PDF has zero watermarks and is generated 100% locally in your browser.',
            },
          ]}
          relatedTools={[
            {
              name: 'PDF Crop',
              href: '/tools/pdf-crop',
              description: 'Draw a rectangle to batch crop multi-page PDFs.',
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
