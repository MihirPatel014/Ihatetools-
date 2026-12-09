'use client';

import React, { useState, useRef } from 'react';
import Link from 'next/link';
import {
  Tag,
  ChevronRight,
  Upload,
  Download,
  Trash2,
  Loader2,
  ShieldCheck,
  FileText,
} from 'lucide-react';
import { PDFDocument, rgb, StandardFonts } from 'pdf-lib';
import { toast } from 'sonner';
import {
  downloadPdfBytes,
  extractPagesMetadata,
  THERMAL_SIZES,
  ThermalSizeKey,
} from '@/lib/pdf-utils';
import { trackToolUse, trackDownload } from '@/lib/analytics';
import { EcommerceToolGuide } from '@/components/tools/EcommerceToolGuide';

type SortMode = 'original' | 'sku' | 'courier';

export function LabelCropSortTool() {
  const [files, setFiles] = useState<File[]>([]);
  const [thermalSize, setThermalSize] = useState<ThermalSizeKey>('4x6');
  const [sortMode, setSortMode] = useState<SortMode>('sku');
  const [cropInvoice, setCropInvoice] = useState<boolean>(true);
  const [printSkuFooter, setPrintSkuFooter] = useState<boolean>(true);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (incoming: FileList | null) => {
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

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleProcess = async () => {
    if (files.length === 0) {
      toast.error('Upload at least one Sub Order Labels PDF first.');
      return;
    }

    setIsProcessing(true);
    try {
      interface LabelEntry {
        fileIdx: number;
        pageIdx: number;
        sku: string;
        courier: string;
        size: string;
        qty: string;
        invoiceCutY: number | null;
      }

      const loadedDocs: PDFDocument[] = [];
      const entries: LabelEntry[] = [];

      for (let fIdx = 0; fIdx < files.length; fIdx++) {
        const buffer = await files[fIdx].arrayBuffer();
        const [pdfDoc, metas] = await Promise.all([
          PDFDocument.load(buffer),
          extractPagesMetadata(buffer),
        ]);
        loadedDocs.push(pdfDoc);
        const count = pdfDoc.getPageCount();

        for (let pIdx = 0; pIdx < count; pIdx++) {
          const meta = metas[pIdx];
          entries.push({
            fileIdx: fIdx,
            pageIdx: pIdx,
            sku: meta?.sku || 'UNKNOWN-SKU',
            courier: meta?.courier || 'Other',
            size: meta?.size || 'Free',
            qty: meta?.qty || '1',
            invoiceCutY: meta?.invoiceCutY ?? null,
          });
        }
      }

      if (sortMode === 'sku') {
        entries.sort((a, b) => a.sku.localeCompare(b.sku, undefined, { numeric: true }));
      } else if (sortMode === 'courier') {
        entries.sort((a, b) => a.courier.localeCompare(b.courier) || a.sku.localeCompare(b.sku));
      }

      const outDoc = await PDFDocument.create();
      const boldFont = await outDoc.embedFont(StandardFonts.HelveticaBold);

      for (const entry of entries) {
        const srcDoc = loadedDocs[entry.fileIdx];
        const srcPage = srcDoc.getPage(entry.pageIdx);
        const { width: srcW, height: srcH } = srcPage.getSize();

        // Crop bottom invoice if enabled
        const cutY = cropInvoice
          ? entry.invoiceCutY !== null && entry.invoiceCutY > 40 && entry.invoiceCutY < srcH - 60
            ? entry.invoiceCutY
            : srcH * 0.44
          : 0;

        const cropHeight = Math.max(80, srcH - cutY);
        const embedded = await outDoc.embedPage(srcPage, {
          left: 0,
          bottom: cutY,
          right: srcW,
          top: srcH,
        });

        const footerH = printSkuFooter ? 28 : 0;
        const targetDims =
          thermalSize === 'auto'
            ? { width: srcW, height: cropHeight + footerH }
            : THERMAL_SIZES[thermalSize];

        const page = outDoc.addPage([targetDims.width, targetDims.height]);
        const availH = targetDims.height - footerH;
        const scale = Math.min(targetDims.width / srcW, availH / cropHeight);
        const drawW = srcW * scale;
        const drawH = cropHeight * scale;
        const drawX = (targetDims.width - drawW) / 2;
        const drawY = footerH + (availH - drawH) / 2;

        page.drawPage(embedded, {
          x: drawX,
          y: drawY,
          width: drawW,
          height: drawH,
        });

        if (printSkuFooter) {
          page.drawRectangle({
            x: 0,
            y: 0,
            width: targetDims.width,
            height: footerH,
            color: rgb(1, 1, 1),
          });
          const labelText = `SKU: ${entry.sku}  |  Size: ${entry.size}  |  Qty: ${entry.qty}`;
          page.drawText(labelText.slice(0, 65), {
            x: 10,
            y: 9,
            size: 10,
            font: boldFont,
            color: rgb(0, 0, 0),
          });
        }
      }

      const outBytes = await outDoc.save();
      downloadPdfBytes(outBytes, `meesho_labels_${sortMode}_${Date.now()}.pdf`);
      trackToolUse('label_crop_sort', 'ecommerce-tools');
      trackDownload('label_crop_sort');
      toast.success(`Processed ${entries.length} labels successfully!`);
    } catch (err) {
      console.error(err);
      toast.error('Failed to process PDF. Make sure the file is not password-protected.');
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
          <span className="text-gray-900 font-medium">Label Crop &amp; Sort</span>
        </nav>

        <div className="mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-50 text-orange-700 text-xs font-semibold mb-3 border border-orange-200">
            <Tag className="w-3.5 h-3.5" />
            <span>New · 100% Client-Side</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">
            Meesho Label Crop &amp; Sort
          </h1>
          <p className="mt-2 text-base text-gray-600 max-w-2xl">
            Drop your Sub Order Labels PDFs to crop out tax invoices, sort by SKU or courier, merge multiple shops, and
            print SKU, size, and quantity in bold under each label.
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
              <p className="text-xs text-gray-500 mt-1">Merge multiple Meesho shops in a single run</p>
            </button>
            <input
              ref={inputRef}
              type="file"
              accept=".pdf,application/pdf"
              multiple
              aria-label="Upload shipping label PDF files"
              onChange={(e) => handleFileChange(e.target.files)}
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
                      <span className="text-xs text-gray-500 shrink-0">
                        ({(file.size / 1024).toFixed(0)} KB)
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFile(idx)}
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
            <h2 className="text-lg font-semibold text-gray-900">2. Label &amp; Sort Options</h2>

            <div>
              <label htmlFor="thermal-size" className="block text-sm font-medium text-gray-700 mb-1.5">
                Thermal Paper Size
              </label>
              <select
                id="thermal-size"
                value={thermalSize}
                onChange={(e) => setThermalSize(e.target.value as ThermalSizeKey)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm bg-white text-gray-900 focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none"
              >
                <option value="4x6">4×6 in (Standard Thermal)</option>
                <option value="3x5">3×5 in (Compact Thermal)</option>
                <option value="5x5">5×5 in (Square Thermal)</option>
                <option value="auto">Auto (Keep Cropped Dimensions)</option>
              </select>
            </div>

            <div>
              <label htmlFor="sort-mode" className="block text-sm font-medium text-gray-700 mb-1.5">
                Sort Labels By
              </label>
              <select
                id="sort-mode"
                value={sortMode}
                onChange={(e) => setSortMode(e.target.value as SortMode)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm bg-white text-gray-900 focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none"
              >
                <option value="sku">SKU (A–Z)</option>
                <option value="courier">Courier Partner (A–Z)</option>
                <option value="original">Keep Original Order</option>
              </select>
            </div>

            <div className="space-y-3 pt-1">
              <label className="flex items-center gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={cropInvoice}
                  onChange={(e) => setCropInvoice(e.target.checked)}
                  className="w-4 h-4 rounded border-gray-300 text-orange-600 focus:ring-orange-500"
                />
                <span className="text-sm text-gray-700">Automatically crop bottom Tax Invoice</span>
              </label>

              <label className="flex items-center gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={printSkuFooter}
                  onChange={(e) => setPrintSkuFooter(e.target.checked)}
                  className="w-4 h-4 rounded border-gray-300 text-orange-600 focus:ring-orange-500"
                />
                <span className="text-sm text-gray-700">Print bold SKU, Size &amp; Qty under label</span>
              </label>
            </div>

            <button
              type="button"
              disabled={isProcessing || files.length === 0}
              onClick={handleProcess}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-orange-600 hover:bg-orange-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-semibold text-sm transition-colors cursor-pointer"
            >
              {isProcessing ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Processing Labels...
                </>
              ) : (
                <>
                  <Download className="w-4 h-4" />
                  Crop, Sort &amp; Download PDF
                </>
              )}
            </button>

            <div className="flex items-center gap-2 text-xs text-gray-500">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Labels never leave your browser. No signup or watermarks.</span>
            </div>
          </div>
        </div>

        <EcommerceToolGuide
          howItWorksTitle="How Label Crop & Sort Works"
          steps={[
            {
              title: 'Drop Your Label PDFs',
              description:
                'Upload one or more Sub Order Labels PDFs from your Meesho supplier panel — merging multiple shops in one run works out of the box.',
            },
            {
              title: 'Choose Sort & Thermal Size',
              description:
                'Sort labels by SKU or Courier Partner, choose 4×6, 3×5, or 5×5 inch thermal paper, and toggle bold SKU/Size/Qty footer text.',
            },
            {
              title: 'Download Print-Ready PDF',
              description:
                'Get one clean, cropped, and sorted PDF instantly. Print at 100% (Actual Size) instead of Fit to Page.',
            },
          ]}
          tipsTitle="Label Printing & Packing Tips"
          tips={[
            'Always print thermal labels at 100% / Actual Size so barcodes remain sharp and scannable.',
            'Sorting by SKU lets your packing team pick and pack identical products in batches without jumping between racks.',
            'Cropping out the tax invoice saves thermal paper and keeps packing fast.',
            'All PDF parsing and rebuilding happens locally in your browser — customer addresses never touch a server.',
          ]}
          faqs={[
            {
              question: 'What does the Label Crop & Sort tool do?',
              answer:
                'It takes your Sub Order Labels PDF, removes the bottom tax-invoice half, sorts all labels by SKU or courier partner, merges multiple shop PDFs into one file, and optionally prints SKU, Size, and Qty in bold at the bottom.',
            },
            {
              question: 'Are my shipping labels uploaded to a server?',
              answer:
                'No. Every PDF is read, cropped, sorted, and rebuilt inside your browser using client-side JavaScript.',
            },
            {
              question: 'Which thermal label sizes are supported?',
              answer:
                'You can output 4×6 in, 3×5 in, 5×5 in thermal sizes, or Auto to keep the original cropped dimensions.',
            },
          ]}
          relatedTools={[
            {
              name: 'E-Commerce Profit Planner',
              href: '/tools/ecommerce-profit-planner',
              description: 'Plan bundle inventory, dispatch capital, and operating profit.',
            },
            {
              name: 'Price & Profit Calculator',
              href: '/tools/price-profit-calculator',
              description: 'Calculate real profit after returns, GST & RTO.',
            },
            {
              name: 'Meesho QR Labels',
              href: '/tools/meesho-qr-labels',
              description: 'Embed your Meesho shop QR code on every label.',
            },
            {
              name: 'PDF Crop',
              href: '/tools/pdf-crop',
              description: 'Draw a rectangle to batch crop multi-page PDFs.',
            },
            {
              name: 'PDF Layout',
              href: '/tools/pdf-layout',
              description: 'Combine 2, 4, 6, or 8 labels onto one A4 sheet.',
            },
          ]}
        />
      </div>
    </div>
  );
}
