'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  QrCode,
  ChevronRight,
  Plus,
  Trash2,
  Download,
  Loader2,
  ShieldCheck,
  Store,
} from 'lucide-react';
import QRCode from 'qrcode';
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

interface ShopBatch {
  id: string;
  shopName: string;
  shopUrl: string;
  files: File[];
}

type SortMode = 'original' | 'sku' | 'courier';

export function MeeshoQrLabelsTool() {
  const [shops, setShops] = useState<ShopBatch[]>([
    { id: 'shop-1', shopName: 'Shop 1', shopUrl: '', files: [] },
  ]);
  const [ctaText, setCtaText] = useState<string>('Scan to Follow & Review');
  const [thermalSize, setThermalSize] = useState<ThermalSizeKey>('4x6');
  const [sortMode, setSortMode] = useState<SortMode>('sku');
  const [cropInvoice, setCropInvoice] = useState<boolean>(true);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);

  const addShop = () => {
    setShops((prev) => [
      ...prev,
      { id: `shop-${Date.now()}`, shopName: `Shop ${prev.length + 1}`, shopUrl: '', files: [] },
    ]);
  };

  const removeShop = (id: string) => {
    if (shops.length <= 1) return;
    setShops((prev) => prev.filter((s) => s.id !== id));
  };

  const updateShopUrl = (id: string, shopUrl: string) => {
    setShops((prev) => prev.map((s) => (s.id === id ? { ...s, shopUrl } : s)));
  };

  const updateShopFiles = (id: string, fileList: FileList | null) => {
    if (!fileList) return;
    const valid = Array.from(fileList).filter(
      (f) => f.type === 'application/pdf' || f.name.toLowerCase().endsWith('.pdf')
    );
    if (valid.length === 0) {
      toast.error('Please select valid PDF files.');
      return;
    }
    setShops((prev) =>
      prev.map((s) => (s.id === id ? { ...s, files: [...s.files, ...valid] } : s))
    );
  };

  const handleGenerate = async () => {
    const activeShops = shops.filter((s) => s.files.length > 0);
    if (activeShops.length === 0) {
      toast.error('Upload at least one label PDF for a shop.');
      return;
    }
    const missingUrl = activeShops.find((s) => !s.shopUrl.trim());
    if (missingUrl) {
      toast.error(`Please paste the Meesho shop link for ${missingUrl.shopName}.`);
      return;
    }

    setIsProcessing(true);
    try {
      interface QrLabelEntry {
        docIdx: number;
        pageIdx: number;
        shopUrl: string;
        sku: string;
        courier: string;
        invoiceCutY: number | null;
      }

      const loadedDocs: PDFDocument[] = [];
      const entries: QrLabelEntry[] = [];

      for (const shop of activeShops) {
        for (const file of shop.files) {
          const buffer = await file.arrayBuffer();
          const [pdfDoc, metas] = await Promise.all([
            PDFDocument.load(buffer),
            extractPagesMetadata(buffer),
          ]);
          const docIdx = loadedDocs.length;
          loadedDocs.push(pdfDoc);

          for (let pIdx = 0; pIdx < pdfDoc.getPageCount(); pIdx++) {
            const meta = metas[pIdx];
            entries.push({
              docIdx,
              pageIdx: pIdx,
              shopUrl: shop.shopUrl.trim(),
              sku: meta?.sku || 'UNKNOWN-SKU',
              courier: meta?.courier || 'Other',
              invoiceCutY: meta?.invoiceCutY ?? null,
            });
          }
        }
      }

      if (sortMode === 'sku') {
        entries.sort((a, b) => a.sku.localeCompare(b.sku, undefined, { numeric: true }));
      } else if (sortMode === 'courier') {
        entries.sort((a, b) => a.courier.localeCompare(b.courier) || a.sku.localeCompare(b.sku));
      }

      const outDoc = await PDFDocument.create();
      const boldFont = await outDoc.embedFont(StandardFonts.HelveticaBold);

      // Cache embedded QR images per unique URL
      const qrImageCache = new Map<string, Awaited<ReturnType<PDFDocument['embedPng']>>>();

      for (const entry of entries) {
        if (!qrImageCache.has(entry.shopUrl)) {
          const dataUrl = await QRCode.toDataURL(entry.shopUrl, {
            width: 220,
            margin: 1,
            color: { dark: '#000000', light: '#FFFFFF' },
          });
          const pngBytes = await fetch(dataUrl).then((r) => r.arrayBuffer());
          qrImageCache.set(entry.shopUrl, await outDoc.embedPng(pngBytes));
        }
        const qrImage = qrImageCache.get(entry.shopUrl)!;

        const srcPage = loadedDocs[entry.docIdx].getPage(entry.pageIdx);
        const { width: srcW, height: srcH } = srcPage.getSize();
        const cutY = cropInvoice
          ? entry.invoiceCutY !== null && entry.invoiceCutY > 40 && entry.invoiceCutY < srcH - 60
            ? entry.invoiceCutY
            : srcH * 0.44
          : 0;
        const cropH = Math.max(80, srcH - cutY);

        const embeddedPage = await outDoc.embedPage(srcPage, {
          left: 0,
          bottom: cutY,
          right: srcW,
          top: srcH,
        });

        const qrStripH = 62;
        const targetDims =
          thermalSize === 'auto'
            ? { width: srcW, height: cropH + qrStripH }
            : THERMAL_SIZES[thermalSize];

        const page = outDoc.addPage([targetDims.width, targetDims.height]);
        const availH = targetDims.height - qrStripH;
        const scale = Math.min(targetDims.width / srcW, availH / cropH);
        const drawW = srcW * scale;
        const drawH = cropH * scale;

        page.drawPage(embeddedPage, {
          x: (targetDims.width - drawW) / 2,
          y: qrStripH + (availH - drawH) / 2,
          width: drawW,
          height: drawH,
        });

        // Draw bottom QR strip
        page.drawRectangle({
          x: 0,
          y: 0,
          width: targetDims.width,
          height: qrStripH,
          color: rgb(1, 1, 1),
        });

        const qrSize = 50;
        page.drawImage(qrImage, {
          x: 10,
          y: 6,
          width: qrSize,
          height: qrSize,
        });

        page.drawText((ctaText || 'Scan to Follow & Review').slice(0, 40), {
          x: 70,
          y: 35,
          size: 10,
          font: boldFont,
          color: rgb(0, 0, 0),
        });
        page.drawText(`SKU: ${entry.sku}`.slice(0, 42), {
          x: 70,
          y: 18,
          size: 8.5,
          font: boldFont,
          color: rgb(0.25, 0.25, 0.25),
        });
      }

      const bytes = await outDoc.save();
      downloadPdfBytes(bytes, `meesho_qr_labels_${Date.now()}.pdf`);
      trackToolUse('meesho_qr_labels', 'ecommerce-tools');
      trackDownload('meesho_qr_labels');
      toast.success(`Generated ${entries.length} QR-enabled labels!`);
    } catch (err) {
      console.error(err);
      toast.error('Failed to generate QR labels. Check your PDF files and try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  const totalFiles = shops.reduce((acc, s) => acc + s.files.length, 0);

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
          <span className="text-gray-900 font-medium">Meesho QR Labels</span>
        </nav>

        <div className="mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-50 text-orange-700 text-xs font-semibold mb-3 border border-orange-200">
            <QrCode className="w-3.5 h-3.5" />
            <span>New · Multi-Shop Support</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">
            Meesho Shop QR Shipping Labels
          </h1>
          <p className="mt-2 text-base text-gray-600 max-w-2xl">
            Paste your Meesho shop link so every shipping label gets a scannable QR code for customers to follow and
            review your store. Crops invoices, sorts by SKU or courier, and merges multiple shops.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 space-y-4">
            {shops.map((shop, idx) => (
              <div key={shop.id} className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Store className="w-4 h-4 text-orange-600" />
                    <h2 className="text-base font-semibold text-gray-900">{shop.shopName}</h2>
                  </div>
                  {shops.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeShop(shop.id)}
                      aria-label={`Remove ${shop.shopName}`}
                      className="text-gray-400 hover:text-rose-600 p-1 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>

                <div>
                  <label htmlFor={`shop-url-${idx}`} className="block text-xs font-medium text-gray-700 mb-1">
                    Meesho Shop Link
                  </label>
                  <input
                    id={`shop-url-${idx}`}
                    type="url"
                    placeholder="https://www.meesho.com/your-shop-name"
                    value={shop.shopUrl}
                    onChange={(e) => updateShopUrl(shop.id, e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl border border-gray-300 text-sm text-gray-900 focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none"
                  />
                </div>

                <div>
                  <label htmlFor={`shop-files-${idx}`} className="block text-xs font-medium text-gray-700 mb-1">
                    Label PDF(s) for {shop.shopName}
                  </label>
                  <input
                    id={`shop-files-${idx}`}
                    type="file"
                    accept=".pdf,application/pdf"
                    multiple
                    onChange={(e) => updateShopFiles(shop.id, e.target.files)}
                    className="block w-full text-sm text-gray-600 file:mr-3 file:py-2 file:px-3.5 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-orange-50 file:text-orange-700 hover:file:bg-orange-100 cursor-pointer"
                  />
                  {shop.files.length > 0 && (
                    <p className="text-xs text-emerald-700 mt-1.5 font-medium">
                      {shop.files.length} PDF file{shop.files.length > 1 ? 's' : ''} attached
                    </p>
                  )}
                </div>
              </div>
            ))}

            <button
              type="button"
              onClick={addShop}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-gray-300 bg-white hover:bg-gray-50 text-sm font-medium text-gray-700 transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              Add Another Shop
            </button>
          </div>

          <div className="lg:col-span-5 bg-white rounded-2xl border border-gray-200 p-6 shadow-sm space-y-5 h-fit">
            <h2 className="text-lg font-semibold text-gray-900">QR &amp; Label Settings</h2>

            <div>
              <label htmlFor="cta-text" className="block text-sm font-medium text-gray-700 mb-1.5">
                Text Beside QR Code
              </label>
              <input
                id="cta-text"
                type="text"
                value={ctaText}
                onChange={(e) => setCtaText(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm text-gray-900 focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none"
              />
            </div>

            <div>
              <label htmlFor="qr-thermal-size" className="block text-sm font-medium text-gray-700 mb-1.5">
                Thermal Paper Size
              </label>
              <select
                id="qr-thermal-size"
                value={thermalSize}
                onChange={(e) => setThermalSize(e.target.value as ThermalSizeKey)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm bg-white text-gray-900 focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none"
              >
                <option value="4x6">4×6 in (Standard Thermal)</option>
                <option value="3x5">3×5 in (Compact Thermal)</option>
                <option value="5x5">5×5 in (Square Thermal)</option>
                <option value="auto">Auto (Keep Cropped Width)</option>
              </select>
            </div>

            <div>
              <label htmlFor="qr-sort-mode" className="block text-sm font-medium text-gray-700 mb-1.5">
                Sort Labels By
              </label>
              <select
                id="qr-sort-mode"
                value={sortMode}
                onChange={(e) => setSortMode(e.target.value as SortMode)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm bg-white text-gray-900 focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none"
              >
                <option value="sku">SKU (A–Z)</option>
                <option value="courier">Courier Partner (A–Z)</option>
                <option value="original">Original Order</option>
              </select>
            </div>

            <label className="flex items-center gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={cropInvoice}
                onChange={(e) => setCropInvoice(e.target.checked)}
                className="w-4 h-4 rounded border-gray-300 text-orange-600 focus:ring-orange-500"
              />
              <span className="text-sm text-gray-700">Crop Tax Invoice before adding QR</span>
            </label>

            <button
              type="button"
              disabled={isProcessing || totalFiles === 0}
              onClick={handleGenerate}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-orange-600 hover:bg-orange-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-semibold text-sm transition-colors cursor-pointer"
            >
              {isProcessing ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Generating QR Labels...
                </>
              ) : (
                <>
                  <Download className="w-4 h-4" />
                  Generate &amp; Download PDF
                </>
              )}
            </button>

            <div className="flex items-center gap-2 text-xs text-gray-500">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Labels never leave your browser. Zero uploads, zero watermarks.</span>
            </div>
          </div>
        </div>

        <EcommerceToolGuide
          howItWorksTitle="How to Add Your Shop QR to Every Label"
          steps={[
            {
              title: 'Paste Your Shop Link',
              description:
                'Copy your Meesho shop URL and paste it in. Running multiple stores? Click Add Another Shop to include all of them.',
            },
            {
              title: 'Attach Label PDFs',
              description:
                'Upload the Sub Order Labels PDF for each shop. Each label automatically receives the QR code of its matching shop.',
            },
            {
              title: 'Download & Print at 100%',
              description:
                'Your labels are cropped, sorted by SKU or courier, merged, and stamped with your QR footer band ready for printing.',
            },
          ]}
          tipsTitle="Why Add a Shop QR Code to Shipping Labels?"
          tips={[
            'The QR sits in a dedicated footer band below the label so the courier barcode and customer address are never covered.',
            'Customers can scan the QR in one tap to follow your shop, browse your catalog, and leave product reviews.',
            'Supports multiple Meesho shops in a single batch run.',
            'Zero server uploads — customer names and addresses stay 100% private in your browser.',
          ]}
          faqs={[
            {
              question: 'What happens when a customer scans the QR code?',
              answer:
                'Scanning opens your pasted Meesho shop URL directly so customers can follow your store, view more products, and leave reviews.',
            },
            {
              question: 'Will the QR code cover the shipping barcode or address?',
              answer:
                'No. The QR code and CTA text are placed inside a clean white footer band underneath the cropped shipping label.',
            },
            {
              question: 'Can I process labels from several shops together?',
              answer:
                'Yes. Click "Add Another Shop" to pair each shop link with its own label PDFs and merge everything into one sorted PDF.',
            },
          ]}
          relatedTools={[
            {
              name: 'Label Crop & Sort',
              href: '/tools/label-crop-sort',
              description: 'Crop invoices, sort by SKU/courier, and print bold SKU/Qty.',
            },
            {
              name: 'Price & Profit Calculator',
              href: '/tools/price-profit-calculator',
              description: 'Calculate real profit after returns, GST & RTO.',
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
