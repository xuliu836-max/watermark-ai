"use client";

import { motion } from "framer-motion";
import { TemplatePreviewThumb } from "./template-preview-thumb";
import type { WatermarkSettings } from "./types";

type Template = {
  id: string;
  name: string;
  description: string;
  accent: string;
  /** 小标签，便于扫一眼选场景 */
  tag: string;
  settings: Partial<WatermarkSettings>;
};

const templates: Template[] = [
  {
    id: "dual-strong",
    name: "专业双层防盗",
    tag: "防盗",
    description: "满屏斜纹 + 右下角署名，通用出图与社交平台",
    accent: "from-zinc-500/25 to-transparent",
    settings: {
      showTiledLayer: true,
      showSingleLayer: true,
      tiledText: "未经授权禁止转载 · NO REPOST",
      tiledOpacity: 0.12,
      tiledRotation: -32,
      tiledSpacing: 88,
      tiledFontScale: 0.36,
      tiledColor: "#94a3b8",
      text: "© 2026 · Your Studio",
      position: "br",
      opacity: 0.72,
      color: "#fafafa",
      rotation: 0,
      fontSize: 20,
    },
  },
  {
    id: "photo-portfolio",
    name: "摄影师作品集",
    tag: "摄影",
    description: "底纹偏弱不抢画面，署名清晰可辨",
    accent: "from-amber-500/15 to-transparent",
    settings: {
      showTiledLayer: true,
      showSingleLayer: true,
      tiledText: "PHOTOGRAPHY · ORIGINAL WORK",
      tiledOpacity: 0.08,
      tiledRotation: -24,
      tiledSpacing: 112,
      tiledFontScale: 0.34,
      tiledColor: "#a8a29e",
      text: "© Photographer Name · All Rights Reserved",
      position: "br",
      opacity: 0.62,
      color: "#fafaf9",
      rotation: 0,
      fontSize: 17,
    },
  },
  {
    id: "ecommerce-preview",
    name: "电商预览图",
    tag: "商业",
    description: "「样品 / 非最终」感强，防同行盗主图",
    accent: "from-orange-500/20 to-transparent",
    settings: {
      showTiledLayer: true,
      showSingleLayer: true,
      tiledText: "SAMPLE · 非卖品 · 仅供参考",
      tiledOpacity: 0.14,
      tiledRotation: -28,
      tiledSpacing: 76,
      tiledFontScale: 0.4,
      tiledColor: "#d6d3d1",
      text: "预览用图 · 请以实物为准",
      position: "center",
      opacity: 0.38,
      color: "#fef3c7",
      rotation: 0,
      fontSize: 22,
    },
  },
  {
    id: "draft-watermark",
    name: "草稿 / 内审",
    tag: "办公",
    description: "高辨识度英文底纹 + 角标状态说明",
    accent: "from-rose-500/20 to-transparent",
    settings: {
      showTiledLayer: true,
      showSingleLayer: true,
      tiledText: "DRAFT · DO NOT DISTRIBUTE",
      tiledOpacity: 0.11,
      tiledRotation: -30,
      tiledSpacing: 64,
      tiledFontScale: 0.36,
      tiledColor: "#f87171",
      text: "内部审阅 · 严禁外传",
      position: "tr",
      opacity: 0.58,
      color: "#fecaca",
      rotation: 0,
      fontSize: 15,
    },
  },
  {
    id: "dense",
    name: "高密度防盗",
    tag: "防盗",
    description: "更密错行平铺，裁切更难避开水印",
    accent: "from-violet-500/18 to-transparent",
    settings: {
      showTiledLayer: true,
      showSingleLayer: true,
      tiledText: "CONFIDENTIAL · NO SCREENSHOT",
      tiledOpacity: 0.1,
      tiledRotation: -35,
      tiledSpacing: 52,
      tiledFontScale: 0.3,
      tiledColor: "#71717a",
      text: "机密资料 · Confidential",
      position: "tr",
      opacity: 0.55,
      color: "#e4e4e7",
      rotation: 0,
      fontSize: 16,
    },
  },
  {
    id: "tile-only",
    name: "仅满屏底纹",
    tag: "平铺",
    description: "无角标，整图均匀防盗，适合背景干净的图",
    accent: "from-slate-500/30 to-transparent",
    settings: {
      showTiledLayer: true,
      showSingleLayer: false,
      tiledText: "ORIGINAL · 禁止商用 · NO COMMERCIAL USE",
      tiledOpacity: 0.15,
      tiledRotation: -26,
      tiledSpacing: 72,
      tiledFontScale: 0.42,
      tiledColor: "#a1a1aa",
    },
  },
  {
    id: "social-xhs",
    name: "社交账号引流",
    tag: "社交",
    description: "底纹轻、角标强，适合小红书 / 微博出图",
    accent: "from-pink-500/15 to-transparent",
    settings: {
      showTiledLayer: true,
      showSingleLayer: true,
      tiledText: "更多作品见主页 · FOLLOW FOR MORE",
      tiledOpacity: 0.07,
      tiledRotation: -22,
      tiledSpacing: 128,
      tiledFontScale: 0.32,
      tiledColor: "#a1a1aa",
      text: "@your_handle  ·  原创不易 请勿搬运",
      position: "br",
      opacity: 0.78,
      color: "#fdf4ff",
      rotation: 0,
      fontSize: 16,
    },
  },
  {
    id: "legal-lite",
    name: "版权声明",
    tag: "法务",
    description: "偏正式的底纹措辞 + 角落法律短句",
    accent: "from-sky-500/15 to-transparent",
    settings: {
      showTiledLayer: true,
      showSingleLayer: true,
      tiledText: "Copyright © All Rights Reserved · 保留所有权利",
      tiledOpacity: 0.09,
      tiledRotation: -18,
      tiledSpacing: 96,
      tiledFontScale: 0.28,
      tiledColor: "#94a3b8",
      text: "未经许可不得转载、摘编或以其他方式使用",
      position: "bl",
      opacity: 0.52,
      color: "#e2e8f0",
      rotation: 0,
      fontSize: 13,
    },
  },
  {
    id: "night-neon",
    name: "夜景霓虹感",
    tag: "风格",
    description: "冷色底纹 + 偏亮角标，适合深色夜景图",
    accent: "from-cyan-500/20 to-transparent",
    settings: {
      showTiledLayer: true,
      showSingleLayer: true,
      tiledText: "ORIGINAL · NO REPOST",
      tiledOpacity: 0.11,
      tiledRotation: -33,
      tiledSpacing: 84,
      tiledFontScale: 0.35,
      tiledColor: "#22d3ee",
      text: "© Night Series 2026",
      position: "br",
      opacity: 0.68,
      color: "#ecfeff",
      rotation: 0,
      fontSize: 18,
    },
  },
  {
    id: "sign-only",
    name: "仅定点署名",
    tag: "极简",
    description: "关闭满屏底纹，只保留干净角标",
    accent: "from-blue-500/20 to-transparent",
    settings: {
      showTiledLayer: false,
      showSingleLayer: true,
      text: "@your_handle · 原创作品",
      position: "br",
      opacity: 0.58,
      color: "#fafafa",
      rotation: 0,
      fontSize: 18,
    },
  },
  {
    id: "center-brand",
    name: "居中品牌条",
    tag: "品牌",
    description: "底纹 + 居中主品牌名，适合海报 / KV",
    accent: "from-emerald-500/18 to-transparent",
    settings: {
      showTiledLayer: true,
      showSingleLayer: true,
      tiledText: "BRAND CAMPAIGN · PREVIEW",
      tiledOpacity: 0.06,
      tiledRotation: -20,
      tiledSpacing: 140,
      tiledFontScale: 0.3,
      tiledColor: "#86efac",
      text: "YOUR BRAND",
      position: "center",
      opacity: 0.85,
      color: "#ffffff",
      rotation: 0,
      fontSize: 36,
    },
  },
  {
    id: "hotlink-guard",
    name: "图床防外链",
    tag: "技术",
    description: "英文密铺，适合站外展示 / API 出图",
    accent: "from-lime-500/12 to-transparent",
    settings: {
      showTiledLayer: true,
      showSingleLayer: true,
      tiledText: "NO HOTLINK · HOTLINKING PROHIBITED",
      tiledOpacity: 0.13,
      tiledRotation: -31,
      tiledSpacing: 58,
      tiledFontScale: 0.34,
      tiledColor: "#a3e635",
      text: "api.example.com",
      position: "bl",
      opacity: 0.48,
      color: "#ecfccb",
      rotation: 0,
      fontSize: 14,
    },
  },
];

type Props = {
  onApply: (patch: Partial<WatermarkSettings>) => void;
};

export function TemplateLibrary({ onApply }: Props) {
  return (
    <section id="templates" className="scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="mb-10 text-center md:text-left"
        >
          <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            模板库
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-zinc-500 sm:text-base">
            12 组预设；每张卡片上的<strong className="font-medium text-zinc-400"> 小图示例</strong>
            与导出使用同一套绘制逻辑（模拟灰底照片），「专业双层防盗」等模板可一眼看出平铺 + 定点效果。
          </p>
        </motion.div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {templates.map((t, i) => (
            <motion.button
              key={t.id}
              type="button"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-20px" }}
              transition={{ duration: 0.4, delay: Math.min(i * 0.04, 0.36) }}
              whileHover={{ y: -3, transition: { duration: 0.2 } }}
              whileTap={{ scale: 0.99 }}
              onClick={() => onApply(t.settings)}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-zinc-900/50 p-5 text-left ring-1 ring-white/[0.04] transition-colors hover:border-white/[0.14] hover:bg-zinc-900/85"
            >
              <div
                className={`pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-gradient-to-br ${t.accent} opacity-75 blur-2xl transition-opacity group-hover:opacity-100`}
              />
              <div className="relative flex flex-1 flex-col">
                <div className="flex items-start justify-between gap-2">
                  <span className="text-[10px] font-semibold uppercase tracking-widest text-zinc-500">
                    Preset
                  </span>
                  <span className="shrink-0 rounded-md border border-white/[0.08] bg-white/[0.06] px-2 py-0.5 text-[10px] font-medium text-zinc-400">
                    {t.tag}
                  </span>
                </div>
                <div className="mt-3">
                  <TemplatePreviewThumb partial={t.settings} />
                </div>
                <h3 className="mt-3 text-lg font-semibold tracking-tight text-zinc-100">
                  {t.name}
                </h3>
                <p className="mt-1.5 flex-1 text-sm leading-relaxed text-zinc-500">
                  {t.description}
                </p>
                <span className="mt-5 inline-flex items-center gap-1 text-xs font-medium text-zinc-300 transition-colors group-hover:text-white">
                  应用此模板
                  <svg
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
