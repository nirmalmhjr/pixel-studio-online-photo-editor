import { Slider } from "@/components/ui/slider";
import { useEditorStore } from "@/store/editorStore";

const CONTROLS = [
  { key: "brightness", label: "Brightness", min: -1, max: 1, step: 0.01 },
  { key: "contrast", label: "Contrast", min: -100, max: 100, step: 1 },
  { key: "saturation", label: "Saturation", min: -2, max: 10, step: 0.1 },
] as const;

export function AdjustPanel() {
  const adjustments = useEditorStore((state) => state.present.adjustments);
  const beginEdit = useEditorStore((state) => state.beginEdit);
  const liveAdjustment = useEditorStore((state) => state.liveAdjustment);
  const endEdit = useEditorStore((state) => state.endEdit);
  // const editBase = useEditorStore(state => state.editBase)

  return (
    <div className="space-y-4">
      {CONTROLS.map((control) => (
        <div className="space-y-2 text-sm" key={control.key}>
          <span className="block text-sm" id={`${control.key}-label`}>
            {control.label}
            <Slider
              aria-labelledby={`${control.key}-label`}
              max={control.max}
              min={control.min}
              onValueChange={(value) => {
                beginEdit();
                liveAdjustment(
                  control.key,
                  Array.isArray(value) ? value[0] : value
                );
              }}
              onValueCommitted={endEdit}
              step={control.step}
              value={adjustments[control.key]}
            />
          </span>
        </div>
      ))}
    </div>
  );
}
