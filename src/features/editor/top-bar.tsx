"use client";
import { useEffect } from "react";
import { Icons } from "@/components/shared/icons";
import { Button } from "@/components/ui/button";
import { downloadImage } from "@/lib/export";
import { useEditorStore } from "@/store/editorStore";
import { PublishDialog } from "./publish-dialog";

export function TopBar() {
  const undo = useEditorStore((s) => s.undo);
  const redo = useEditorStore((s) => s.redo);
  const canUndo = useEditorStore((s) => s.past.length > 0);
  const canRedo = useEditorStore((s) => s.future.length > 0);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!(e.ctrlKey || e.metaKey) || e.key.toLowerCase() !== "z") {
        return;
      }
      e.preventDefault();
      if (e.shiftKey) {
        redo();
      } else {
        undo();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [undo, redo]);

  return (
    <div className="flex gap-2 border-b p-2">
      <Button disabled={!canUndo} onClick={undo} variant="outline">
        <Icons.undo className="size-6" />
      </Button>
      <Button disabled={!canRedo} onClick={redo} variant="outline">
        <Icons.redo className="size-6 text-black" />
      </Button>
      <Button
        className="ml-auto"
        onClick={() => downloadImage()}
        variant="outline"
      >
        Download
      </Button>
      <PublishDialog />
    </div>
  );
}
