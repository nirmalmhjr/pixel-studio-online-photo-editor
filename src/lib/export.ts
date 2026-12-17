import { url } from "inspector";
import { stageRef } from "./stage-ref";

export function downloadImage(filename = 'pixel-studio.png'){
    const {stage, region} = stageRef
    if(!stage || !region) return

    const url = stage.toDataURL({...region, mimeType: 'image/png'})

    const a = document.createElement('a')
    a.href = url
    a.download = filename
    a.click()
}