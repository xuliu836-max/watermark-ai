"use client";

import { motion } from "framer-motion";
import type { WatermarkPosition, WatermarkSettings } from "./types";
import { defaultSettings } from "./types";

type Props = {
  settings: WatermarkSettings;
  onChange: (next: WatermarkSettings) => void;
};

const positions: { id: WatermarkPosition; label: string }[] = [
  { id: "tl", label: "左上" },
  { id: "tr", label: "右上" },
  { id: "center", label: "居中" },
  { id: "bl", label: "左下" },
  { id: "br", label: "右下" },
];

const swatches = ["#ffffff", "#a1a1aa", "#71717a", "#18181b", "#3b82f6", "#f43f5e"];

function ToggleRow({
  label,
  description,
  checked,
  onCheckedChange,
  disabled,
}: {
  label: string;
  description: string;
  checked: boolean;
  onCheckedChange: (v: boolean) => void;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={() => onCheckedChange(!checked)}
      className={`flex w-full items-center justify-between gap-3 rounded-xl border px-3 py-2.5 text-left transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${
        checked
          ? "border-white/20 bg-white/[0.08]"
          : "border-white/[0.08] bg-zinc-950/40 hover:border-white/[0.12]"
      }`}
    >
      <span>
        <span className="block text-sm font-medium text-zinc-100">{label}</span>
        <span className="mt-0.5 block text-xs text-zinc-500">{description}</span>
      </span>
      <span
        className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${
          checked ? "bg-white" : "bg-zinc-700"
        }`}
        aria-hidden
      >
        <span
          className={`absolute top-1 left-1 h-4 w-4 rounded-full bg-zinc-950 transition-transform ${
            checked ? "translate-x-5" : "translate-x-0"
          }`}
        />
      </span>
    </button>
  );
}

export function WatermarkPanel({ settings, onChange }: Props) {
  const patch = (p: Partial<WatermarkSettings>) => onChange({ ...settings, ...p });

  const color = settings.color ?? defaultSettings.color;
  const tiledColor = settings.tiledColor ?? defaultSettings.tiledColor;

  const setTiled = (v: boolean) => {
    if (!v && !settings.showSingleLayer) return;
    patch({ showTiledLayer: v });
  };

  const setSingle = (v: boolean) => {
    if (!v && !settings.showTiledLayer) return;
    patch({ showSingleLayer: v });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, delay: 0.05 }}
      className="flex flex-col gap-6 rounded-2xl border border-white/[0.08] bg-zinc-900/40 p-5 ring-1 ring-white/[0.04] backdrop-blur-sm sm:p-6"
    >
      <div>
        <h3 className="text-xs font-medium uppercase tracking-wider text-zinc-500">
          图层 · 防盗
        </h3>
        <p className="mt-1 text-xs text-zinc-600">
          满屏斜向平铺作底纹，定点层叠署名。至少保留一层。
        </p>
        <div className="mt-3 space-y-2">
          <ToggleRow
            label="满屏防盗底纹"
            description="错行平铺，覆盖整图，防裁切盗用"
            checked={settings.showTiledLayer}
            onCheckedChange={setTiled}
            disabled={settings.showTiledLayer && !settings.showSingleLayer}
          />
          <ToggleRow
            label="定点署名层"
            description="角落或居中一行主文案"
            checked={settings.showSingleLayer}
            onCheckedChange={setSingle}
            disabled={settings.showSingleLayer && !settings.showTiledLayer}
          />
        </div>
      </div>

      {settings.showTiledLayer && (
        <div className="space-y-4 border-t border-white/[0.06] pt-5">
          <h3 className="text-xs font-medium uppercase tracking-wider text-zinc-500">
            平铺层
          </h3>
          <div>
            <label className="text-xs text-zinc-500">平铺文案（单行）</label>
            <textarea
              value={settings.tiledText}
              onChange={(e) => patch({ tiledText: e.target.value })}
              rows={2}
              className="mt-1.5 w-full resize-none rounded-xl border border-white/[0.08] bg-zinc-950/60 px-3 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 outline-none focus:border-white/20 focus:ring-2 focus:ring-white/10"
              placeholder="留空则使用下方「水印文案」首行"
            />
          </div>
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-zinc-500">底纹透明度</span>
              <span className="text-xs tabular-nums text-zinc-400">
                {Math.round(settings.tiledOpacity * 100)}%
              </span>
            </div>
            <input
              type="range"
              min={0.04}
              max={0.35}
              step={0.01}
              value={settings.tiledOpacity}
              onChange={(e) => patch({ tiledOpacity: Number(e.target.value) })}
              className="range-input mt-2 w-full"
            />
          </div>
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-zinc-500">平铺旋转</span>
              <span className="text-xs tabular-nums text-zinc-400">
                {settings.tiledRotation}°
              </span>
            </div>
            <input
              type="range"
              min={-45}
              max={45}
              step={1}
              value={settings.tiledRotation}
              onChange={(e) => patch({ tiledRotation: Number(e.target.value) })}
              className="range-input mt-2 w-full"
            />
          </div>
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-zinc-500">平铺密度</span>
              <span className="text-xs tabular-nums text-zinc-400">
                {settings.tiledSpacing}px
              </span>
            </div>
            <input
              type="range"
              min={56}
              max={180}
              step={2}
              value={settings.tiledSpacing}
              onChange={(e) => patch({ tiledSpacing: Number(e.target.value) })}
              className="range-input mt-2 w-full"
            />
          </div>
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-zinc-500">相对字号</span>
              <span className="text-xs tabular-nums text-zinc-400">
                {Math.round(settings.tiledFontScale * 100)}%
              </span>
            </div>
            <input
              type="range"
              min={0.18}
              max={0.85}
              step={0.02}
              value={settings.tiledFontScale}
              onChange={(e) => patch({ tiledFontScale: Number(e.target.value) })}
              className="range-input mt-2 w-full"
            />
          </div>
          <div>
            <h4 className="text-xs font-medium uppercase tracking-wider text-zinc-500">
              底纹颜色
            </h4>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <input
                type="color"
                value={tiledColor}
                onChange={(e) => patch({ tiledColor: e.target.value })}
                className="h-9 w-12 cursor-pointer overflow-hidden rounded-lg border border-white/[0.1] bg-transparent p-0 [&::-webkit-color-swatch-wrapper]:p-0 [&::-webkit-color-swatch]:rounded-md [&::-webkit-color-swatch]:border-0"
                title="底纹颜色"
              />
              {swatches.map((c) => (
                <button
                  key={`t-${c}`}
                  type="button"
                  onClick={() => patch({ tiledColor: c })}
                  className={`h-9 w-9 rounded-lg ring-2 ring-offset-2 ring-offset-zinc-950 transition-transform hover:scale-105 ${
                    settings.tiledColor?.toLowerCase() === c.toLowerCase()
                      ? "ring-white/40"
                      : "ring-transparent"
                  }`}
                  style={{ backgroundColor: c }}
                  aria-label={`底纹 ${c}`}
                />
              ))}
            </div>
          </div>
        </div>
      )}

      {settings.showSingleLayer && (
        <>
          <div className="border-t border-white/[0.06] pt-5">
            <h3 className="text-xs font-medium uppercase tracking-wider text-zinc-500">
              定点层 · 水印文案
            </h3>
            <textarea
              value={settings.text}
              onChange={(e) => patch({ text: e.target.value })}
              rows={2}
              className="mt-2 w-full resize-none rounded-xl border border-white/[0.08] bg-zinc-950/60 px-3 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 outline-none ring-0 transition-colors focus:border-white/20 focus:ring-2 focus:ring-white/10"
              placeholder="输入水印文字…"
            />
          </div>

          <div>
            <h3 className="text-xs font-medium uppercase tracking-wider text-zinc-500">
              位置
            </h3>
            <div className="mt-2 grid grid-cols-5 gap-1.5">
              {positions.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => patch({ position: p.id })}
                  className={`rounded-lg py-2 text-xs font-medium transition-colors ${
                    settings.position === p.id
                      ? "bg-white text-zinc-950"
                      : "bg-white/[0.04] text-zinc-400 hover:bg-white/[0.08] hover:text-zinc-200"
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-medium uppercase tracking-wider text-zinc-500">
                透明度
              </h3>
              <span className="text-xs tabular-nums text-zinc-400">
                {Math.round(settings.opacity * 100)}%
              </span>
            </div>
            <input
              type="range"
              min={0.05}
              max={1}
              step={0.01}
              value={settings.opacity}
              onChange={(e) => patch({ opacity: Number(e.target.value) })}
              className="range-input mt-3 w-full"
            />
          </div>

          <div>
            <h3 className="text-xs font-medium uppercase tracking-wider text-zinc-500">
              颜色
            </h3>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <input
                type="color"
                value={color}
                onChange={(e) => patch({ color: e.target.value })}
                className="h-9 w-12 cursor-pointer overflow-hidden rounded-lg border border-white/[0.1] bg-transparent p-0 [&::-webkit-color-swatch-wrapper]:p-0 [&::-webkit-color-swatch]:rounded-md [&::-webkit-color-swatch]:border-0"
                title="自定义颜色"
              />
              {swatches.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => patch({ color: c })}
                  className={`h-9 w-9 rounded-lg ring-2 ring-offset-2 ring-offset-zinc-950 transition-transform hover:scale-105 ${
                    settings.color?.toLowerCase() === c.toLowerCase()
                      ? "ring-white/40"
                      : "ring-transparent"
                  }`}
                  style={{ backgroundColor: c }}
                  aria-label={`颜色 ${c}`}
                />
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-medium uppercase tracking-wider text-zinc-500">
                旋转
              </h3>
              <span className="text-xs tabular-nums text-zinc-400">
                {settings.rotation}°
              </span>
            </div>
            <input
              type="range"
              min={-45}
              max={45}
              step={1}
              value={settings.rotation}
              onChange={(e) => patch({ rotation: Number(e.target.value) })}
              className="range-input mt-3 w-full"
            />
          </div>

          <div>
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-medium uppercase tracking-wider text-zinc-500">
                字号
              </h3>
              <span className="text-xs tabular-nums text-zinc-400">
                {settings.fontSize}px
              </span>
            </div>
            <input
              type="range"
              min={12}
              max={96}
              step={1}
              value={settings.fontSize}
              onChange={(e) => patch({ fontSize: Number(e.target.value) })}
              className="range-input mt-3 w-full"
            />
          </div>
        </>
      )}
    </motion.div>
  );
}
