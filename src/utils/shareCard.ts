import type { Person, Quote } from "../types";

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
): number {
  const chars = Array.from(text);
  let line = "";
  let cursorY = y;
  for (const ch of chars) {
    const test = line + ch;
    if (ctx.measureText(test).width > maxWidth && line) {
      ctx.fillText(line, x, cursorY);
      line = ch;
      cursorY += lineHeight;
    } else {
      line = test;
    }
  }
  if (line) {
    ctx.fillText(line, x, cursorY);
    cursorY += lineHeight;
  }
  return cursorY;
}

export function generateQuoteCard(quote: Quote, author: Person | undefined): string {
  const width = 900;
  const height = 1125;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) return "";

  // washi background
  ctx.fillStyle = "#f4ecd8";
  ctx.fillRect(0, 0, width, height);

  // subtle texture stripes
  ctx.fillStyle = "rgba(44,42,38,0.03)";
  for (let i = 0; i < height; i += 6) {
    ctx.fillRect(0, i, width, 1);
  }

  // outer frame
  ctx.strokeStyle = "#223a5e";
  ctx.lineWidth = 6;
  ctx.strokeRect(36, 36, width - 72, height - 72);
  ctx.strokeStyle = "#b5442e";
  ctx.lineWidth = 2;
  ctx.strokeRect(52, 52, width - 104, height - 104);

  // title
  ctx.fillStyle = "#b5442e";
  ctx.font = "bold 32px serif";
  ctx.textAlign = "center";
  ctx.fillText("江戸名言集", width / 2, 130);

  // quote mark
  ctx.fillStyle = "#223a5e";
  ctx.font = "bold 90px serif";
  ctx.fillText("「", 130, 260);

  // quote text
  ctx.fillStyle = "#2c2a26";
  ctx.font = "48px serif";
  ctx.textAlign = "left";
  const endY = wrapText(ctx, quote.text, 120, 340, width - 240, 68);

  ctx.textAlign = "right";
  ctx.font = "bold 90px serif";
  ctx.fillStyle = "#223a5e";
  ctx.fillText("」", width - 130, endY + 40);

  // author
  ctx.textAlign = "right";
  ctx.font = "36px serif";
  ctx.fillStyle = "#223a5e";
  ctx.fillText(`—— ${author?.name ?? ""}`, width - 100, height - 160);

  // footer
  ctx.textAlign = "center";
  ctx.font = "22px sans-serif";
  ctx.fillStyle = "#2c2a26AA";
  ctx.fillText("温故知新 - 江戸の智恵 -", width / 2, height - 90);

  return canvas.toDataURL("image/png");
}

export async function shareOrDownloadCard(dataUrl: string, filename: string, shareText: string) {
  const res = await fetch(dataUrl);
  const blob = await res.blob();
  const file = new File([blob], filename, { type: "image/png" });

  if (navigator.canShare && navigator.canShare({ files: [file] })) {
    try {
      await navigator.share({ files: [file], text: shareText, title: "江戸名言集" });
      return "shared" as const;
    } catch {
      // user cancelled or share failed — fall back to download
    }
  }

  const link = document.createElement("a");
  link.href = dataUrl;
  link.download = filename;
  link.click();
  return "downloaded" as const;
}
