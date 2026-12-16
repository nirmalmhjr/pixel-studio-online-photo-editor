import { create } from "zustand";
import { Adjustments, EditorState, INITIAL_EDITOR_STATE } from "../types/editor";

type EditorStore = {
    // history of states
    past: EditorState[];
    present: EditorState;
    future: EditorState[];

    // UI state
    selectedId: string | null;
    activeTool:'select'|'crop'|'adjust'|'text'| 'sticker'

    commit: (next: EditorState) => void;
    setImage:(src:string, widht:number, height:number) => void;
    setAdjustments:(key: keyof Adjustments, value: number) => void;
    undo:() => void;
    redo:() => void;
    setActiveTool:(tool: EditorStore['activeTool']) => void;
    select: (id: string| null) => void;
};

export const useEditorStore = create((set,get) : EditorStore => ({
    past: [],
    present: INITIAL_EDITOR_STATE,
    future: [],
    selectedId: null,
    activeTool:'select',

    commit: (next)=> set((s)=> ({
        past: [...s.past, s.present],
        present: next,
        future: []
    })),

    setImage:(src, width, heght)=>{
        // TODO: call get().commit with a new state that has imageSrc and size set
    },

    setAdjustments:(key, values)=>{
          // TODO: copy present, change one adjustment, commit
    },

    undo: () => set((s) => {
           // TODO: if past is empty, return s unchanged.
      // otherwise: previous = last item of past,
      // present becomes previous, old present goes to the front of future.

      return s
    }),

    redo: () => set((s)=>{
        // TODO: mirror of undo
        return s
    }),

    setActiveTool: (tool) => set({activeTool: tool}),
    select: (id)=> set({selectedId: id}),

}));