import type { WatermarkSettings } from "./types";
import { fillWatermarkSettings } from "./types";
import { applyWatermarksToCanvas } from "./watermark-draw";

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("图片加载失败"));
    img.src = src;
  });
}

/** 按当前设置将图片与水印绘制为 PNG Blob（原图尺寸）。 */
export async function renderWatermarkedPng(
  imageSrc: string,
  settings: WatermarkSettings,
): Promise<Blob> {
  const cfg = fillWatermarkSettings(settings);
  const img = await loadImage(imageSrc);
  const canvas = document.createElement("canvas");
  canvas.width = img.naturalWidth || img.width;
  canvas.height = img.naturalHeight || img.height;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("无法创建画布");

  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
  applyWatermarksToCanvas(ctx, canvas.width, canvas.height, cfg);

  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob) resolve(blob);
        else reject(new Error("导出失败"));
      },
      "image/png",
      0.95,
    );
  });
}
