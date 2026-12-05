'use client';

export const PT_PER_INCH = 72;
export const PT_PER_MM = 72 / 25.4;

export const THERMAL_SIZES = {
  '4x6': { label: '4×6 in (101×152 mm)', width: 4 * PT_PER_INCH, height: 6 * PT_PER_INCH },
  '3x5': { label: '3×5 in (76×127 mm)', width: 3 * PT_PER_INCH, height: 5 * PT_PER_INCH },
  '5x5': { label: '5×5 in (127×127 mm)', width: 5 * PT_PER_INCH, height: 5 * PT_PER_INCH },
} as const;

export const SHEET_SIZES = {
  A4: { label: 'A4 (210×297 mm)', width: 595.28, height: 841.89 },
  Letter: { label: 'Letter (8.5×11 in)', width: 612, height: 792 },
} as const;

export type ThermalSizeKey = keyof typeof THERMAL_SIZES | 'auto';
export type SheetSizeKey = keyof typeof SHEET_SIZES;

export interface ParsedLabelMeta {
  sku: string;
  courier: string;
  size: string;
  qty: string;
  invoiceCutY: number | null; // PDF coordinate from bottom where "Tax Invoice" starts
  rawText: string;
}

export async function getPdfJs() {
  const pdfjsLib = await import('pdfjs-dist');
  pdfjsLib.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.mjs';
  return pdfjsLib;
}

export function downloadPdfBytes(bytes: Uint8Array, filename: string) {
  const copy = new Uint8Array(bytes.byteLength);
  copy.set(bytes);
  const blob = new Blob([copy], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

/**
 * Extracts SKU, Courier, Size, Qty, and the Y-coordinate of "Tax Invoice"
 * from a shipping label page using pdfjs-dist text items.
 */
export async function extractPagesMetadata(
  pdfBytes: ArrayBuffer
): Promise<ParsedLabelMeta[]> {
  const pdfjsLib = await getPdfJs();
  const loadingTask = pdfjsLib.getDocument({ data: new Uint8Array(pdfBytes.slice(0)) });
  const pdfDoc = await loadingTask.promise;
  const results: ParsedLabelMeta[] = [];

  for (let i = 1; i <= pdfDoc.numPages; i++) {
    const page = await pdfDoc.getPage(i);
    const textContent = await page.getTextContent();
    let invoiceCutY: number | null = null;
    const chunks: string[] = [];

    for (const item of textContent.items) {
      if (!('str' in item)) continue;
      const str = item.str.trim();
      if (!str) continue;
      chunks.push(str);

      if (/tax\s*invoice/i.test(str) && 'transform' in item && Array.isArray(item.transform)) {
        const y = Number(item.transform[5]);
        if (Number.isFinite(y) && (invoiceCutY === null || y > invoiceCutY)) {
          invoiceCutY = y + 12; // small buffer above "Tax Invoice" heading
        }
      }
    }

    const rawText = chunks.join(' ');
    results.push({
      ...parseMeeshoFields(rawText),
      invoiceCutY,
      rawText,
    });
  }

  await pdfDoc.cleanup();
  return results;
}

function parseMeeshoFields(text: string): Omit<ParsedLabelMeta, 'invoiceCutY' | 'rawText'> {
  // SKU pattern (e.g., "SKU: ABC-123" or "SKU ID: ...")
  const skuMatch =
    text.match(/SKU(?:\s*ID)?\s*[:\-]?\s*([A-Za-z0-9._\-\/]+)/i) ||
    text.match(/Product\s*Details[\s\S]{0,40}?([A-Z0-9][A-Z0-9\-_]{2,})/);
  const sku = skuMatch ? skuMatch[1].trim() : 'UNKNOWN-SKU';

  // Courier detection for common Indian e-commerce couriers
  const courierPatterns = [
    /Delhivery/i,
    /Shadowfax/i,
    /Xpressbees/i,
    /Ecom\s*Express/i,
    /Valmo/i,
    /Blue\s*Dart/i,
    /DTDC/i,
    /Ekart/i,
    /Pocket\s*Ship/i,
  ];
  let courier = 'Other';
  for (const rx of courierPatterns) {
    const m = text.match(rx);
    if (m) {
      courier = m[0].replace(/\s+/g, ' ').trim();
      break;
    }
  }

  // Size detection
  const sizeMatch = text.match(/Size\s*[:\-]?\s*([A-Za-z0-9.\-\/ ]{1,16}?)(?=\s+(?:Qty|Quantity|Color|Order|SKU|$))/i);
  const size = sizeMatch ? sizeMatch[1].trim() : 'Free';

  // Quantity detection
  const qtyMatch = text.match(/(?:Qty|Quantity)\s*[:\-]?\s*(\d+)/i);
  const qty = qtyMatch ? qtyMatch[1].trim() : '1';

  return { sku, courier, size, qty };
}
