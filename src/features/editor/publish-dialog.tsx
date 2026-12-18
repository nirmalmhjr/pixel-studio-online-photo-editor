"use client";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { downloadImage, renderImage } from "@/lib/export";
import { useEditorStore } from "@/store/editorStore";
import { useSocialStore } from "@/store/socialStore";

export function PublishDialog() {
  const router = useRouter();
  const hasImage = useEditorStore((s) => s.present.imageSrc !== null);
  const publish = useSocialStore((s) => s.publish);

  const [open, setOpen] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const [caption, setCaption] = useState("");

  const openPreview = async () => {
    // small jpeg: localStorage only holds about 5 MB
    const url = await renderImage({
      maxSize: 1080,
      mimeType: "image/jpeg",
      quality: 0.85,
    });
    if (!url) {
      return;
    }
    setPreview(url);
    setOpen(true);
  };

  const handlePublish = () => {
    if (!preview) {
      return;
    }
    publish(preview, caption.trim());
    setOpen(false);
    setCaption("");
    router.push("/feed");
  };

  return (
    <>
      <Button disabled={!hasImage} onClick={openPreview}>
        <span className="sm:hidden">Publish</span>
        <span className="hidden sm:inline">Preview &amp; Publish</span>
      </Button>

      <Dialog onOpenChange={setOpen} open={open}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Preview</DialogTitle>
            <DialogDescription>
              This is exactly what will be posted.
            </DialogDescription>
          </DialogHeader>

          {preview && (
            <Image
              alt="Preview of your edit"
              className="max-h-80 w-full rounded-md object-contain"
              height={1080}
              src={preview}
              width={1080}
            />
          )}

          <Input
            onChange={(e) => setCaption(e.target.value)}
            placeholder="Write a caption..."
            value={caption}
          />

          <DialogFooter>
            <Button onClick={() => downloadImage()} variant="outline">
              Download PNG
            </Button>
            <Button onClick={handlePublish}>Publish</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
