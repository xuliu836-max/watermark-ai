import type { WatermarkPosition, WatermarkSettings } from "./types";
import { defaultSettings } from "./types";

const LF = String.fromCharCode(10);

function splitLines(t: string): string[] {
  return t.split(LF);
}

function parseHex(hex: string): { r: number; g: number; b: number } {
  const h = hex.replace("#", "").trim();
  if (h.length === 3) {
    return {
      r: parseInt(h[0] + h[0], 16),
      g: parseInt(h[1] + h[1], 16),
      b: parseInt(h[2] + h[2], 16),
    };
  }
  const n = parseInt(h.slice(0, 6), 16);
  if (Number.isNaN(n)) return { r: 255, g: 255, b: 255 };
  return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
}

function fontSizeForImage(w: number, h: number, settingsFont: number): number {
  const ref = Math.min(w, h);
  const scaled = settingsFont * (ref / 500);
  return Math.round(Math.max(12, Math.min(220, scaled)));
}

function drawLinesRotated(
  ctx: CanvasRenderingContext2D,
  lines: string[],
  anchorX: number,
  anchorY: number,
  rotationDeg: number,
  textAlign: CanvasTextAlign,
  textBaseline: CanvasTextBaseline,
  lineHeight: number,
  blockOffsetX: number,
  blockOffsetY: number,
) {
  ctx.save();
  ctx.textAlign = textAlign;
  ctx.textBaseline = textBaseline;
  ctx.translate(anchorX, anchorY);
  ctx.rotate((rotationDeg * Math.PI) / 180);
  lines.forEach((line, i) => {
    ctx.fillText(line, blockOffsetX, blockOffsetY + i * lineHeight);
  });
  ctx.restore();
}

function drawTiledPattern(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  settings: WatermarkSettings,
) {
  if (!settings.showTiledLayer) return;
  const raw = (settings.tiledText || settings.text || "").trim();
  if (!raw) return;
  const line = splitLines(raw)[0] ?? raw;

  const ref = Math.min(w, h);
  const stepBase = settings.tiledSpacing * (ref / 420);
  const stepX = Math.max(44, stepBase);
  const stepY = Math.max(30, stepBase * 0.62);

  const baseFont = fontSizeForImage(w, h, settings.fontSize);
  const tileFont = Math.max(10, Math.min(160, baseFont * settings.tiledFontScale));
  const { r, g, b } = parseHex(settings.tiledColor ?? defaultSettings.tiledColor);
  const pad = Math.max(stepX, stepY) * 2;

  ctx.save();
  ctx.font = `500 ${Math.round(tileFont)}px ui-sans-serif, system-ui, "Segoe UI", sans-serif`;
  ctx.globalAlpha = settings.tiledOpacity;
  ctx.fillStyle = `rgb(${r},${g},${b})`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  const rot = settings.tiledRotation;
  let row = 0;
  for (let y = -pad; y < h + pad; y += stepY, row++) {
    const rowShift = (row % 2) * (stepX * 0.5);
    for (let x = -pad + rowShift; x < w + pad; x += stepX) {
      ctx.save();
      ctx.translate(x + stepX * 0.5, y + stepY * 0.5);
      ctx.rotate((rot * Math.PI) / 180);
      ctx.fillText(line, 0, 0);
      ctx.restore();
    }
  }
  ctx.restore();
}

function placeWatermark(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  settings: WatermarkSettings,
) {
  if (!settings.showSingleLayer) return;
  const text = (settings.text || "").trim();
  if (!text) return;

  const fontPx = fontSizeForImage(w, h, settings.fontSize);
  const pad = fontPx * 0.7;
  const lineHeight = fontPx * 1.25;
  const lines = splitLines(text);
  const { r, g, b } = parseHex(settings.color ?? defaultSettings.color);

  ctx.save();
  ctx.font = `500 ${fontPx}px ui-sans-serif, system-ui, "Segoe UI", sans-serif`;
  ctx.globalAlpha = settings.opacity;
  ctx.fillStyle = `rgb(${r},${g},${b})`;

  const blockH = lines.length * lineHeight;

  const pos: WatermarkPosition = settings.position;
  const rot = settings.rotation;

  if (pos === "center") {
    drawLinesRotated(
      ctx,
      lines,
      w / 2,
      h / 2,
      rot,
      "center",
      "middle",
      lineHeight,
      0,
      (-(lines.length - 1) * lineHeight) / 2,
    );
    ctx.restore();
    return;
  }

  if (pos === "tl") {
    drawLinesRotated(ctx, lines, pad, pad, rot, "left", "top", lineHeight, 0, 0);
  } else if (pos === "tr") {
    drawLinesRotated(ctx, lines, w - pad, pad, rot, "right", "top", lineHeight, 0, 0);
  } else if (pos === "bl") {
    drawLinesRotated(
      ctx,
      lines,
      pad,
      h - pad - blockH + lineHeight * 0.25,
      rot,
      "left",
      "top",
      lineHeight,
      0,
      0,
    );
  } else if (pos === "br") {
    drawLinesRotated(
      ctx,
      lines,
      w - pad,
      h - pad - blockH + lineHeight * 0.25,
      rot,
      "right",
      "top",
      lineHeight,
      0,
      0,
    );
  }

  ctx.restore();
}

/** 在已有底图上叠加水印（平铺 + 定点），不改变底图像素以外的区域逻辑 */
export function applyWatermarksToCanvas(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  settings: WatermarkSettings,
): void {
  drawTiledPattern(ctx, w, h, settings);
  placeWatermark(ctx, w, h, settings);
}

/** 模板卡片用：模拟照片底图 + 水印（与导出同一套绘制逻辑） */
export function drawTemplatePreviewBackground(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
): void {
  const g = ctx.createLinearGradient(0, 0, w, h);
  g.addColorStop(0, "#52525b");
  g.addColorStop(0.45, "#3f3f46");
  g.addColorStop(1, "#27272a");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);

  const v = ctx.createRadialGradient(
    w * 0.35,
    h * 0.25,
    0,
    w * 0.5,
    h * 0.5,
    Math.max(w, h) * 0.75,
  );
  v.addColorStop(0, "rgba(255,255,255,0.06)");
  v.addColorStop(0.55, "rgba(0,0,0,0)");
  v.addColorStop(1, "rgba(0,0,0,0.4)");
  ctx.fillStyle = v;
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = "rgba(255,255,255,0.04)";
  ctx.lineWidth = 1;
  const step = 24;
  for (let x = 0; x < w; x += step) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }
  for (let y = 0; y < h; y += step) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }
}
