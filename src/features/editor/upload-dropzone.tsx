'use client'
import { useRef, useState } from 'react';
import { useEditorStore } from '@/src/store/editorStore';

export function UploadDropzone() {
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInput = useRef<HTMLInputElement>(null);
  const setImage = useEditorStore((s) => s.setImage);

  const handleFile = (file: File | undefined) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setError('Please choose an image file.');
      return;
    }
    setError(null);
    const url = URL.createObjectURL(file);
    const img = new window.Image();
    img.onload = () => setImage(url, img.naturalWidth, img.naturalHeight);
    img.onerror = () => setError('Could not read that image.');
    img.src = url;
  };

  return (
    <div
      onClick={() => fileInput.current?.click()}
      onDragOver={(e) => {
        e.preventDefault(); // required, otherwise the browser refuses the drop
        setIsDragging(true);
      }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={(e) => {
        e.preventDefault();
        setIsDragging(false);
        handleFile(e.dataTransfer.files[0]);
      }}
      className={`flex h-80 w-[32rem] cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed ${
        isDragging ? 'border-blue-600 bg-blue-50' : 'border-gray-300'
      }`}
    >
      <p className="text-lg">Drag and drop a photo here</p>
      <p className="text-sm text-gray-500">or click to browse</p>
      {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
      <input
        ref={fileInput}
        type="file"
        accept="image/*"
        hidden
        onChange={(e) => handleFile(e.target.files?.[0])}
      />
    </div>
  );
}