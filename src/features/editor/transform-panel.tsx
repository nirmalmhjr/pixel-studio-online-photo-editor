"use client";

import { useEffect, useState } from "react";
import { Icons } from "@/components/shared/icons";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { centeredCrop } from "@/lib/crop";
import { useEditorStore } from "@/store/editorStore";

const RATIOS = [
  // Square
  { label: "1:1", value: 1 },

  // Landscape
  { label: "5:4", value: 5 / 4 },
  { label: "4:3", value: 4 / 3 },
  { label: "3:2", value: 3 / 2 },
  { label: "16:9", value: 16 / 9 },
  { label: "21:9", value: 21 / 9 },

  // Portrait
  { label: "4:5", value: 4 / 5 },
  { label: "3:4", value: 3 / 4 },
  { label: "2:3", value: 2 / 3 },
  { label: "9:16", value: 9 / 16 },
];

export function TransformPanel() {
  const size = useEditorStore((state) => state.present.size);
  const hasImage = useEditorStore((state) => state.present.imageSrc !== null);
  const rotate = useEditorStore((state) => state.rotate);
  const setCrop = useEditorStore((state) => state.setCrop);

  return (
    <div className="space-y-4">
      <section className="space-y-2">
        <h3 className="text-sm font-medium">Rotate</h3>
        <div className="grid grid-cols-2 gap-2">
          <Button onClick={() => rotate(-90)} variant="outline">
            <Icons.rotateLeft />
            Left
          </Button>
          <Button onClick={() => rotate(90)} variant="outline">
            <Icons.rotateRight />
            Right
          </Button>
        </div>
      </section>

      <section className="space-y-2">
        <h3 className="text-sm font-medium">Crop</h3>
        {hasImage && <FreeCrop />}
        <div className="grid grid-cols-2 gap-2">
          {RATIOS.map(({ label, value }) => (
            <Button
              key={label}
              onClick={() => setCrop(centeredCrop(size, value))}
              variant="outline"
            >
              {/* a small box in the same shape as the crop */}
              <span
                className="h-3 border-2 border-current"
                style={{ aspectRatio: value }}
              />
              {label}
            </Button>
          ))}
        </div>
        <Button
          className={"w-full"}
          onClick={() => setCrop(null)}
          variant="ghost"
        >
          Reset Crop
        </Button>
      </section>

      {/* key remounts the form whenever size changes (undo/redo/resize), so it never shows stale numbers */}
      <ResizeForm key={`${size.width}x${size.height}`} />
    </div>
  );
}

function FreeCrop() {
  const isCropping = useEditorStore((s) => s.cropDraft !== null);
  const setCropDraft = useEditorStore((s) => s.setCropDraft);
  const applyCrop = useEditorStore((s) => s.applyCrop);

  // leaving this panel cancels a crop that was not applied
  useEffect(() => () => setCropDraft(null), [setCropDraft]);

  if (!isCropping) {
    return (
      <Button
        className="w-full"
        onClick={() =>
          setCropDraft({ x: 0.1, y: 0.1, width: 0.8, height: 0.8 })
        }
        variant="outline"
      >
        <Icons.crop />
        Free crop
      </Button>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-2">
      <Button onClick={() => setCropDraft(null)} variant="outline">
        Cancel
      </Button>
      <Button onClick={applyCrop}>Apply</Button>
    </div>
  );
}

function ResizeForm() {
  const size = useEditorStore((s) => s.present.size);
  const resize = useEditorStore((s) => s.resize);
  const [w, setW] = useState(Math.round(size.width));
  const [h, setH] = useState(Math.round(size.height));
  const [lock, setLock] = useState(true);
  const ratio = size.width / size.height;

  return (
    <section className="space-y-2">
      <h3 className="text-sm font-medium">Resize</h3>
      <div className="grid grid-cols-2 gap-2">
        <Input
          min={1}
          onChange={(e) => {
            const v = Number(e.target.value);
            setW(v);
            if (lock) {
              setH(Math.round(v / ratio));
            }
          }}
          type="number"
          value={w}
        />
        <Input
          min={1}
          onChange={(e) => {
            const v = Number(e.target.value);
            setH(v);
            if (lock) {
              setW(Math.round(v * ratio));
            }
          }}
          type="number"
          value={h}
        />
      </div>
      <label className="flex items-center gap-2 text-sm">
        <input
          checked={lock}
          onChange={(e) => setLock(e.target.checked)}
          type="checkbox"
        />
        Lock aspect ratio
      </label>
      <Button
        className="w-full"
        disabled={w < 1 || h < 1}
        onClick={() => resize(w, h)}
      >
        Apply size
      </Button>
    </section>
  );
}
