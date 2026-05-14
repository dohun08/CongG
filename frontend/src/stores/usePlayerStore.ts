import { create } from 'zustand';

interface PlayerState {
  playerName: string | null;
  setPlayerName: (name: string) => void;
  clearPlayerName: () => void;
}

export const usePlayerStore = create<PlayerState>((set) => ({
  playerName: null,
  setPlayerName: (name: string) => set({ playerName: name }),
  clearPlayerName: () => set({ playerName: null }),
}));
