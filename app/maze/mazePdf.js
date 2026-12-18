import { PDFDocument, LineCapStyle, rgb, scale, translate } from "pdf-lib";

function drawPage(pdf, graph, solved) {
  const { width, height, seed, walls, dots, path } = graph;
  const [w, h] = width > height ? [792, 612] : [612, 792];
  const page = pdf.addPage([w, h]);
  const cell = Math.min((w - 80) / width, (h - 120) / height);
  const left = (w - width * cell) / 2;
  const bottom = (h - height * cell) / 2 - 16;

  page.drawText(`Maze ${width} x ${height}   /   Seed ${seed}${solved ? "   /   Solution" : ""}`, {
    x: 40, y: h - 48, size: 14,
  });

  // Jgraph uses an upward y-axis. Cancel the SVG renderer's vertical flip.
  page.pushOperators(translate(left, bottom), scale(cell, -cell));
  const origin = { x: 0, y: 0 };
  page.drawSvgPath(walls, {
    ...origin, borderColor: rgb(0, 0, 0), borderWidth: 0.075, borderLineCap: LineCapStyle.Projecting,
  });
  if (solved) {
    page.drawSvgPath(`M${path}`, { ...origin, borderColor: rgb(0.85, 0.1, 0.1), borderWidth: 0.14 });
  }
  dots.forEach(([x, y], i) => {
    page.drawCircle({ x: Number(x), y: -Number(y), size: 0.22, color: i ? rgb(0.1, 0.2, 0.8) : rgb(0.1, 0.6, 0.2) });
  });
}

export async function downloadMaze(graph, both) {
  const pdf = await PDFDocument.create();
  if (both || !graph.path) drawPage(pdf, graph, false);
  if (graph.path) drawPage(pdf, graph, true);
  const file = new Blob([await pdf.save()], { type: "application/pdf" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(file);
  link.download = `maze-${graph.width}x${graph.height}-${graph.seed}.pdf`;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 60000);
}
