import { create } from "zustand";
import { Adjustments, CropRect, EditorState, FilterName, INITIAL_EDITOR_STATE, Layer, StickerLayer, TextLayer } from "../types/editor";

type LayerPatch = Partial<Omit<TextLayer, "id" | "type">> &  Partial<Omit<StickerLayer, "id" | "type">>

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
    editBase: EditorState | null;
    liveAdjustment:(key: keyof Adjustments, value: number) => void;
    beginEdit:() => void;
    endEdit:() => void;
    setFilter:(f: FilterName) => void;
    rotate:(deg: number) => void;
    resize:(width: number, height: number) => void;
    setCrop:(crop: CropRect | null) => void;
    addLayer:(layer: Layer)=> void;
    updateLayer:(id:string, patch: LayerPatch) => void;
    liveLayer:(id:string, patch: LayerPatch) => void;
    deleteLayer:(id:string) => void;
};

export const useEditorStore = create((set,get) : EditorStore => ({
    past: [],
    present: INITIAL_EDITOR_STATE,
    future: [],
    selectedId: null,
    activeTool:'select',
    editBase: null,

    commit: (next)=> set((s)=> ({
        past: [...s.past, s.present],
        present: next,
        future: []
    })),

    setImage:(src, width, height)=>{
        // TODO: call get().commit with a new state that has imageSrc and size set
        get().commit({
            ...get().present,
            imageSrc: src,
            size:{width, height}
    })
    },

    setAdjustments:(key, values)=>{
        const p = get().present
        get().commit({...p, adjustments:{...p.adjustments, [key]: values}})

    },

    undo: () => 
        set((s) => {
        if(s.past.length === 0 ) return s;
        const previous = s.past[s.past.length -1]
        
        return {
            past: s.past.slice(0,-1),
            present: previous,
            future: [s.present, ...s.future]
        }


    }),

    redo: () => set((s)=>{
        if(s.future.length === 0) return s;

        const[ next, ...rest] = s.future

        return {
            past: [...s.past, s.present],
            present: next,
            future: rest
        }
    }),

    setActiveTool: (tool) => set({activeTool: tool}),
    select: (id)=> set({selectedId: id}),

    beginEdit: () => set((s) => (s.editBase ? s : {editBase: s.present} )),

    liveAdjustment:(key, value) =>set((s)=>({
        present:{
            ...s.present,
            adjustments:{
                ...s.present.adjustments,
                [key]: value
        }
}})),

endEdit: () =>
  set((s) =>
    s.editBase && s.editBase !== s.present
      ? { past: [...s.past, s.editBase], future: [], editBase: null }
      : { editBase: null }
  ),

  setFilter: (f) => get().commit({...get().present, filter: f}),
  rotate: (deg)=>{
    const p = get().present
    get().commit({...p, rotation:(p.rotation + deg + 360) % 360})
  },

  resize:(width, height)=>{
    const p = get().present
    if(!p.size.width || !p.size.height) return

    const kx = width / p.size.width
    const ky = height /p.size.height

    get().commit({
        ...p,
        size:{width, height},
        //crop lives in the  size-space, so sale it with tht eimage
        crop: p.crop ? {
            x: p.crop.x * kx, 
            y: p.crop.y * ky,
            width: p.crop.width * kx,
            height: p.crop.height * ky
        } : null
    })
  },
  setCrop:(crop)=> get().commit({...get().present, crop}),

  addLayer:(layer)=>{
    get().commit({
        ...get().present,
        layers:[...get().present.layers, layer]
    })
    set({selectedId: layer.id})
  },

  //one history entry
  updateLayer:(id, patch)=>{
    const p = get().present
    get().commit({
        ...p,
        layers: p.layers.map((l) => l.id ===id ? {...l,...patch} : l)
    })
  },

// no history entry (use while typing / sliding, between beginEdit and endEdit)
liveLayer:(id, patch) => set((s)=>({
     present: {
        ...s.present,
        layers: s.present.layers.map((l)=> l.id === id ? {...l, ...patch} : l)
    }
})
),
 deleteLayer:(id)=> {
    const p = get().present
    get().commit({
        ...p,
        layers: get().present.layers.filter((l)=>l.id !== id)
    })
    set({selectedId: null})
 }

}));