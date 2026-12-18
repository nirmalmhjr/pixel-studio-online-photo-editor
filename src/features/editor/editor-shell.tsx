"use client";
import { cn } from "cn";
import { Icons } from "@/components/shared/icons";
import { SiteNav } from "@/components/shared/site-nav";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useMediaQuery } from "@/hooks/use-media-query";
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
  // the tool tabs sit in a column beside the photo, or in a row below it
  const sideLayout = useMediaQuery(
    "(min-width: 64rem), (orientation: landscape) and (min-width: 40rem) and (max-height: 32rem)"
  );

  return (
    <div className="flex h-dvh flex-col">
      <SiteNav>
        <TopBar />
      </SiteNav>

      <Tabs
        className="side:flex-row min-h-0 flex-1 flex-col gap-0"
        defaultValue="transform"
        orientation={sideLayout ? "vertical" : "horizontal"}
      >
        <TabsList
          className={cn(
            "side:order-none side:h-full! side:w-20 side:flex-col! side:justify-start side:border-t-0 side:border-r side:p-2 order-3 h-auto! w-full flex-row! justify-around gap-1 rounded-none border-t bg-transparent p-1",
            // nothing to edit yet: on a phone the upload box gets the whole screen
            !hasImage && "side:inline-flex hidden"
          )}
        >
          {TOOLS.map(({ value, label, Icon }) => (
            <TabsTrigger
              className="side:flex-none side:text-[11px] data-active:bg-primary data-active:text-primary-foreground dark:data-active:bg-primary dark:data-active:text-primary-foreground h-auto flex-1 flex-col justify-center gap-1 py-2 text-[11px] dark:data-active:border-transparent"
              key={value}
              value={value}
            >
              <Icon className="size-5" />
              {label}
            </TabsTrigger>
          ))}
        </TabsList>

        <aside
          className={cn(
            "side:order-none side:h-auto side:w-72 side:border-t-0 side:border-r order-2 h-[38dvh] w-full shrink-0 overflow-y-auto border-t p-4 xl:w-80",
            !hasImage && "side:block hidden"
          )}
        >
          {TOOLS.map(({ value, label, Panel }) => (
            <TabsContent className="space-y-4" key={value} value={value}>
              <h2 className="text-base font-semibold">{label}</h2>
              <Panel />
            </TabsContent>
          ))}
        </aside>

        <main className="side:order-none relative order-1 flex min-h-0 min-w-0 flex-1 items-center justify-center">
          {hasImage ? <CanvasStage /> : <UploadDropzone />}
        </main>
      </Tabs>
    </div>
  );
}
