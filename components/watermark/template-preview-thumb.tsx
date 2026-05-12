"use client";

import { useLayoutEffect, useMemo, useRef } from "react";
import { fillWatermarkSettings, type WatermarkSettings } from "./types";
import {
  applyWatermarksToCanvas,
  drawTemplatePreviewBackground,
} from "./watermark-draw";

const CSS_W = 320;
const CSS_H = 192;

type Props = {
  partial: Partial<WatermarkSettings>;
};

function settingsSignature(s: WatermarkSettings): string {
  return JSON.stringify(s);
}

export function TemplatePreviewThumb({ partial }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);
  const partialKey = JSON.stringify(partial);
  const cfg = useMemo(() => fillWatermarkSettings(partial), [partialKey]);
  const sig = useMemo(() => settingsSignature(cfg), [cfg]);

  useLayoutEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const dpr = Math.min(2, typeof window !== "undefined" ? window.devicePixelRatio : 1);
    canvas.width = Math.round(CSS_W * dpr);
    canvas.height = Math.round(CSS_H * dpr);
    canvas.style.width = `${CSS_W}px`;
    canvas.style.height = `${CSS_H}px`;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.scale(dpr, dpr);
    drawTemplatePreviewBackground(ctx, CSS_W, CSS_H);
    applyWatermarksToCanvas(ctx, CSS_W, CSS_H, cfg);
  }, [sig]);

  return (
    <div className="relative w-full overflow-hidden rounded-xl bg-zinc-950 ring-1 ring-white/[0.08]">
      <canvas
        ref={ref}
        className="block w-full align-middle"
        aria-hidden
      />
      <div className="pointer-events-none absolute bottom-1.5 right-1.5 rounded bg-black/50 px-1.5 py-0.5 text-[9px] font-medium uppercase tracking-wide text-zinc-400 backdrop-blur-sm">
        示例
      </div>
    </div>
  );
}
