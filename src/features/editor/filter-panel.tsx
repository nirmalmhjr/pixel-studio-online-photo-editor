import { Button } from "@/components/ui/button";
import { useEditorStore } from "@/store/editorStore";
import type { FilterName } from "@/types/editor";

const FILTERS: FilterName[] = ["none", "grayscale", "sepia", "invert"];

export function FilterPanel() {
  const active = useEditorStore((s) => s.present.filter);
  const setFilter = useEditorStore((s) => s.setFilter);

  return (
    <div className="grid grid-cols-2 gap-2">
      {FILTERS.map((f) => (
        <Button
          className="capitalize"
          key={f}
          onClick={() => setFilter(f)}
          variant={active === f ? "default" : "outline"}
        >
          {f}
        </Button>
      ))}
    </div>
  );
}
