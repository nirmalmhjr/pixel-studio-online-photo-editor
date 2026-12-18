"use client";
import { Icons } from "@/components/shared/icons";
import { SiteNav } from "@/components/shared/site-nav";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useEditorStore } from "@/store/editorStore";

import { AdjustPanel } from "./adjust-panel";
import CanvasStage from "./canvas-stage";
import { FilterPanel } from "./filter-panel";
import { LayersPanel } from "./layers-panel";
import { TopBar } from "./top-bar";
import { TransformPanel } from "./transform-panel";
import { UploadDropzone } from "./upload-dropzone";

const TOOLS = [
  {
    value: "transform",
    label: "Transform",
    Icon: Icons.crop,
    Panel: TransformPanel,
  },
  { value: "adjust", label: "Adjust", Icon: Icons.sliders, Panel: AdjustPanel },
  { value: "filters", label: "Filters", Icon: Icons.blend, Panel: FilterPanel },
  { value: "layers", label: "Layers", Icon: Icons.layers, Panel: LayersPanel },
];

export function EditorShell() {
  const hasImage = useEditorStore((s) => s.present.imageSrc !== null);

  return (
    <div className="flex h-screen flex-col">
      <SiteNav>
        <TopBar />
      </SiteNav>

      <Tabs
        className="min-h-0 flex-1 gap-0"
        defaultValue="transform"
        orientation="vertical"
      >
        <TabsList className="w-20 justify-start gap-1 rounded-none border-r bg-transparent p-2 group-data-vertical/tabs:h-full">
          {TOOLS.map(({ value, label, Icon }) => (
            <TabsTrigger
              className="data-active:bg-primary data-active:text-primary-foreground dark:data-active:bg-primary dark:data-active:text-primary-foreground h-auto flex-none flex-col gap-1 py-2 text-[11px] group-data-vertical/tabs:justify-center dark:data-active:border-transparent"
              key={value}
              value={value}
            >
              <Icon className="size-5" />
              {label}
            </TabsTrigger>
          ))}
        </TabsList>

        <aside className="w-80 overflow-y-auto border-r p-4">
          {TOOLS.map(({ value, label, Panel }) => (
            <TabsContent className="space-y-4" key={value} value={value}>
              <h2 className="text-base font-semibold">{label}</h2>
              {!hasImage && (
                <p className="text-muted-foreground text-sm">
                  Add a photo to use these tools.
                </p>
              )}
              {/* a disabled fieldset disables every control inside it */}
              <fieldset
                className="disabled:pointer-events-none disabled:opacity-50"
                disabled={!hasImage}
              >
                <Panel />
              </fieldset>
            </TabsContent>
          ))}
        </aside>

        <main className="relative flex min-w-0 flex-1 items-center justify-center">
          {hasImage ? <CanvasStage /> : <UploadDropzone />}
        </main>
      </Tabs>
    </div>
  );
}
