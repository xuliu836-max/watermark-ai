"use client";

import { motion } from "framer-motion";
import type { WatermarkPosition, WatermarkSettings } from "./types";
import { TiledWatermarkSvg } from "./tiled-watermark-svg";

type Props = {
  imageSrc: string | null;
  settings: WatermarkSettings;
  isGenerating?: boolean;
  onGenerate?: () => void;
};

function positionClasses(p: WatermarkPosition): string {
  switch (p) {
    case "tl":
      return "absolute top-3 left-3 sm:top-4 sm:left-4";
    case "tr":
      return "absolute top-3 right-3 sm:top-4 sm:right-4";
    case "bl":
      return "absolute bottom-3 left-3 sm:bottom-4 sm:left-4";
    case "br":
      return "absolute bottom-3 right-3 sm:bottom-4 sm:right-4";
    case "center":
      return "absolute inset-0 flex items-center justify-center p-6 text-center";
    default:
      return "";
  }
}

function WatermarkLayer({ settings }: { settings: WatermarkSettings }) {
  if (!settings.showSingleLayer) return null;

  const align =
    settings.position === "center"
      ? "justify-center"
      : settings.position === "tr" || settings.position === "br"
        ? "text-right"
        : "text-left";

  return (
    <div
      className={`pointer-events-none z-[1] select-none ${positionClasses(settings.position)} ${settings.position !== "center" ? align : ""}`}
    >
      <span
        className="inline-block max-w-[90%] break-words font-medium tracking-tight drop-shadow-[0_1px_12px_rgba(0,0,0,0.65)]"
        style={{
          color: settings.color,
          opacity: settings.opacity,
          transform: `rotate(${settings.rotation}deg)`,
          fontSize: `${settings.fontSize}px`,
          lineHeight: 1.2,
        }}
      >
        {settings.text || " "}
      </span>
    </div>
  );
}

export function PreviewCompare({
  imageSrc,
  settings,
  isGenerating = false,
  onGenerate,
}: Props) {
  const watermarked = (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-zinc-900 ring-1 ring-white/[0.06]">
      {imageSrc ? (
        <>
          <img
            src={imageSrc}
            alt="带水印预览"
            className="absolute inset-0 z-0 m-auto h-full w-full object-contain"
          />
          <div className="absolute inset-0 z-[1] m-auto flex h-full w-full items-center justify-center">
            <div className="relative h-full max-h-full w-full max-w-full">
              <TiledWatermarkSvg settings={settings} />
              <WatermarkLayer settings={settings} />
            </div>
          </div>
        </>
      ) : (
        <div className="flex h-full flex-col items-center justify-center gap-2 p-6 text-center">
          <div className="h-px w-12 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
          <p className="text-sm text-zinc-500">上传图片后显示预览</p>
          <p className="text-xs text-zinc-600">左右实时对比原图与带水印效果</p>
        </div>
      )}
    </div>
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, delay: 0.08 }}
      className="rounded-2xl border border-white/[0.08] bg-zinc-900/40 p-4 ring-1 ring-white/[0.04] backdrop-blur-sm sm:p-5"
    >
      {onGenerate && (
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-zinc-500 sm:text-sm">
            导出 <strong className="font-medium text-zinc-400">原图分辨率 PNG</strong>
            ：满屏底纹 + 定点层与预览一致叠加。
          </p>
          <motion.button
            type="button"
            disabled={!imageSrc || isGenerating}
            whileHover={imageSrc && !isGenerating ? { scale: 1.02 } : undefined}
            whileTap={imageSrc && !isGenerating ? { scale: 0.98 } : undefined}
            onClick={onGenerate}
            className="inline-flex h-10 shrink-0 items-center justify-center rounded-full bg-white px-5 text-sm font-semibold text-zinc-950 shadow-md ring-1 ring-white/20 transition-opacity disabled:cursor-not-allowed disabled:opacity-40"
          >
            {isGenerating ? "生成中…" : "生成并下载"}
          </motion.button>
        </div>
      )}
      <div className="grid gap-4 md:grid-cols-2 md:gap-5">
        <div>
          <p className="mb-2 text-center text-xs font-medium uppercase tracking-wider text-zinc-500 md:text-left">
            原图
          </p>
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-zinc-900 ring-1 ring-white/[0.06]">
            {imageSrc ? (
              <img
                src={imageSrc}
                alt="原图"
                className="absolute inset-0 m-auto h-full w-full object-contain"
              />
            ) : (
              <div className="flex h-full items-center justify-center">
                <span className="text-sm text-zinc-600">暂无图片</span>
              </div>
            )}
          </div>
        </div>
        <div>
          <p className="mb-2 text-center text-xs font-medium uppercase tracking-wider text-zinc-500 md:text-left">
            带水印
          </p>
          {watermarked}
        </div>
      </div>
    </motion.div>
  );
}
