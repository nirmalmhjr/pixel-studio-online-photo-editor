import type { CropRect } from "@/types/editor";

export function centeredCrop(
  size: { width: number; height: number },
  ratio: number
): CropRect {
  let { width } = size;
  let height = width / ratio;

  if (height > size.height) {
    ({ height } = size);
    width = height * ratio;
  }

  return {
    x: (size.width - width) / 2,
    y: (size.height - height) / 2,
    width,
    height,
  };
}

// The selection is in fractions (0 to 1) of the photo as shown on screen.
// The result is a crop of the unrotated photo, inside the current view.
export function cropFromSelection(
  view: CropRect,
  rotation: number,
  { x, y, width, height }: CropRect
): CropRect {
  // the same selection, as fractions of the view before it was rotated
  const unrotated: Record<number, CropRect> = {
    0: { x, y, width, height },
    90: { x: y, y: 1 - x - width, width: height, height: width },
    180: { x: 1 - x - width, y: 1 - y - height, width, height },
    270: { x: 1 - y - height, y: x, width: height, height: width },
  };
  const part = unrotated[rotation];

  return {
    x: view.x + part.x * view.width,
    y: view.y + part.y * view.height,
    width: part.width * view.width,
    height: part.height * view.height,
  };
}
