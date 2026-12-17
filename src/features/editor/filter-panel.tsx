import Image from "next/image";
import { useEditorStore } from "@/store/editorStore";
import type { FilterName } from "@/types/editor";

// preview classes are the CSS version of the filters used on the canvas
const FILTERS: { name: FilterName; preview: string }[] = [
  { name: "none", preview: "" },
  { name: "grayscale", preview: "grayscale" },
  { name: "sepia", preview: "sepia" },
  { name: "invert", preview: "invert" },
];

export function FilterPanel() {
  const imageSrc = useEditorStore((s) => s.present.imageSrc);
  const active = useEditorStore((s) => s.present.filter);
  const setFilter = useEditorStore((s) => s.setFilter);

  return (
    <div className="grid grid-cols-2 gap-3">
      {FILTERS.map(({ name, preview }) => (
        <button
          aria-pressed={active === name}
          className="group cursor-pointer space-y-1 disabled:cursor-default disabled:opacity-50"
          disabled={!imageSrc}
          key={name}
          onClick={() => setFilter(name)}
          type="button"
        >
          <span className="bg-muted group-aria-pressed:border-primary block aspect-square overflow-hidden rounded-lg border-2 border-transparent">
            {imageSrc && (
              <Image
                alt=""
                className={`size-full object-cover ${preview}`}
                height={128}
                src={imageSrc}
                width={128}
              />
            )}
          </span>
          <span className="text-muted-foreground group-aria-pressed:text-foreground block text-xs capitalize">
            {name}
          </span>
        </button>
      ))}
    </div>
  );
}
