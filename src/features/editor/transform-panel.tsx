"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { centeredCrop } from "@/lib/crop"
import { useEditorStore } from "@/store/editorStore"
import { useState } from "react"

const RATIOS = [
    {label: '1:1', value: 1},
    {label: '4:3', value: 4/3},
    {label: '16:9', value: 16/9},
    {label: '3:4', value: 3/4},
]


export function TransformPanel(){
    const size = useEditorStore(state => state.present.size)
    const rotate = useEditorStore(state => state.rotate)
    const setCrop = useEditorStore(state => state.setCrop)

    return (
        <div className=" space-y-4">
            <section className="space-y-2">
                <h3 className="text-sm font-medium">Rotate</h3>
                <div className="grid grid-cols-2 gap-2">
                    <Button variant="outline" onClick={() => rotate(-90)}>Left</Button>
                    <Button variant="outline" onClick={() => rotate(90)}>Right</Button>
                </div>
            </section>

             <section className="space-y-2">
                <h3 className="text-sm font-medium">Crop</h3>
                <div className="grid grid-cols-2 gap-2">
                    {RATIOS.map(({label, value})=>(
                        <Button key={label} variant="outline" onClick={() => setCrop(centeredCrop(size, value))}>{label}</Button>
                    ))}
                </div>
                <Button variant="ghost" className={'w-full'} onClick={() => setCrop(null)}>Reset Crop</Button>
             </section>

              {/* key remounts the form whenever size changes (undo/redo/resize), so it never shows stale numbers */}
      <ResizeForm key={`${size.width}x${size.height}`} />
        </div>
    )

}


function ResizeForm() {
  const size = useEditorStore((s) => s.present.size)
  const resize = useEditorStore((s) => s.resize)
  const [w, setW] = useState(Math.round(size.width))
  const [h, setH] = useState(Math.round(size.height))
  const [lock, setLock] = useState(true)
  const ratio = size.width / size.height

  return (
    <section className="space-y-2">
      <h3 className="text-sm font-medium">Resize</h3>
      <div className="grid grid-cols-2 gap-2">
        <Input
          type="number"
          min={1}
          value={w}
          onChange={(e) => {
            const v = Number(e.target.value)
            setW(v)
            if (lock) setH(Math.round(v / ratio))
          }}
        />
        <Input
          type="number"
          min={1}
          value={h}
          onChange={(e) => {
            const v = Number(e.target.value)
            setH(v)
            if (lock) setW(Math.round(v * ratio))
          }}
        />
      </div>
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" checked={lock} onChange={(e) => setLock(e.target.checked)} />
        Lock aspect ratio
      </label>
      <Button className="w-full" disabled={w < 1 || h < 1} onClick={() => resize(w, h)}>
        Apply size
      </Button>
    </section>
  )
}