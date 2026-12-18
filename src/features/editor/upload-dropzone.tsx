"use client";
import { useRef, useState } from "react";
import { useEditorStore } from "@/store/editorStore";

const ACCEPTED_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
  "image/avif",
];
const MAX_SIZE_MB = 5;

export function UploadDropzone() {
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInput = useRef<HTMLInputElement>(null);
  const setImage = useEditorStore((s) => s.setImage);

  const handleFile = (file: File | undefined) => {
    if (!file) {
      return;
    }
    if (!ACCEPTED_TYPES.includes(file.type)) {
      setError("Please choose a JPG, PNG, WebP, GIF or AVIF image.");
      return;
    }
    if (file.size > MAX_SIZE_MB * 1024 * 1024) {
      setError(`That image is larger than ${MAX_SIZE_MB} MB.`);
      return;
    }
    setError(null);
    const url = URL.createObjectURL(file);
    const img = new window.Image();
    img.onload = () => setImage(url, img.naturalWidth, img.naturalHeight);
    img.onerror = () => setError("Could not read that image.");
    img.src = url;
  };

  return (
    <>
      <button
        className={`flex h-80 w-[32rem] cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed ${
          isDragging ? "border-primary bg-primary/10" : "border-border"
        }`}
        onClick={() => fileInput.current?.click()}
        onDragLeave={() => setIsDragging(false)}
        onDragOver={(e) => {
          e.preventDefault(); // required, otherwise the browser refuses the drop
          setIsDragging(true);
        }}
        onDrop={(e) => {
          e.preventDefault();
          setIsDragging(false);
          handleFile(e.dataTransfer.files[0]);
        }}
        type="button"
      >
        <span className="text-lg">Drag and drop a photo here</span>
        <span className="text-muted-foreground text-sm">
          or click to browse
        </span>
        <span className="text-muted-foreground mt-3 text-xs">
          JPG, PNG, WebP, GIF or AVIF, up to {MAX_SIZE_MB} MB
        </span>
        {error && (
          <span className="text-destructive mt-2 text-sm">{error}</span>
        )}
      </button>
      <input
        accept={ACCEPTED_TYPES.join(",")}
        hidden
        onChange={(e) => {
          handleFile(e.target.files?.[0]);
          // lets the same file be picked again after an error
          e.target.value = "";
        }}
        ref={fileInput}
        type="file"
      />
    </>
  );
}
