'use client'
import { useEditorStore } from '@/store/editorStore';
import { TopBar } from './top-bar';

import { AdjustPanel } from './adjust-panel';
import { FilterPanel } from './filter-panel';
import CanvasStage from './canvas-stage';
import { UploadDropzone } from './upload-dropzone';
import { TransformPanel } from './transform-panel';
import { LayersPanel } from './layers-panel';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export function EditorShell() {
  const hasImage = useEditorStore((s) => s.present.imageSrc !== null);


   return (
  <div className="flex h-screen flex-col">
    <TopBar />
    <div className="flex min-h-0 flex-1">
      <aside className="w-16 border-r p-2">{/* tool rail, later */}</aside>

      <main className="flex flex-1 items-center justify-center">
        {hasImage ? <CanvasStage /> : <UploadDropzone />}
      </main>

      <aside className="w-80 overflow-y-auto border-l p-4">
        <Tabs defaultValue="transform">
          <TabsList className="w-full">
            <TabsTrigger value="transform" className="text-xs">Transform</TabsTrigger>
            <TabsTrigger value="adjust" className="text-xs">Adjust</TabsTrigger>
            <TabsTrigger value="filters" className="text-xs">Filters</TabsTrigger>
            <TabsTrigger value="layers" className="text-xs">Layers</TabsTrigger>
          </TabsList>

          <TabsContent value="transform" className="pt-4"><TransformPanel /></TabsContent>
          <TabsContent value="adjust" className="pt-4"><AdjustPanel /></TabsContent>
          <TabsContent value="filters" className="pt-4"><FilterPanel /></TabsContent>
          <TabsContent value="layers" className="pt-4"><LayersPanel /></TabsContent>
        </Tabs>
      </aside>
    </div>
  </div>
);

}