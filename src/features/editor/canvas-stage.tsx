"use client";

import Konva from "konva";
import { useEffect, useRef, useState } from "react";
import { Group, Image as KonvaImage, Layer, Stage } from "react-konva";
import useImage from "use-image";
import { canvasFilters } from "@/lib/filters";
import { stageRef } from "@/lib/stage-ref";
import { useEditorStore } from "@/store/editorStore";
import { CropBox } from "./crop-box";
import { OverlayLayer } from "./overlay-layer";

// text and sticker positions are stored in this coordinate space.
// the stage is zoomed to fit the window, so those positions never change
const STAGE_W = 800;
const STAGE_H = 520;

export default function CanvasStage() {
  const { imageSrc, size, rotation, crop, adjustments, filter } =
    useEditorStore((state) => state.present);
  const select = useEditorStore((state) => state.select);
  const cropDraft = useEditorStore((state) => state.cropDraft);

  const [img] = useImage(imageSrc ?? "");
  const imageRef = useRef(null as Konva.Image | null);

  // zoom that makes the stage as big as the space around it allows
  const containerRef = useRef<HTMLDivElement>(null);
  const [fit, setFit] = useState(1);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) {
      return;
    }
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setFit(Math.min(width / STAGE_W, height / STAGE_H));
    });
    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  //visible part of image in size-space
  const view = crop ?? { x: 0, y: 0, width: size.width, height: size.height };

  //at 90/270 degrees, we need to swap width and height
  const turned = rotation % 180 !== 0;
  const boxW = turned ? view.height : view.width;
  const boxH = turned ? view.width : view.height;
  // scale so the image fits the stage, keeping its aspect ratio
  const scale = boxW && boxH ? Math.min(STAGE_W / boxW, STAGE_H / boxH) : 1;

  // where the photo sits inside the stage
  const photoW = boxW * scale;
  const photoH = boxH * scale;
  const photoX = (STAGE_W - photoW) / 2;
  const photoY = (STAGE_H - photoH) / 2;

  // convert size-space to real pixels of the laoded image
  const kx = img && size.width ? img.naturalWidth / size.width : 1;
  const ky = img && size.height ? img.naturalHeight / size.height : 1;

  const filters = [
    Konva.Filters.Brightness,
    Konva.Filters.Contrast,
    Konva.Filters.HSL,
    Konva.Filters.Blur,
    ...canvasFilters(filter),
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
      x: photoX * fit,
      y: photoY * fit,
      width: photoW * fit,
      height: photoH * fit,
      // brings the output back to the image's real pixel size
      // (the tiny extra stops rounding from dropping the last pixel)
      pixelRatio: (1 + 1e-6) / (scale * fit),
    };
  }, [photoX, photoY, photoW, photoH, scale, fit]);

  return (
    <div
      className="side:inset-6 absolute inset-3 flex items-center justify-center overflow-hidden"
      ref={containerRef}
    >
      <Stage
        height={STAGE_H * fit}
        onMouseDown={(e) => {
          //clicking empyt canvas deselects the current selection
          if (e.target === e.target.getStage()) {
            select(null);
          }
        }}
        ref={(node) => {
          stageRef.stage = node;
        }}
        scaleX={fit}
        scaleY={fit}
        width={STAGE_W * fit}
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
                // blur is measured on screen, so it looks the same on small and
                // large photos (Konva cannot handle a very large radius)
                blurRadius={Math.min(adjustments.blur / scale, 100)}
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
                hue={adjustments.hue}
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
        <OverlayLayer
          clipHeight={photoH}
          clipWidth={photoW}
          clipX={photoX}
          clipY={photoY}
        />
        {cropDraft && (
          <CropBox
            fit={fit}
            photo={{ x: photoX, y: photoY, width: photoW, height: photoH }}
            selection={cropDraft}
          />
        )}
      </Stage>
    </div>
  );
}
