
import { useEditorStore } from "@/store/editorStore";
import { stageRef } from "./stage-ref";

export async function downloadImage(filename = 'pixel-studio.png'){

    //deselect the bg color when downloading
    useEditorStore.getState().select(null)
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)))

    const {stage, region} = stageRef
    if(!stage || !region) return

    const url = stage.toDataURL({...region, mimeType: 'image/png'})

    const a = document.createElement('a')
    a.href = url
    a.download = filename
    a.click()
}