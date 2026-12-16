import { useEditorStore } from "@/src/store/editorStore";


const CONTROLS = [
  { key: 'brightness', label: 'Brightness', min: -1, max: 1, step: 0.01 },
  { key: 'contrast', label: 'Contrast', min: -100, max: 100, step: 1 },
  { key: 'saturation', label: 'Saturation', min: -2, max: 10, step: 0.1 },
] as const;

export function AdjustPanel() {
    const adjustments = useEditorStore(state => state.present.adjustments)
    const beginEdit = useEditorStore(state => state.beginEdit)
    const liveAdjustment = useEditorStore(state => state.liveAdjustment)
    const endEdit = useEditorStore(state => state.endEdit)

    return (
        <div>
            {CONTROLS.map((control)=>(
                <label key={control.key} className="block text-sm">
                    {control.label}
                    <input
                        type="range"
                        min={control.min}
                        max={control.max}
                        step={control.step}
                        value={adjustments[control.key]}
                        onPointerDown={beginEdit}
                        onChange={(e) => liveAdjustment(control.key, Number(e.target.value))}
                        onPointerUp={endEdit}
                    />
                    </label>
            ))}
        </div>
    )
    
}