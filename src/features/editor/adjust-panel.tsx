import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { useEditorStore } from "@/store/editorStore";

const CONTROLS = [
  { key: "brightness", label: "Brightness", min: -1, max: 1, step: 0.01 },
  { key: "contrast", label: "Contrast", min: -100, max: 100, step: 1 },
  { key: "saturation", label: "Saturation", min: -2, max: 2, step: 0.1 },
  { key: "hue", label: "Hue", min: 0, max: 359, step: 1 },
  { key: "blur", label: "Blur", min: 0, max: 4, step: 1 },
] as const;

export function AdjustPanel() {
  const adjustments = useEditorStore((state) => state.present.adjustments);
  const beginEdit = useEditorStore((state) => state.beginEdit);
  const liveAdjustment = useEditorStore((state) => state.liveAdjustment);
  const endEdit = useEditorStore((state) => state.endEdit);
  const resetAdjustments = useEditorStore((state) => state.resetAdjustments);

  const isChanged = CONTROLS.some(({ key }) => adjustments[key] !== 0);

  return (
    <div className="space-y-4">
      {CONTROLS.map((control) => (
        <div className="space-y-2" key={control.key}>
          <div className="flex justify-between text-sm">
            <span id={`${control.key}-label`}>{control.label}</span>
            <span className="text-muted-foreground tabular-nums">
              {/* the sliders have different ranges, brightness is shown as -100 to 100 */}
              {control.key === "brightness"
                ? Math.round(adjustments.brightness * 100)
                : adjustments[control.key]}
            </span>
          </div>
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
        </div>
      ))}

      <Button
        className="w-full"
        disabled={!isChanged}
        onClick={resetAdjustments}
        variant="outline"
      >
        Reset
      </Button>
    </div>
  );
}
