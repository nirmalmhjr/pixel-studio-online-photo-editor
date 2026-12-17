
import { useEditorStore } from "@/store/editorStore";
import { stageRef } from "./stage-ref";

type RenderOptions ={
    maxSize?:number;
    mimeType?: string;
    quality?: number;
}

export async function renderImage(opts: RenderOptions = {}){
    // deselec the bg color when downloading
    useEditorStore.getState().select(null)
    await new Promise((r)=> requestAnimationFrame(()=> requestAnimationFrame(r)))

    const {stage, region} = stageRef
    if(!stage || !region) return null

    let pixelRatio = region.pixelRatio
    if(opts.maxSize){
        const longest= Math.max(region.width, region.height) * pixelRatio
        if (longest > opts.maxSize) {
            pixelRatio = (pixelRatio * opts.maxSize) / longest
        }
    }

    return stage.toDataURL({
        ...region,
        mimeType: opts.mimeType || 'image/png', 
        pixelRatio, 
        quality: opts.quality})
}

export async function downloadImage(filename = 'pixel-studio.png'){

    const url = await renderImage()
    if(!url) return
    const a = document.createElement('a')
    a.href = url
    a.download = filename
    a.click()
}