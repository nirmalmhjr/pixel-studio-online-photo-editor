"use client";

import Konva from "konva";
import { useEffect, useRef } from "react";
import { Group, Image as KonvaImage, Layer, Stage } from "react-konva";
import useImage from "use-image";
import { stageRef } from "@/lib/stage-ref";
import { useEditorStore } from "@/store/editorStore";
import { OverlayLayer } from "./overlay-layer";

const STAGE_W = 800;
const STAGE_H = 520;

const PRESET_FILTERS = {
  none: [],
  grayscale: [Konva.Filters.Grayscale],
  sepia: [Konva.Filters.Sepia],
  invert: [Konva.Filters.Invert],
};

export default function CanvasStage() {
  const { imageSrc, size, rotation, crop, adjustments, filter } =
    useEditorStore((state) => state.present);
  const select = useEditorStore((state) => state.select);

  const [img] = useImage(imageSrc ?? "");
  const imageRef = useRef(null as Konva.Image | null);

  //visible part of image in size-space
  const view = crop ?? { x: 0, y: 0, width: size.width, height: size.height };

  //at 90/270 degrees, we need to swap width and height
  const turned = rotation % 180 !== 0;
  const boxW = turned ? view.height : view.width;
  const boxH = turned ? view.width : view.height;
  // scale so the image fits the stage, keeping its aspect ratio
  const scale = boxW && boxH ? Math.min(STAGE_W / boxW, STAGE_H / boxH) : 1;

  // convert size-space to real pixels of the laoded image
  const kx = img && size.width ? img.naturalWidth / size.width : 1;
  const ky = img && size.height ? img.naturalHeight / size.height : 1;

  const filters = [
    Konva.Filters.Brightness,
    Konva.Filters.Contrast,
    Konva.Filters.HSL,
    ...PRESET_FILTERS[filter],
  ];

  //konva filters run on a cached node, so re-cache when things change
  // biome-ignore lint/correctness/useExhaustiveDependencies: the extra dependencies re-cache the Konva node when they change
  useEffect(() => {
    const node = imageRef.current;
    if (!(node && img)) {
      return;
    }
    node.cache();
    node.getLayer()?.batchDraw();
  }, [img, adjustments, filter, size, crop, rotation]);

  useEffect(() => {
    stageRef.region = {
      x: (STAGE_W - boxW * scale) / 2,
      y: (STAGE_H - boxH * scale) / 2,
      width: boxW * scale,
      height: boxH * scale,
      // brings the output back to the image's real pixel size
      pixelRatio: 1 / scale,
    };
  }, [boxW, boxH, scale]);

  return (
    <Stage
      height={STAGE_H}
      onMouseDown={(e) => {
        //clicking empyt canvas deselects the current selection
        if (e.target === e.target.getStage()) {
          select(null);
        }
      }}
      ref={(node) => {
        stageRef.stage = node;
      }}
      width={STAGE_W}
    >
      <Layer>
        {img && (
          <Group
            rotation={rotation}
            scaleX={scale}
            scaleY={scale}
            x={STAGE_W / 2}
            y={STAGE_H / 2}
          >
            <KonvaImage
              brightness={1 + adjustments.brightness}
              contrast={adjustments.contrast}
              crop={{
                x: view.x * kx,
                y: view.y * ky,
                width: view.width * kx,
                height: view.height * ky,
              }}
              filters={filters}
              height={view.height}
              image={img}
              offsetX={view.width / 2}
              offsetY={view.height / 2}
              ref={imageRef}
              saturation={adjustments.saturation}
              width={view.width}
            />
          </Group>
        )}
      </Layer>
      <OverlayLayer />
    </Stage>
  );
}
