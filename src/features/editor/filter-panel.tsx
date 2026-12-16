import { useEditorStore } from '@/src/store/editorStore';
import type { FilterName } from '@/src/types/editor';

const FILTERS: FilterName[] = ['none', 'grayscale', 'sepia', 'invert'];

export function FilterPanel() {
  const active = useEditorStore((s) => s.present.filter);
  const setFilter = useEditorStore((s) => s.setFilter);

  return (
    <div className="grid grid-cols-2 gap-2">
      {FILTERS.map((f) => (
        <button
          key={f}
          onClick={() => setFilter(f)}
          className={`rounded border px-3 py-2 text-sm capitalize ${
            active === f ? 'bg-blue-600 text-white' : 'bg-white'
          }`}
        >
          {f}
        </button>
      ))}
    </div>
  );
}