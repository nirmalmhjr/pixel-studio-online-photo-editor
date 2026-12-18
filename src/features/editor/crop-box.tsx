"use client";

import type Konva from "konva";
import { useEffect, useRef } from "react";
import { Layer, Rect, Transformer } from "react-konva";
import { useMediaQuery } from "@/hooks/use-media-query";
import { useEditorStore } from "@/store/editorStore";
import type { CropRect } from "@/types/editor";

// smallest selection and handle size, in screen pixels
const MIN_PX = 32;
const HANDLE_PX = 22;
const HANDLE_PX_MOUSE = 10;

const clamp = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), max);

interface CropBoxProps {
  // zoom of the stage: stage units are smaller than screen pixels on a phone
  fit: number;
  // where the photo sits inside the stage
  photo: CropRect;
  selection: CropRect;
}

export function CropBox({ fit, photo, selection }: CropBoxProps) {
  const touch = useMediaQuery("(pointer: coarse)");
  const MIN = Math.max(20, MIN_PX / fit);
  const setCropDraft = useEditorStore((s) => s.setCropDraft);
  const boxRef = useRef<Konva.Rect>(null);
  const handlesRef = useRef<Konva.Transformer>(null);

  // attach the resize handles to the box
  useEffect(() => {
    if (boxRef.current) {
      handlesRef.current?.nodes([boxRef.current]);
    }
  }, []);

  const x = photo.x + selection.x * photo.width;
  const y = photo.y + selection.y * photo.height;
  const width = selection.width * photo.width;
  const height = selection.height * photo.height;
  const right = photo.x + photo.width;
  const bottom = photo.y + photo.height;

  // puts the box in the given place and saves it as fractions of the photo
  const place = (node: Konva.Node, box: CropRect) => {
    node.setAttrs({ ...box, scaleX: 1, scaleY: 1 });
    setCropDraft({
      x: (box.x - photo.x) / photo.width,
      y: (box.y - photo.y) / photo.height,
      width: box.width / photo.width,
      height: box.height / photo.height,
    });
  };

  // moving keeps the size and stops at the edges of the photo
  const move = (node: Konva.Node) => {
    place(node, {
      x: clamp(node.x(), photo.x, right - width),
      y: clamp(node.y(), photo.y, bottom - height),
      width,
      height,
    });
  };

  // resizing cuts off whatever goes past the edges of the photo
  const resize = (node: Konva.Node) => {
    const left = clamp(node.x(), photo.x, right - MIN);
    const top = clamp(node.y(), photo.y, bottom - MIN);
    const end = node.x() + node.width() * node.scaleX();
    const foot = node.y() + node.height() * node.scaleY();

    place(node, {
      x: left,
      y: top,
      width: clamp(end, left + MIN, right) - left,
      height: clamp(foot, top + MIN, bottom) - top,
    });
  };

  // darkened areas: above, below, left and right of the box
  const shades = [
    {
      id: "top",
      x: photo.x,
      y: photo.y,
      width: photo.width,
      height: y - photo.y,
    },
    {
      id: "bottom",
      x: photo.x,
      y: y + height,
      width: photo.width,
      height: bottom - y - height,
    },
    { id: "left", x: photo.x, y, width: x - photo.x, height },
    { id: "right", x: x + width, y, width: right - x - width, height },
  ];

  return (
    <Layer>
      {shades.map(({ id, ...shade }) => (
        <Rect fill="black" key={id} opacity={0.6} {...shade} />
      ))}
      <Rect
        draggable
        height={height}
        onDragMove={(e) => move(e.target)}
        onTransform={(e) => resize(e.target)}
        ref={boxRef}
        stroke="white"
        strokeScaleEnabled={false}
        width={width}
        x={x}
        y={y}
      />
      <Transformer
        // handles keep their screen size however far the stage is zoomed out
        anchorSize={touch ? HANDLE_PX : HANDLE_PX_MOUSE}
        borderStroke="white"
        flipEnabled={false}
        keepRatio={false}
        ref={handlesRef}
        rotateEnabled={false}
      />
    </Layer>
  );
}
