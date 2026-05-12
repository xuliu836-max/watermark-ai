"use client";

import { useId, useMemo } from "react";
import type { WatermarkSettings } from "./types";

/** 满屏平铺防盗底纹（SVG pattern，与导出逻辑一致为斜向重复） */
export function TiledWatermarkSvg({ settings }: { settings: WatermarkSettings }) {
  const reactId = useId();
  const patternId = useMemo(() => `tiled-wm-${reactId.replace(/:/g, "")}`, [reactId]);

  if (!settings.showTiledLayer) return null;

  const line =
    (settings.tiledText || settings.text || "").trim().split("\n")[0] || "\u00a0";
  const pw = Math.max(64, settings.tiledSpacing);
  const ph = Math.max(40, settings.tiledSpacing * 0.62);
  const fs = Math.max(9, settings.fontSize * settings.tiledFontScale);
  const cx = pw / 2;
  const cy = ph / 2;

  return (
    <svg
      className="pointer-events-none absolute inset-0 z-0 h-full w-full select-none"
      aria-hidden
    >
      <defs>
        <pattern
          id={patternId}
          width={pw}
          height={ph}
          patternUnits="userSpaceOnUse"
        >
          <text
            x={cx}
            y={cy}
            fill={settings.tiledColor}
            opacity={settings.tiledOpacity}
            fontSize={fs}
            fontWeight={500}
            fontFamily='ui-sans-serif, system-ui, "Segoe UI", sans-serif'
            textAnchor="middle"
            dominantBaseline="middle"
            transform={`rotate(${settings.tiledRotation} ${cx} ${cy})`}
          >
            {line}
          </text>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${patternId})`} />
    </svg>
  );
}
