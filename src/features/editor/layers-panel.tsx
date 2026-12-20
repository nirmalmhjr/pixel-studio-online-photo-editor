"use client";
import Image from "next/image";
import { useEffect } from "react";
import { LabeledSlider } from "@/components/shared/labeled-slider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useEditorStore } from "@/store/editorStore";

// Microsoft Fluent Emoji (MIT), see public/stickers/LICENSE
const STICKERS = [
  "grinning_face",
  "smiling_face_with_sunglasses",
  "fire",
  "red_heart",
  "star",
  "party_popper",
  "rainbow",
  "dog_face",
  "sparkles",
  "crown",
  "rocket",
  "balloon",
  "birthday_cake",
  "wrapped_gift",
  "trophy",
  "cat_face",
  "unicorn",
  "panda",
  "butterfly",
  "cherry_blossom",
  "sunflower",
  "pizza",
  "hot_beverage",
  "camera",
].map((id) => ({
  name: id.replaceAll("_", " "),
  src: `/stickers/${id}_3d.png`,
}));

export function LayersPanel() {
  const layers = useEditorStore((s) => s.present.layers);
  const selectedId = useEditorStore((s) => s.selectedId);
  const addLayer = useEditorStore((s) => s.addLayer);
  const liveLayer = useEditorStore((s) => s.liveLayer);
  const deleteLayer = useEditorStore((s) => s.deleteLayer);
  const beginEdit = useEditorStore((s) => s.beginEdit);
  const endEdit = useEditorStore((s) => s.endEdit);
  const select = useEditorStore((s) => s.select);

  const selected = layers.find((l) => l.id === selectedId) ?? null;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement).tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") {
        return; // don't delete while typing
      }
      if ((e.key === "Delete" || e.key === "Backspace") && selectedId) {
        e.preventDefault();
        deleteLayer(selectedId);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedId, deleteLayer]);

  return (
    <div className="space-y-4">
      <section className="space-y-2">
        <h3 className="text-sm font-medium">Text</h3>
        <Button
          className="w-full"
          onClick={() => {
            addLayer({
              id: crypto.randomUUID(),
              type: "text",
              text: "your text here",
              x: 300,
              y: 240,
              fontSize: 40,
              fill: "#ff3b30",
              rotation: 0,
            });
          }}
          variant="outline"
        >
          Add Text
        </Button>
      </section>

      {/* stickers */}
      <section className="space-y-2">
        <h3 className="text-sm font-medium">Stickers</h3>
        <div className="side:grid-cols-4 grid grid-cols-6 gap-2 sm:grid-cols-8">
          {STICKERS.map(({ name, src }) => (
            <Button
              aria-label={`Add ${name} sticker`}
              className="aspect-square h-auto p-1"
              key={src}
              onClick={() =>
                addLayer({
                  id: crypto.randomUUID(),
                  type: "sticker",
                  src,
                  x: 360,
                  y: 220,
                  scale: 1,
                  rotation: 0,
                })
              }
              variant="outline"
            >
              <Image alt="" height={48} src={src} width={48} />
            </Button>
          ))}
        </div>
      </section>

      <section className="space-y-2">
        <h3 className="text-sm font-medium">Layers</h3>
        {layers.length === 0 && (
          <p className="text-muted-foreground text-sm">Nothing added yet</p>
        )}
        {layers.map((l) => (
          <div
            className={`flex items-center gap-2 rounded-md border p-2 text-sm ${
              l.id === selectedId ? "border-primary bg-muted" : ""
            }`}
            key={l.id}
          >
            <button
              className="flex-1 cursor-pointer truncate text-left"
              onClick={() => select(l.id)}
              type="button"
            >
              {l.type === "text" ? (
                l.text || "(empty text)"
              ) : (
                <Image alt="sticker" height={24} src={l.src} width={24} />
              )}
            </button>
            <Button onClick={() => deleteLayer(l.id)} size="sm" variant="ghost">
              Remove
            </Button>
          </div>
        ))}
      </section>

      {/* if text or sticker is selected */}
      {selected && (
        <section className="space-y-3 rounded-md border p-3">
          <h3 className="text-sm font-medium">Selected {selected.type}</h3>

          {selected.type === "text" && (
            <>
              <Input
                onBlur={endEdit}
                onChange={(e) =>
                  liveLayer(selected.id, { text: e.target.value })
                }
                onFocus={beginEdit}
                value={selected.text}
              />
              <input
                onBlur={endEdit}
                onChange={(e) =>
                  liveLayer(selected.id, { fill: e.target.value })
                }
                onFocus={beginEdit}
                type="color"
                value={selected.fill}
              />

              <LabeledSlider
                label="Size"
                max={160}
                min={12}
                onChange={(fontSize) => {
                  beginEdit();
                  liveLayer(selected.id, { fontSize });
                }}
                onCommit={endEdit}
                step={1}
                value={selected.fontSize}
              />
            </>
          )}

          {selected.type === "sticker" && (
            <LabeledSlider
              label="Size"
              max={4}
              min={0.5}
              onChange={(scale) => {
                beginEdit();
                liveLayer(selected.id, { scale });
              }}
              onCommit={endEdit}
              step={0.1}
              value={selected.scale}
            />
          )}
          <LabeledSlider
            label="Rotation"
            max={180}
            min={-180}
            onChange={(rotation) => {
              beginEdit();
              liveLayer(selected.id, { rotation });
            }}
            onCommit={endEdit}
            step={1}
            value={selected.rotation}
          />

          <Button
            className="w-full"
            onClick={() => deleteLayer(selected.id)}
            variant="destructive"
          >
            {/* <Icons.trash className='size-6 text-red-500'/> */}
            Delete
          </Button>
        </section>
      )}
    </div>
  );
}
