"use client";
import { useEffect, useState } from "react";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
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
  const hasImage = useEditorStore((s) => s.present.imageSrc !== null);
  const reset = useEditorStore((s) => s.reset);
  const [confirmRemove, setConfirmRemove] = useState(false);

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
    <div className="flex w-full items-center gap-2 min-[52rem]:w-auto">
      <Button disabled={!canUndo} onClick={undo} variant="outline">
        <Icons.undo className="size-5" />
      </Button>
      <Button disabled={!canRedo} onClick={redo} variant="outline">
        <Icons.redo className="size-5" />
      </Button>
      <div className="ml-auto flex items-center gap-2">
        {hasImage && (
          <Button
            aria-label="Remove photo"
            onClick={() => setConfirmRemove(true)}
            variant="outline"
          >
            <Icons.trash className="sm:hidden" />
            <span className="hidden sm:inline">Remove photo</span>
          </Button>
        )}
        <Button
          disabled={!hasImage}
          onClick={() => downloadImage()}
          variant="outline"
        >
          Download
        </Button>
        <PublishDialog />
      </div>

      <ConfirmDialog
        confirmLabel="Remove"
        description="Your edits will be lost. You cannot undo this."
        onConfirm={reset}
        onOpenChange={setConfirmRemove}
        open={confirmRemove}
        title="Remove this photo?"
      />
    </div>
  );
}
