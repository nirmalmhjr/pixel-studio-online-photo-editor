"use client";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useEditorStore } from "@/store/editorStore";

import { AdjustPanel } from "./adjust-panel";
import CanvasStage from "./canvas-stage";
import { FilterPanel } from "./filter-panel";
import { LayersPanel } from "./layers-panel";
import { TopBar } from "./top-bar";
import { TransformPanel } from "./transform-panel";
import { UploadDropzone } from "./upload-dropzone";

export function EditorShell() {
  const hasImage = useEditorStore((s) => s.present.imageSrc !== null);

  return (
    <div className="flex h-[calc(100vh-3rem)] flex-col">
      <TopBar />
      <div className="flex min-h-0 flex-1">
        <aside className="w-16 border-r p-2">{/* tool rail, later */}</aside>

        <main className="flex flex-1 items-center justify-center">
          {hasImage ? <CanvasStage /> : <UploadDropzone />}
        </main>

        <aside className="w-80 overflow-y-auto border-l p-4">
          <Tabs defaultValue="transform">
            <TabsList className="w-full">
              <TabsTrigger className="text-xs" value="transform">
                Transform
              </TabsTrigger>
              <TabsTrigger className="text-xs" value="adjust">
                Adjust
              </TabsTrigger>
              <TabsTrigger className="text-xs" value="filters">
                Filters
              </TabsTrigger>
              <TabsTrigger className="text-xs" value="layers">
                Layers
              </TabsTrigger>
            </TabsList>

            <TabsContent className="pt-4" value="transform">
              <TransformPanel />
            </TabsContent>
            <TabsContent className="pt-4" value="adjust">
              <AdjustPanel />
            </TabsContent>
            <TabsContent className="pt-4" value="filters">
              <FilterPanel />
            </TabsContent>
            <TabsContent className="pt-4" value="layers">
              <LayersPanel />
            </TabsContent>
          </Tabs>
        </aside>
      </div>
    </div>
  );
}
