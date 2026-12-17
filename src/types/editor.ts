import type { FilterName } from "../lib/filters";

export interface Adjustments {
  blur: number; // 0 to 4, default 0
  brightness: number; // -1 to 1, default 0
  contrast: number; // -100 to 100, default 0
  hue: number; // 0 to 359 degrees, default 0
  saturation: number; // -2 to 2, default 0
}

export type { FilterName } from "../lib/filters";

export interface TextLayer {
  fill: string;
  fontSize: number;
  id: string;
  rotation: number;
  text: string;
  type: "text";
  x: number;
  y: number;
}

export interface StickerLayer {
  id: string;
  rotation: number;
  scale: number;
  src: string;
  type: "sticker";
  x: number;
  y: number;
}

export type Layer = TextLayer | StickerLayer;

export interface CropRect {
  height: number;
  width: number;
  x: number;
  y: number;
}

export interface EditorState {
  adjustments: Adjustments;
  crop: CropRect | null;
  filter: FilterName;
  imageSrc: string | null;
  layers: Layer[];
  rotation: number; // 0, 90, 180, 270
  size: { width: number; height: number };
}

export const DEFAULT_ADJUSTMENTS: Adjustments = {
  brightness: 0,
  contrast: 0,
  saturation: 0,
  hue: 0,
  blur: 0,
};

export const INITIAL_EDITOR_STATE: EditorState = {
  imageSrc: null,
  size: { width: 0, height: 0 },
  rotation: 0,
  crop: null,
  adjustments: DEFAULT_ADJUSTMENTS,
  filter: "none",
  layers: [],
};
