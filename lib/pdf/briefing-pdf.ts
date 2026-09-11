import { PDFDocument, rgb, StandardFonts, type PDFPage, type PDFFont } from "pdf-lib";
import type { BriefingContent } from "@/lib/gemini";

const MARGIN = 56;
const PAGE_SIZE: [number, number] = [595.28, 841.89]; // A4

function wrapText(text: string, font: PDFFont, size: number, maxWidth: number): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = "";

  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (font.widthOfTextAtSize(test, size) > maxWidth && current) {
      lines.push(current);
      current = word;
    } else {
      current = test;
    }
  }
  if (current) lines.push(current);
  return lines;
}

export async function renderBriefingPdf(
  content: BriefingContent,
  meta: { clientName: string; company: string; date: string }
): Promise<Uint8Array> {
  const pdf = await PDFDocument.create();
  const font = await pdf.embedFont(StandardFonts.Helvetica);
  const bold = await pdf.embedFont(StandardFonts.HelveticaBold);

  const accent = rgb(0.29, 0.27, 0.9); // electric-blue aproximado
  const dark = rgb(0.05, 0.05, 0.08);
  const gray = rgb(0.4, 0.4, 0.45);

  let page = pdf.addPage(PAGE_SIZE);
  let y = PAGE_SIZE[1] - MARGIN;
  const maxWidth = PAGE_SIZE[0] - MARGIN * 2;

  const ensureSpace = (needed: number) => {
    if (y - needed < MARGIN) {
      page = pdf.addPage(PAGE_SIZE);
      y = PAGE_SIZE[1] - MARGIN;
    }
  };

  const drawHeading = (text: string, size = 18) => {
    ensureSpace(size + 16);
    page.drawText(text, { x: MARGIN, y, size, font: bold, color: dark });
    y -= size + 12;
  };

  const drawParagraph = (text: string, size = 10.5, color = gray) => {
    const lines = wrapText(text, font, size, maxWidth);
    for (const line of lines) {
      ensureSpace(size + 6);
      page.drawText(line, { x: MARGIN, y, size, font, color });
      y -= size + 6;
    }
    y -= 6;
  };

  // --- Portada ---
  page.drawRectangle({ x: 0, y: PAGE_SIZE[1] - 120, width: PAGE_SIZE[0], height: 120, color: accent });
  page.drawText("Briefing de Proyecto", {
    x: MARGIN,
    y: PAGE_SIZE[1] - 70,
    size: 26,
    font: bold,
    color: rgb(1, 1, 1),
  });
  page.drawText("Victor Wendehake · Consultoría Digital", {
    x: MARGIN,
    y: PAGE_SIZE[1] - 95,
    size: 11,
    font,
    color: rgb(1, 1, 1),
  });
  y = PAGE_SIZE[1] - 160;

  drawParagraph(`Preparado para: ${meta.clientName} — ${meta.company}`, 11, dark);
  drawParagraph(`Fecha: ${meta.date}`, 10, gray);
  y -= 6;

  drawHeading("Resumen ejecutivo");
  drawParagraph(content.resumen_ejecutivo);

  drawHeading("Diagnóstico");
  drawParagraph(content.diagnostico);

  drawHeading("Bloques de trabajo propuestos");
  content.bloques.forEach((block, i) => {
    ensureSpace(30);
    page.drawText(`${i + 1}. ${block.titulo}`, { x: MARGIN, y, size: 13, font: bold, color: dark });
    y -= 18;
    drawParagraph(block.descripcion, 10, gray);

    block.entregables.forEach((d) => {
      ensureSpace(14);
      page.drawText(`–  ${d}`, { x: MARGIN + 10, y, size: 10, font, color: gray });
      y -= 15;
    });

    ensureSpace(16);
    page.drawText(`Inversión: ${block.precio_estimado}   ·   Duración: ${block.duracion_estimada}`, {
      x: MARGIN + 10,
      y,
      size: 10,
      font: bold,
      color: accent,
    });
    y -= 26;
  });

  drawHeading("Paquete integral");
  page.drawRectangle({
    x: MARGIN,
    y: y - 70,
    width: maxWidth,
    height: 70,
    color: rgb(0.95, 0.96, 1),
    borderColor: accent,
    borderWidth: 1,
  });
  page.drawText(`Precio del paquete completo: ${content.precio_paquete_completo}`, {
    x: MARGIN + 14,
    y: y - 28,
    size: 12,
    font: bold,
    color: dark,
  });
  page.drawText(`Ahorro frente a contratar los bloques por separado: ${content.ahorro_paquete}`, {
    x: MARGIN + 14,
    y: y - 48,
    size: 10.5,
    font,
    color: gray,
  });
  y -= 100;

  drawHeading("Siguiente paso");
  drawParagraph(content.siguiente_paso);

  return pdf.save();
}
