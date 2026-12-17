"use client";

import type { ComponentProps } from "react";
import { Image as KonvaImage, Layer as KonvaLayer, Text } from "react-konva";
import useImage from "use-image";
import { useEditorStore } from "@/store/editorStore";

interface ClipArea {
  clipHeight: number;
  clipWidth: number;
  clipX: number;
  clipY: number;
}

// useImage is a hook, so each sticker needs its own component
function StickerImage({
  src,
  ...props
}: Partial<ComponentProps<typeof KonvaImage>> & { src: string }) {
  const [image] = useImage(src);
  return <KonvaImage {...props} image={image} />;
}

// text and stickers are only visible over the photo, the same as in the download
export function OverlayLayer(clip: ClipArea) {
  const layers = useEditorStore((s) => s.present.layers);
  const select = useEditorStore((s) => s.select);
  const updateLayer = useEditorStore((s) => s.updateLayer);

  const selectedId = useEditorStore((s) => s.selectedId);

  return (
    <KonvaLayer {...clip}>
      {layers.map((l) =>
        l.type === "text" ? (
          <Text
            draggable
            fill={l.fill}
            fontSize={l.fontSize}
            key={l.id}
            onClick={() => select(l.id)}
            onDragEnd={(e) =>
              updateLayer(l.id, { x: e.target.x(), y: e.target.y() })
            }
            onDragStart={() => select(l.id)}
            onTap={() => select(l.id)}
            rotation={l.rotation}
            shadowBlur={12}
            shadowColor="#2563eb"
            shadowEnabled={l.id === selectedId}
            text={l.text}
            x={l.x}
            y={l.y}
          />
        ) : (
          <StickerImage
            draggable
            height={64 * l.scale}
            key={l.id}
            onClick={() => select(l.id)}
            onDragEnd={(e) =>
              updateLayer(l.id, { x: e.target.x(), y: e.target.y() })
            }
            onDragStart={() => select(l.id)}
            onTap={() => select(l.id)}
            rotation={l.rotation}
            shadowBlur={12}
            shadowColor="#2563eb"
            shadowEnabled={l.id === selectedId}
            src={l.src}
            width={64 * l.scale}
            x={l.x}
            y={l.y}
          />
        )
      )}
    </KonvaLayer>
  );
}
