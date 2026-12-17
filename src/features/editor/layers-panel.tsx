"use client";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { useEditorStore } from "@/store/editorStore";

const STICKERS = ["😀", "😎", "🔥", "❤️", "⭐", "🎉", "🌈", "🐶"];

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
        <div className="grid grid-cols-4 gap-2">
          {STICKERS.map((s) => (
            <Button
              key={s}
              onClick={() =>
                addLayer({
                  id: crypto.randomUUID(),
                  type: "sticker",
                  src: s,
                  x: 360,
                  y: 220,
                  scale: 1,
                  rotation: 0,
                })
              }
              variant="outline"
            >
              {s}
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
              {l.type === "text" ? l.text || "(empty text)" : l.src}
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

              <Slider
                max={160}
                min={12}
                onValueChange={(v) => {
                  beginEdit();
                  liveLayer(selected.id, {
                    fontSize: Array.isArray(v) ? v[0] : v,
                  });
                }}
                onValueCommitted={endEdit}
                step={1}
                value={selected.fontSize}
              />
            </>
          )}

          {selected.type === "sticker" && (
            <Slider
              max={4}
              min={0.5}
              onValueChange={(v) => {
                beginEdit();
                liveLayer(selected.id, {
                  scale: Array.isArray(v) ? v[0] : v,
                });
              }}
              onValueCommitted={endEdit}
              step={0.1}
              value={selected.scale}
            />
          )}
          <Slider
            max={180}
            min={-180}
            onValueChange={(v) => {
              beginEdit();
              liveLayer(selected.id, { rotation: Array.isArray(v) ? v[0] : v });
            }}
            onValueCommitted={endEdit}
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
