import JsBarcode from 'jsbarcode';

export function downloadCSV(filename: string, headers: string[], rows: (string | number)[][]) {
  const escapeCell = (val: string | number) => {
    const str = String(val ?? '');
    if (str.includes(',') || str.includes('"') || str.includes('\n')) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  };
  const csvLines = [
    headers.map(escapeCell).join(','),
    ...rows.map((row) => row.map(escapeCell).join(',')),
  ];
  const blob = new Blob([csvLines.join('\n')], { type: 'text/csv;charset=utf-8;' });
  triggerBrowserDownload(blob, filename.endsWith('.csv') ? filename : `${filename}.csv`);
}

export function downloadTXT(filename: string, content: string) {
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8;' });
  triggerBrowserDownload(blob, filename.endsWith('.txt') ? filename : `${filename}.txt`);
}

export function triggerBrowserDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function generateBarcodeDataUrl(code: string): string {
  try {
    const canvas = document.createElement('canvas');
    JsBarcode(canvas, code || 'X001SELLERKIT', {
      format: 'CODE128',
      width: 1.6,
      height: 36,
      displayValue: true,
      fontSize: 11,
      margin: 4,
      background: '#ffffff',
      lineColor: '#0f172a',
    });
    return canvas.toDataURL('image/png');
  } catch {
    return '';
  }
}

export async function generateDemoShippingSheetPdfBytes(): Promise<Uint8Array> {
  const { PDFDocument, StandardFonts, rgb } = await import('pdf-lib');
  const pdfDoc = await PDFDocument.create();
  // Standard 8.5 x 11 inch Letter page in points (612 x 792)
  const page = pdfDoc.addPage([612, 792]);
  const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  const fontRegular = await pdfDoc.embedFont(StandardFonts.Helvetica);

  // Draw a 4x6 shipping label in top-left quadrant (288 x 432 pt)
  const labelX = 24;
  const labelY = 792 - 432 - 24;
  page.drawRectangle({
    x: labelX,
    y: labelY,
    width: 288,
    height: 432,
    borderColor: rgb(0.06, 0.09, 0.16),
    borderWidth: 2,
  });

  page.drawText('PRIORITY MAIL 2-DAY', {
    x: labelX + 16,
    y: labelY + 398,
    size: 16,
    font: fontBold,
    color: rgb(0.06, 0.09, 0.16),
  });

  page.drawText('FROM: SELLERSKIT FULFILLMENT WAREHOUSE', {
    x: labelX + 16,
    y: labelY + 372,
    size: 8.5,
    font: fontRegular,
    color: rgb(0.28, 0.33, 0.41),
  });
  page.drawText('742 COMMERCE BLVD STE 200, AUSTIN TX 78701', {
    x: labelX + 16,
    y: labelY + 360,
    size: 8.5,
    font: fontRegular,
    color: rgb(0.28, 0.33, 0.41),
  });

  page.drawText('SHIP TO:', {
    x: labelX + 16,
    y: labelY + 320,
    size: 10,
    font: fontBold,
    color: rgb(0.06, 0.09, 0.16),
  });
  page.drawText('ALEXANDER MERCER', {
    x: labelX + 16,
    y: labelY + 302,
    size: 13,
    font: fontBold,
    color: rgb(0.06, 0.09, 0.16),
  });
  page.drawText('1480 MARKET STREET APT 402', {
    x: labelX + 16,
    y: labelY + 286,
    size: 11,
    font: fontRegular,
    color: rgb(0.06, 0.09, 0.16),
  });
  page.drawText('SAN FRANCISCO CA 94102-5312', {
    x: labelX + 16,
    y: labelY + 270,
    size: 12,
    font: fontBold,
    color: rgb(0.06, 0.09, 0.16),
  });

  for (let i = 0; i < 42; i++) {
    const barW = i % 3 === 0 ? 3.5 : 1.5;
    page.drawRectangle({
      x: labelX + 24 + i * 5.6,
      y: labelY + 110,
      width: barW,
      height: 64,
      color: rgb(0.06, 0.09, 0.16),
    });
  }
  page.drawText('USPS TRACKING # 9405 5118 9956 2841 7721 09', {
    x: labelX + 24,
    y: labelY + 90,
    size: 9.5,
    font: fontBold,
    color: rgb(0.06, 0.09, 0.16),
  });
  page.drawText('WT: 1.4 LB   ZONE: 6   4x6 THERMAL READY', {
    x: labelX + 24,
    y: labelY + 32,
    size: 8.5,
    font: fontRegular,
    color: rgb(0.28, 0.33, 0.41),
  });

  return pdfDoc.save();
}

export interface CropRegionPct {
  xPct: number;
  yPct: number;
  widthPct: number;
  heightPct: number;
}

export async function exportCropped4x6LabelPdf(
  sourcePdfBytes: Uint8Array | null,
  region: CropRegionPct,
  filename = 'sellerskit-4x6-thermal-label.pdf'
) {
  const { PDFDocument } = await import('pdf-lib');
  const bytes = sourcePdfBytes || (await generateDemoShippingSheetPdfBytes());
  const srcDoc = await PDFDocument.load(bytes);
  const outDoc = await PDFDocument.create();

  const srcPages = srcDoc.getPages();
  const firstPage = srcPages[0];
  const { width, height } = firstPage.getSize();

  const cropX = (region.xPct / 100) * width;
  const cropW = (region.widthPct / 100) * width;
  const cropH = (region.heightPct / 100) * height;
  const cropY = height - ((region.yPct + region.heightPct) / 100) * height;

  const [embeddedPage] = await outDoc.embedPages([firstPage], [
    {
      left: Math.max(0, cropX),
      bottom: Math.max(0, cropY),
      right: Math.min(width, cropX + cropW),
      top: Math.min(height, cropY + cropH),
    },
  ]);

  const outPage = outDoc.addPage([288, 432]);
  outPage.drawPage(embeddedPage, {
    x: 0,
    y: 0,
    width: 288,
    height: 432,
  });

  const saved = await outDoc.save();
  const blob = new Blob([new Uint8Array(saved)], { type: 'application/pdf' });
  triggerBrowserDownload(blob, filename);
}

export async function exportFnsku30UpPdf(
  items: { fnsku: string; title: string; condition: string }[],
  filename = 'sellerskit-fnsku-30-up-sheet.pdf'
) {
  const { jsPDF } = await import('jspdf');
  const doc = new jsPDF({ unit: 'pt', format: 'letter' });
  const colWidth = 189;
  const rowHeight = 72;
  const marginX = 14;
  const marginY = 36;
  const gapX = 9;

  const labels = items.slice(0, 30);
  labels.forEach((item, idx) => {
    const col = idx % 3;
    const row = Math.floor(idx / 3);
    const x = marginX + col * (colWidth + gapX);
    const y = marginY + row * rowHeight;

    doc.setDrawColor(226, 232, 240);
    doc.rect(x, y, colWidth, rowHeight - 3, 'S');

    const barcodeUrl = generateBarcodeDataUrl(item.fnsku);
    if (barcodeUrl) {
      doc.addImage(barcodeUrl, 'PNG', x + 12, y + 4, colWidth - 24, 38);
    } else {
      doc.setFont('courier', 'bold');
      doc.setFontSize(10);
      doc.text(item.fnsku, x + 16, y + 24);
    }

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    const truncatedTitle =
      item.title.length > 36 ? `${item.title.slice(0, 34)}...` : item.title;
    doc.text(truncatedTitle, x + 12, y + 52);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7);
    doc.text(item.condition || 'New', x + 12, y + 63);
  });

  doc.save(filename);
}

export async function exportAvery5160AddressPdf(
  addresses: { name: string; street: string; cityStateZip: string; country: string }[],
  filename = 'sellerskit-avery-5160-addresses.pdf'
) {
  const { jsPDF } = await import('jspdf');
  const doc = new jsPDF({ unit: 'pt', format: 'letter' });
  const colWidth = 189;
  const rowHeight = 72;
  const marginX = 14;
  const marginY = 36;
  const gapX = 9;

  addresses.slice(0, 30).forEach((addr, idx) => {
    const col = idx % 3;
    const row = Math.floor(idx / 3);
    const x = marginX + col * (colWidth + gapX);
    const y = marginY + row * rowHeight;

    doc.setDrawColor(226, 232, 240);
    doc.rect(x, y, colWidth, rowHeight - 3, 'S');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.text(addr.name.slice(0, 28), x + 12, y + 20);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.text(addr.street.slice(0, 32), x + 12, y + 34);
    doc.text(addr.cityStateZip.slice(0, 32), x + 12, y + 47);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.text((addr.country || 'USA').toUpperCase(), x + 12, y + 60);
  });

  doc.save(filename);
}

export interface InvoiceSlipData {
  sellerName: string;
  sellerAddress: string;
  buyerName: string;
  buyerAddress: string;
  orderNumber: string;
  orderDate: string;
  taxRatePct: number;
  discountDollars: number;
  notes: string;
  items: { title: string; sku: string; qty: number; unitPrice: number }[];
}

export async function exportInvoicePackingSlipPdf(
  data: InvoiceSlipData,
  filename = 'sellerskit-invoice-packing-slip.pdf'
) {
  const { jsPDF } = await import('jspdf');
  const doc = new jsPDF({ unit: 'pt', format: 'letter' });

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(18);
  doc.setTextColor(15, 23, 42);
  doc.text(data.sellerName || 'Seller Store', 44, 56);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(71, 85, 105);
  doc.text(data.sellerAddress || '', 44, 74);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.setTextColor(15, 23, 42);
  doc.text('INVOICE & PACKING SLIP', 380, 56);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.text(`Order #: ${data.orderNumber}`, 380, 74);
  doc.text(`Date: ${data.orderDate}`, 380, 88);

  doc.setDrawColor(226, 232, 240);
  doc.line(44, 106, 568, 106);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.text('SHIP TO:', 44, 128);
  doc.setFont('helvetica', 'bold');
  doc.text(data.buyerName, 44, 144);
  doc.setFont('helvetica', 'normal');
  doc.text(data.buyerAddress, 44, 158);

  let y = 198;
  doc.setFillColor(248, 250, 252);
  doc.rect(44, y - 14, 524, 22, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.text('Item Description', 52, y);
  doc.text('SKU', 290, y);
  doc.text('Qty', 395, y);
  doc.text('Unit Price', 445, y);
  doc.text('Line Total', 515, y);

  y += 22;
  let subtotal = 0;
  doc.setFont('helvetica', 'normal');
  data.items.forEach((item) => {
    const lineTotal = item.qty * item.unitPrice;
    subtotal += lineTotal;
    doc.text(item.title.slice(0, 42), 52, y);
    doc.text(item.sku, 290, y);
    doc.text(String(item.qty), 395, y);
    doc.text(`$${item.unitPrice.toFixed(2)}`, 445, y);
    doc.text(`$${lineTotal.toFixed(2)}`, 515, y);
    doc.line(44, y + 8, 568, y + 8);
    y += 24;
  });

  const taxable = Math.max(0, subtotal - data.discountDollars);
  const taxDollars = taxable * (data.taxRatePct / 100);
  const grandTotal = taxable + taxDollars;

  y += 14;
  doc.setFont('helvetica', 'normal');
  doc.text(`Subtotal: $${subtotal.toFixed(2)}`, 445, y);
  y += 16;
  doc.text(`Discount: -$${data.discountDollars.toFixed(2)}`, 445, y);
  y += 16;
  doc.text(`Tax (${data.taxRatePct}%): $${taxDollars.toFixed(2)}`, 445, y);
  y += 20;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.text(`Total: $${grandTotal.toFixed(2)}`, 445, y);

  if (data.notes) {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(71, 85, 105);
    doc.text(`Notes: ${data.notes}`, 44, y + 36);
  }

  doc.save(filename);
}

export interface ImageRenameItem {
  originalName: string;
  newName: string;
  width: number;
  height: number;
  dataUrl: string;
}

export async function createSampleProductImages(): Promise<ImageRenameItem[]> {
  const specs = [
    { label: 'Front Studio View', bg: '#0F172A', accent: '#10B981', orig: 'DSC_9841_RAW_EXIF.jpg' },
    { label: 'Side Angle Detail', bg: '#1E293B', accent: '#3B82F6', orig: 'IMG_4412_IPHONE_GPS.jpg' },
    { label: 'Packaging Flatlay', bg: '#334155', accent: '#F59E0B', orig: 'PHOTO_2026_CAMERA.png' },
  ];

  return specs.map((spec, idx) => {
    const canvas = document.createElement('canvas');
    canvas.width = 800;
    canvas.height = 800;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.fillStyle = spec.bg;
      ctx.fillRect(0, 0, 800, 800);
      ctx.fillStyle = spec.accent;
      ctx.fillRect(140, 140, 520, 520);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 34px sans-serif';
      ctx.fillText(`SELLERSKIT SAMPLE #${idx + 1}`, 185, 390);
      ctx.font = '24px sans-serif';
      ctx.fillText(spec.label, 250, 440);
    }
    return {
      originalName: spec.orig,
      newName: `sku-item-0${idx + 1}.jpg`,
      width: 800,
      height: 800,
      dataUrl: canvas.toDataURL('image/jpeg', 0.92),
    };
  });
}

export async function stripExifAndDownloadZip(
  items: ImageRenameItem[],
  zipFilename = 'sellerskit-clean-product-images.zip'
) {
  const { default: JSZip } = await import('jszip');
  const zip = new JSZip();
  for (const item of items) {
    const base64Data = item.dataUrl.split(',')[1] || '';
    zip.file(item.newName, base64Data, { base64: true });
  }
  const blob = await zip.generateAsync({ type: 'blob' });
  triggerBrowserDownload(blob, zipFilename);
}
