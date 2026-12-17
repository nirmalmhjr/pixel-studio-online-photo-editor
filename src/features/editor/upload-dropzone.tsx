"use client";
import { useRef, useState } from "react";
import { useEditorStore } from "@/store/editorStore";

export function UploadDropzone() {
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInput = useRef<HTMLInputElement>(null);
  const setImage = useEditorStore((s) => s.setImage);

  const handleFile = (file: File | undefined) => {
    if (!file) {
      return;
    }
    if (!file.type.startsWith("image/")) {
      setError("Please choose an image file.");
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
        {error && (
          <span className="text-destructive mt-2 text-sm">{error}</span>
        )}
      </button>
      <input
        accept="image/*"
        hidden
        onChange={(e) => handleFile(e.target.files?.[0])}
        ref={fileInput}
        type="file"
      />
    </>
  );
}
