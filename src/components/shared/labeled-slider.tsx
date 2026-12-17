"use client";
import { useId } from "react";
import { Slider } from "@/components/ui/slider";

interface LabeledSliderProps {
  // what to show next to the label, when it differs from the real value
  display?: number;
  label: string;
  max: number;
  min: number;
  onChange: (value: number) => void;
  onCommit: () => void;
  step: number;
  value: number;
}

export function LabeledSlider({
  display,
  label,
  max,
  min,
  onChange,
  onCommit,
  step,
  value,
}: LabeledSliderProps) {
  const labelId = useId();

  return (
    <div className="space-y-1">
      <div className="flex justify-between text-sm">
        <span id={labelId}>{label}</span>
        <span className="text-muted-foreground tabular-nums">
          {display ?? value}
        </span>
      </div>
      <Slider
        aria-labelledby={labelId}
        max={max}
        min={min}
        onValueChange={(v) => onChange(Array.isArray(v) ? v[0] : v)}
        onValueCommitted={onCommit}
        step={step}
        value={value}
      />
    </div>
  );
}
