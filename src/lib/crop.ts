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
