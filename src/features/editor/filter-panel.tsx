import Image from "next/image";
import { FILTERS } from "@/lib/filters";
import { useEditorStore } from "@/store/editorStore";

export function FilterPanel() {
  const imageSrc = useEditorStore((s) => s.present.imageSrc);
  const active = useEditorStore((s) => s.present.filter);
  const setFilter = useEditorStore((s) => s.setFilter);

  return (
    <div className="side:grid-cols-2 grid grid-cols-3 gap-3 sm:grid-cols-5">
      {FILTERS.map(({ name, css }) => (
        <button
          aria-pressed={active === name}
          className="group cursor-pointer space-y-1"
          key={name}
          onClick={() => setFilter(name)}
          type="button"
        >
          <span className="bg-muted group-aria-pressed:border-primary block aspect-square overflow-hidden rounded-lg border-2 border-transparent">
            {imageSrc && (
              <Image
                alt=""
                className="size-full object-cover"
                height={128}
                src={imageSrc}
                style={{ filter: css }}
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
