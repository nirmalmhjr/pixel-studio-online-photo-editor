'use client'
import { useEditorStore } from '@/store/editorStore';
import { TopBar } from './top-bar';

import { AdjustPanel } from './adjust-panel';
import { FilterPanel } from './filter-panel';
import CanvasStage from './canvas-stage';
import { UploadDropzone } from './upload-dropzone';
import { TransformPanel } from './transform-panel';

export function EditorShell() {
  const hasImage = useEditorStore((s) => s.present.imageSrc !== null);

  return (
    <div className="flex h-screen flex-col">
      <TopBar />
      <div className="flex flex-1">
        <aside className="w-16 border-r p-2">{/* tool rail, later */}</aside>
        <main className="flex flex-1 items-center justify-center">
          {hasImage ? <CanvasStage /> : <UploadDropzone />}
        </main>
        <aside className="w-72 space-y-6 border-l p-4">
          <TransformPanel />
          <TransformPanel />
          <AdjustPanel />
          <FilterPanel />
        </aside>
      </div>
    </div>
  );
}