'use client'

import { useEditorStore } from "@/store/editorStore"
import { Layer as KonvaLayer, Text } from "react-konva"

export function OverlayLayer(){
    const layers = useEditorStore(s => s.present.layers)
    const select = useEditorStore(s => s.select)
    const updateLayer = useEditorStore(s => s.updateLayer)

    const selectedId = useEditorStore(s => s.selectedId)

    return(
        <KonvaLayer>
            {
                layers.map((l)=>(
                    l.type === 'text' ? (
                        <Text
                        key={l.id}
                        text={l.text}
                        x={l.x}
                        y={l.y}
                        fontSize={l.fontSize}
                        fill={l.fill}
                        rotation={l.rotation}
                        draggable
                        onClick={()=>select(l.id)}
                        onTap={() => select(l.id)}
                        onDragStart={() => select(l.id)}
                        onDragEnd={(e)=> updateLayer(l.id,{ x: e.target.x(), y:e.target.y()})}
                        shadowColor="#2563eb"
                        shadowBlur={12}
                        shadowEnabled={l.id === selectedId}
                        />
                    ):(
                        <Text
                            key={l.id}
                            text={l.src}
                            x={l.x} 
                            y={l.y}
                            fontSize={64 * l.scale}
                            rotation={l.rotation}
                            draggable
                            onClick={() => select(l.id)}
                            onTap={() => select(l.id)}
                            onDragStart={() => select(l.id)}
                            onDragEnd={(e) => updateLayer(l.id, { x: e.target.x(), y: e.target.y() })}
                            shadowColor="#2563eb"
                            shadowBlur={12}
                            shadowEnabled={l.id === selectedId}
                        />
                    )
                ))
            }

        </KonvaLayer>
    )

}