"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Navbar } from "./navbar";
import { Hero } from "./hero";
import { UploadZone } from "./upload-zone";
import { WatermarkPanel } from "./watermark-panel";
import { PreviewCompare } from "./preview-compare";
import { TemplateLibrary } from "./template-library";
import { Footer } from "./footer";
import { renderWatermarkedPng } from "./watermark-export";
import { defaultSettings, fillWatermarkSettings, type WatermarkSettings } from "./types";

export function WatermarkStudio() {
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [settings, setSettings] = useState<WatermarkSettings>(defaultSettings);
  const safeSettings = useMemo(() => fillWatermarkSettings(settings), [settings]);
  const [isGenerating, setIsGenerating] = useState(false);
  const generatingRef = useRef(false);

  const onFile = useCallback((file: File) => {
    setImageSrc((prev) => {
      if (prev?.startsWith("blob:")) URL.revokeObjectURL(prev);
      return URL.createObjectURL(file);
    });
  }, []);

  useEffect(() => {
    return () => {
      if (imageSrc?.startsWith("blob:")) URL.revokeObjectURL(imageSrc);
    };
  }, [imageSrc]);

  const applyTemplate = useCallback((patch: Partial<WatermarkSettings>) => {
    setSettings((s) => fillWatermarkSettings({ ...s, ...patch }));
  }, []);

  const handleGenerate = useCallback(async () => {
    if (!imageSrc || generatingRef.current) return;
    generatingRef.current = true;
    setIsGenerating(true);
    try {
      const blob = await renderWatermarkedPng(imageSrc, safeSettings);
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `shieldmark-${Date.now()}.png`;
      a.rel = "noopener";
      a.click();
      URL.revokeObjectURL(url);
    } catch (e) {
      console.error(e);
      window.alert("生成失败，请换一张图片重试。");
    } finally {
      generatingRef.current = false;
      setIsGenerating(false);
    }
  }, [imageSrc, safeSettings]);

  return (
    <div className="noise-overlay min-h-screen bg-zinc-950 text-zinc-100">
      <Navbar />
      <Hero />
      <main
        id="studio"
        className="scroll-mt-24 border-t border-white/[0.04] bg-gradient-to-b from-zinc-950 to-zinc-950 py-14 sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <h2 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
              工作台
            </h2>
            <p className="mt-1 text-sm text-zinc-500">
              上传素材，可调满屏防盗底纹与定点署名，右侧实时对比。
            </p>
          </div>
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="space-y-6 lg:col-span-5">
              <UploadZone onFile={onFile} hasImage={Boolean(imageSrc)} />
              <WatermarkPanel
                settings={safeSettings}
                onChange={(next) => setSettings(fillWatermarkSettings(next))}
              />
            </div>
            <div className="lg:col-span-7">
              <PreviewCompare
                imageSrc={imageSrc}
                settings={safeSettings}
                isGenerating={isGenerating}
                onGenerate={handleGenerate}
              />
            </div>
          </div>
        </div>
      </main>
      <TemplateLibrary onApply={applyTemplate} />
      <Footer />
    </div>
  );
}
