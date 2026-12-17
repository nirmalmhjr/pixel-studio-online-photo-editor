// one list for both places: the panel previews and the canvas
export const FILTERS = [
  { name: "none", css: "" },
  { name: "grayscale", css: "grayscale(1)" },
  { name: "sepia", css: "sepia(1)" },
  { name: "invert", css: "invert(1)" },
  { name: "vivid", css: "saturate(1.8)" },
  { name: "warm", css: "sepia(0.3) saturate(1.3)" },
  { name: "cool", css: "hue-rotate(20deg) saturate(1.2)" },
  { name: "fade", css: "contrast(0.8) brightness(1.1)" },
  { name: "dramatic", css: "contrast(1.5) saturate(1.2)" },
  { name: "vintage", css: "sepia(0.4) contrast(0.9)" },
  { name: "noir", css: "grayscale(1) contrast(1.4)" },
  { name: "bright", css: "brightness(1.2)" },
] as const;

export type FilterName = (typeof FILTERS)[number]["name"];

// multiplies the red, green and blue of every pixel by a 3x3 matrix
const colorMatrix = (m: number[]) => (imageData: ImageData) => {
  const { data } = imageData;
  for (let i = 0; i < data.length; i += 4) {
    const [r, g, b] = [data[i], data[i + 1], data[i + 2]];
    data[i] = m[0] * r + m[1] * g + m[2] * b;
    data[i + 1] = m[3] * r + m[4] * g + m[5] * b;
    data[i + 2] = m[6] * r + m[7] * g + m[8] * b;
  }
};

// Konva has no saturate or hue-rotate of its own when CSS strings are mixed
// with its function filters, so these use the formulas from the CSS spec
const saturate = (s: number) =>
  colorMatrix([
    0.213 + 0.787 * s,
    0.715 - 0.715 * s,
    0.072 - 0.072 * s,
    0.213 - 0.213 * s,
    0.715 + 0.285 * s,
    0.072 - 0.072 * s,
    0.213 - 0.213 * s,
    0.715 - 0.715 * s,
    0.072 + 0.928 * s,
  ]);

const hueRotate = (degrees: number) => {
  const cos = Math.cos((degrees * Math.PI) / 180);
  const sin = Math.sin((degrees * Math.PI) / 180);
  return colorMatrix([
    0.213 + 0.787 * cos - 0.213 * sin,
    0.715 - 0.715 * cos - 0.715 * sin,
    0.072 - 0.072 * cos + 0.928 * sin,
    0.213 - 0.213 * cos + 0.143 * sin,
    0.715 + 0.285 * cos + 0.14 * sin,
    0.072 - 0.072 * cos - 0.283 * sin,
    0.213 - 0.213 * cos - 0.787 * sin,
    0.715 - 0.715 * cos + 0.715 * sin,
    0.072 + 0.928 * cos + 0.072 * sin,
  ]);
};

// turns a filter's CSS into the list Konva needs
export function canvasFilters(name: FilterName) {
  const css = FILTERS.find((f) => f.name === name)?.css;
  if (!css) {
    return [];
  }
  return css.split(" ").map((part) => {
    const value = Number.parseFloat(part.split("(")[1]);
    if (part.startsWith("saturate")) {
      return saturate(value);
    }
    if (part.startsWith("hue-rotate")) {
      return hueRotate(value);
    }
    return part;
  });
}
