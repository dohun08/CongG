import { create } from "zustand";

interface RecapClip {
  blob: Blob | null;
}

interface RecapStore {
  clips: {
    game1: RecapClip;
    game2: RecapClip;
    game3: RecapClip;
  };
  setClip: (gameIndex: 1 | 2 | 3, blob: Blob) => void;
  clearClips: () => void;
}

const EMPTY_CLIP: RecapClip = { blob: null };

export const useRecapStore = create<RecapStore>((set, get) => ({
  clips: {
    game1: EMPTY_CLIP,
    game2: EMPTY_CLIP,
    game3: EMPTY_CLIP,
  },

  setClip: (gameIndex, blob) => {
    console.log(`Store: Game ${gameIndex} clip saved, size:`, blob.size, 'bytes');
    
    if (gameIndex === 1) {
      set((state) => ({
        clips: { ...state.clips, game1: { blob } },
      }));
    } else if (gameIndex === 2) {
      set((state) => ({
        clips: { ...state.clips, game2: { blob } },
      }));
    } else {
      set((state) => ({
        clips: { ...state.clips, game3: { blob } },
      }));
    }
  },

  clearClips: () => {
    set({
      clips: {
        game1: EMPTY_CLIP,
        game2: EMPTY_CLIP,
        game3: EMPTY_CLIP,
      },
    });
  },
}));
