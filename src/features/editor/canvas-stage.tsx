'use client'

import { useEditorStore } from '@/store/editorStore'
import Konva from 'konva';
import React, { useEffect, useRef } from 'react'
import { Layer, Stage, Image as KonvaImage } from 'react-konva';
import useImage from 'use-image';


const STAGE_W = 800;
const STAGE_H = 520;

const PRESET_FILTERS = {
  none: [],
  grayscale: [Konva.Filters.Grayscale],
  sepia: [Konva.Filters.Sepia],
  invert: [Konva.Filters.Invert],
};

export default function CanvasStage() {
    const {imageSrc, size,rotation, adjustments, filter} = useEditorStore(state => state.present)

    const [img] = useImage(imageSrc ?? '')
    const imageRef=  useRef(null as Konva.Image | null)

    // scale so the image fits the stage, keeping its aspect ratio
    const scale = size.width && size.height ? Math.min(STAGE_W / size.width, STAGE_H / size.height) : 1

    const filters = [
        Konva.Filters.Brightness,
        Konva.Filters.Contrast,
        Konva.Filters.HSL,
        ...PRESET_FILTERS[filter],

    ]

    //konva filters run on a cached node, so re-cache when things change
    useEffect(()=>{
        const node = imageRef.current
        if(!node || !img) return
        node.cache()
        node.getLayer()?.batchDraw()
    },[img, adjustments, filter , size])
    
  

  return (
    <Stage width={STAGE_W} height={STAGE_H}>
      <Layer>
        {img && (
          <KonvaImage
            ref={imageRef}
            image={img}
            width={size.width}
            height={size.height}
            filters={filters}
            brightness={1 + adjustments.brightness}
            contrast={adjustments.contrast}
            saturation={adjustments.saturation}
            x={(STAGE_W - size.width * scale) / 2}
            y={(STAGE_H - size.height * scale) / 2}
            scaleX={scale}
            scaleY={scale}
          />
        )}
      </Layer>
    </Stage>
  );
}

