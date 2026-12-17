'use client'
import { Icons } from "@/components/shared/icons"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Slider } from "@/components/ui/slider"
import { useEditorStore } from "@/store/editorStore"
import { useEffect } from "react"

const STICKERS = ['😀', '😎', '🔥', '❤️', '⭐', '🎉', '🌈', '🐶']

export function LayersPanel(){
    const layers = useEditorStore(s => s.present.layers)
    const selectedId = useEditorStore(s => s.selectedId)
    const addLayer = useEditorStore(s => s.addLayer)
    const liveLayer = useEditorStore(s => s.liveLayer)
    const deleteLayer = useEditorStore(s => s.deleteLayer)
    const beginEdit = useEditorStore(s => s.beginEdit)
    const endEdit = useEditorStore(s => s.endEdit)
    const select = useEditorStore(s => s.select)


    const selected = layers.find((l)=> l.id === selectedId) ?? null

useEffect(() => {
  const onKey = (e: KeyboardEvent) => {
    const tag = (e.target as HTMLElement).tagName
    if (tag === 'INPUT' || tag === 'TEXTAREA') return // don't delete while typing
    if ((e.key === 'Delete' || e.key === 'Backspace') && selectedId) {
      e.preventDefault()
      deleteLayer(selectedId)
    }
  }
  window.addEventListener('keydown', onKey)
  return () => window.removeEventListener('keydown', onKey)
}, [selectedId, deleteLayer])

    return(
        <div className="space-y-4">
            <section className="space-y-2">
                <h3 className="text-sm font-medium">Text</h3>
                <Button
                variant="outline"
                className="w-full"
                onClick={()=>{
                    addLayer({
                        id: crypto.randomUUID(),
                        type:'text',
                        text:'your text here',
                        x:300,
                        y:240,
                        fontSize:40,
                        fill:"#ff3b30",
                        rotation:0
                        })
                }}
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
                    variant="outline"
                    onClick={() =>
                        addLayer({
                        id: crypto.randomUUID(),
                        type: 'sticker',
                        src: s,
                        x: 360,
                        y: 220,
                        scale: 1,
                        rotation: 0,
                        })
                    }
                    >
                    {s}
                    </Button>
                ))}
                </div>
            </section>

            <section className="space-y-2">
  <h3 className="text-sm font-medium">Layers</h3>
  {layers.length === 0 && (
    <p className="text-sm text-muted-foreground">Nothing added yet</p>
  )}
  {layers.map((l) => (
    <div
      key={l.id}
      className={`flex items-center gap-2 rounded-md border p-2 text-sm ${
        l.id === selectedId ? 'border-primary bg-muted' : ''
      }`}
    >
      <div
        role="button"
        tabIndex={0}
        className="flex-1 cursor-pointer truncate"
        onClick={() => select(l.id)}
      >
        {l.type === 'text' ? (l.text || '(empty text)') : l.src}
      </div>
      <Button size="sm" variant="ghost" onClick={() => deleteLayer(l.id)}>
        Remove
      </Button>
    </div>
  ))}
</section>

            {/* if text or sticker is selected */}
            {selected && (
                <section className="space-y-3 rounded-md border p-3">
                  <h3 className="text-sm font-medium">Selected {selected.type}</h3>

                  {selected.type === 'text' &&(
                    <>
                        <Input
                            value = {selected.text}
                            onFocus={beginEdit}
                            onChange={(e)=>liveLayer(selected.id,{text: e.target.value})}
                            onBlur={endEdit}
                        />
                        <input 
                        
                        type="color"
                        value={selected.fill}
                        onFocus={beginEdit}
                        onChange={(e)=>liveLayer(selected.id,{fill: e.target.value})}
                        onBlur={endEdit}
                        />
                       
                       <Slider
                        min={12}
                        max={160}
                        step={1}
                        value={selected.fontSize}
                        onValueChange={(v)=>{
                            beginEdit()
                            liveLayer(selected.id,{fontSize: Array.isArray(v) ? v[0] : v})
                        }}
                        onValueCommitted={endEdit}
                       />
                    </>
                  )}

                  {selected.type === 'sticker' && (
                    <>
                    <Slider
                        min={0.5}
                        max={4}
                        step={0.1}
                        value={selected.scale}
                        onValueChange={(v)=>{
                            beginEdit()
                            liveLayer(selected.id,{scale: Array.isArray(v) ? v[0] : v})
                        }}
                        onValueCommitted={endEdit}
                    />
                  
                    </>
                  )}
                    <Slider
                        min={-180}
                        max={180}
                        step={1}
                        value={selected.rotation}
                        onValueChange={(v)=>{
                            beginEdit()
                            liveLayer(selected.id,{rotation: Array.isArray(v) ? v[0] : v})
                        }}
                        onValueCommitted={endEdit}
                    />

                    <Button variant='destructive'className="w-full" onClick={()=>deleteLayer(selected.id)}>
                        {/* <Icons.trash className='size-6 text-red-500'/> */}
                        Delete
                        </Button>
                </section>
            )}
        </div>
    )
}