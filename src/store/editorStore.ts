import { create } from "zustand";
import { cropFromSelection } from "../lib/crop";
import type {
  Adjustments,
  CropRect,
  EditorState,
  FilterName,
  Layer,
  StickerLayer,
  TextLayer,
} from "../types/editor";
import { DEFAULT_ADJUSTMENTS, INITIAL_EDITOR_STATE } from "../types/editor";

type LayerPatch = Partial<Omit<TextLayer, "id" | "type">> &
  Partial<Omit<StickerLayer, "id" | "type">>;

interface EditorStore {
  activeTool: "select" | "crop" | "adjust" | "text" | "sticker";
  addLayer: (layer: Layer) => void;

  applyCrop: () => void;
  beginEdit: () => void;
  commit: (next: EditorState) => void;
  // the area being selected while cropping by hand, null when not cropping
  cropDraft: CropRect | null;
  deleteLayer: (id: string) => void;
  editBase: EditorState | null;
  endEdit: () => void;
  future: EditorState[];
  liveAdjustment: (key: keyof Adjustments, value: number) => void;
  liveLayer: (id: string, patch: LayerPatch) => void;
  // history of states
  past: EditorState[];
  present: EditorState;
  redo: () => void;
  reset: () => void;
  resetAdjustments: () => void;
  resize: (width: number, height: number) => void;
  rotate: (deg: number) => void;
  select: (id: string | null) => void;

  // UI state
  selectedId: string | null;
  setActiveTool: (tool: EditorStore["activeTool"]) => void;
  setAdjustments: (key: keyof Adjustments, value: number) => void;
  setCrop: (crop: CropRect | null) => void;
  setCropDraft: (draft: CropRect | null) => void;
  setFilter: (f: FilterName) => void;
  setImage: (src: string, widht: number, height: number) => void;
  undo: () => void;
  updateLayer: (id: string, patch: LayerPatch) => void;
}

export const useEditorStore = create(
  (set, get): EditorStore => ({
    past: [],
    present: INITIAL_EDITOR_STATE,
    future: [],
    selectedId: null,
    activeTool: "select",
    editBase: null,
    cropDraft: null,

    setCropDraft: (cropDraft) => set({ cropDraft }),

    applyCrop: () => {
      const { present, cropDraft } = get();
      if (!cropDraft) {
        return;
      }
      const view = present.crop ?? { x: 0, y: 0, ...present.size };
      get().setCrop(cropFromSelection(view, present.rotation, cropDraft));
    },

    commit: (next) =>
      set((s) => ({
        past: [...s.past, s.present],
        present: next,
        future: [],
        cropDraft: null,
      })),

    setImage: (src, width, height) => {
      get().commit({
        ...get().present,
        imageSrc: src,
        size: { width, height },
        // a crop belongs to the previous size, so a new photo starts without one
        crop: null,
      });
    },

    setAdjustments: (key, values) => {
      const p = get().present;
      get().commit({ ...p, adjustments: { ...p.adjustments, [key]: values } });
    },

    undo: () =>
      set((s) => {
        // if (s.past.length === 0) {
        //   return s;
        // }
        // const previous = s.past[s.past.length - 1];
        const previous = s.past.at(-1);
        if (!previous) {
          return s;
        }

        return {
          past: s.past.slice(0, -1),
          present: previous,
          cropDraft: null,
          future: [s.present, ...s.future],
        };
      }),

    redo: () =>
      set((s) => {
        if (s.future.length === 0) {
          return s;
        }

        const [next, ...rest] = s.future;

        return {
          past: [...s.past, s.present],
          present: next,
          future: rest,
          cropDraft: null,
        };
      }),

    setActiveTool: (tool) => set({ activeTool: tool }),
    select: (id) => set({ selectedId: id }),

    beginEdit: () => set((s) => (s.editBase ? s : { editBase: s.present })),

    liveAdjustment: (key, value) =>
      set((s) => ({
        present: {
          ...s.present,
          adjustments: {
            ...s.present.adjustments,
            [key]: value,
          },
        },
      })),

    endEdit: () =>
      set((s) =>
        s.editBase && s.editBase !== s.present
          ? { past: [...s.past, s.editBase], future: [], editBase: null }
          : { editBase: null }
      ),

    // back to an empty editor: no photo and no history
    reset: () =>
      set({
        past: [],
        present: INITIAL_EDITOR_STATE,
        future: [],
        selectedId: null,
        editBase: null,
        cropDraft: null,
      }),

    resetAdjustments: () =>
      get().commit({ ...get().present, adjustments: DEFAULT_ADJUSTMENTS }),

    setFilter: (f) => get().commit({ ...get().present, filter: f }),
    rotate: (deg) => {
      const p = get().present;
      get().commit({ ...p, rotation: (p.rotation + deg + 360) % 360 });
    },

    resize: (width, height) => {
      const p = get().present;
      if (!(p.size.width && p.size.height)) {
        return;
      }

      const kx = width / p.size.width;
      const ky = height / p.size.height;

      get().commit({
        ...p,
        size: { width, height },
        //crop lives in the  size-space, so sale it with tht eimage
        crop: p.crop
          ? {
              x: p.crop.x * kx,
              y: p.crop.y * ky,
              width: p.crop.width * kx,
              height: p.crop.height * ky,
            }
          : null,
      });
    },
    setCrop: (crop) => get().commit({ ...get().present, crop }),

    addLayer: (layer) => {
      get().commit({
        ...get().present,
        layers: [...get().present.layers, layer],
      });
      set({ selectedId: layer.id });
    },

    //one history entry
    updateLayer: (id, patch) => {
      const p = get().present;
      get().commit({
        ...p,
        layers: p.layers.map((l) => (l.id === id ? { ...l, ...patch } : l)),
      });
    },

    // no history entry (use while typing / sliding, between beginEdit and endEdit)
    liveLayer: (id, patch) =>
      set((s) => ({
        present: {
          ...s.present,
          layers: s.present.layers.map((l) =>
            l.id === id ? { ...l, ...patch } : l
          ),
        },
      })),
    deleteLayer: (id) => {
      const p = get().present;
      get().commit({
        ...p,
        layers: get().present.layers.filter((l) => l.id !== id),
      });
      set({ selectedId: null });
    },
  })
);
