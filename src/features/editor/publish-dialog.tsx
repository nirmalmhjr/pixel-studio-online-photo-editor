'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { useEditorStore } from '@/store/editorStore'
import { useSocialStore } from '@/store/socialStore'
import { downloadImage, renderImage } from '@/lib/export'

export function PublishDialog() {
  const router = useRouter()
  const hasImage = useEditorStore((s) => s.present.imageSrc !== null)
  const publish = useSocialStore((s) => s.publish)

  const [open, setOpen] = useState(false)
  const [preview, setPreview] = useState<string | null>(null)
  const [caption, setCaption] = useState('')

  const openPreview = async () => {
    // small jpeg: localStorage only holds about 5 MB
    const url = await renderImage({ maxSize: 1080, mimeType: 'image/jpeg', quality: 0.85 })
    if (!url) return
    setPreview(url)
    setOpen(true)
  }

  const handlePublish = () => {
    if (!preview) return
    publish(preview, caption.trim())
    setOpen(false)
    setCaption('')
    router.push('/feed')
  }

  return (
    <>
      <Button disabled={!hasImage} onClick={openPreview}>
        Preview &amp; Publish
      </Button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Preview</DialogTitle>
            <DialogDescription>This is exactly what will be posted.</DialogDescription>
          </DialogHeader>

          {preview && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={preview} alt="Preview of your edited photo" className="max-h-80 w-full rounded-md object-contain" />
          )}

          <Input
            placeholder="Write a caption..."
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
          />

          <DialogFooter>
            <Button variant="outline" onClick={() => downloadImage()}>
              Download PNG
            </Button>
            <Button onClick={handlePublish}>Publish</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}