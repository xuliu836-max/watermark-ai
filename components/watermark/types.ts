export type WatermarkPosition = "tl" | "tr" | "bl" | "br" | "center";

export interface WatermarkSettings {
  text: string;
  position: WatermarkPosition;
  opacity: number;
  color: string;
  rotation: number;
  fontSize: number;

  /** 顶层定点水印（署名 / 声明） */
  showSingleLayer: boolean;
  /** 满屏平铺防盗底纹 */
  showTiledLayer: boolean;

  /** 平铺层文案（单行效果最佳）；空则回退为「水印文案」首行 */
  tiledText: string;
  tiledOpacity: number;
  tiledRotation: number;
  /** 平铺单元步长（预览为 px；导出按画布短边比例换算） */
  tiledSpacing: number;
  /** 相对定点字号的比例，控制平铺字大小 */
  tiledFontScale: number;
  tiledColor: string;
}

export const defaultSettings: WatermarkSettings = {
  text: "© 2026 · 原创署名",
  position: "br",
  opacity: 0.65,
  color: "#fafafa",
  rotation: 0,
  fontSize: 22,

  showSingleLayer: true,
  showTiledLayer: true,

  tiledText: "未经授权禁止转载 · NO REPOST",
  tiledOpacity: 0.14,
  tiledRotation: -28,
  tiledSpacing: 100,
  tiledFontScale: 0.4,
  tiledColor: "#a1a1aa",
};

/** 热更新或旧 state 缺字段时补齐，避免运行时报错 */
export function fillWatermarkSettings(
  s: Partial<WatermarkSettings>,
): WatermarkSettings {
  return { ...defaultSettings, ...s };
}
