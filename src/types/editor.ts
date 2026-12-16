export type Adjustments = {
  brightness: number; // -1 to 1, default 0
  contrast: number;   // -100 to 100, default 0
  saturation: number; // -2 to 10, default 0
};

export type FilterName = 'none' | 'grayscale' | 'sepia' | 'invert';

export type TextLayer = {
  id: string;
  type: 'text';
  text: string;
  x: number;
  y: number;
  fontSize: number;
  fill: string;
  rotation: number;
};

export type StickerLayer = {
  id: string;
  type: 'sticker';
  src: string;
  x: number;
  y: number;
  scale: number;
  rotation: number;
};

export type Layer = TextLayer | StickerLayer;

export type CropRect = {
  x: number;
  y: number;
  width: number;
  height: number;
};

export type EditorState = {
  imageSrc: string | null;
  size: { width: number; height: number };
  rotation: number; // 0, 90, 180, 270
  crop: CropRect | null;
  adjustments: Adjustments;
  filter: FilterName;
  layers: Layer[];
};

export const DEFAULT_ADJUSTMENTS: Adjustments = {
  brightness: 0,
  contrast: 0,
  saturation: 0,
};

export const INITIAL_EDITOR_STATE: EditorState = {
  imageSrc: null,
  size: { width: 0, height: 0 },
  rotation: 0,
  crop: null,
  adjustments: DEFAULT_ADJUSTMENTS,
  filter: 'none',
  layers: [],
};