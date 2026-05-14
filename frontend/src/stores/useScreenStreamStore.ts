import { create } from "zustand";

interface ScreenStreamStore {
  stream: MediaStream | null;
  setStream: (stream: MediaStream | null) => void;
  clearStream: () => void;
}

export const useScreenStreamStore = create<ScreenStreamStore>((set, get) => ({
  stream: null,

  setStream: (stream) => {
    // 기존 스트림 정리
    const prevStream = get().stream;
    if (prevStream) {
      prevStream.getTracks().forEach((track) => track.stop());
      console.log('이전 스트림 정리됨');
    }

    set({ stream });
    console.log('=== 화면 공유 스트림 Store 저장 ===');
    console.log('스트림:', stream);
    console.log('활성 상태:', stream ? 'YES' : 'NO');
    if (stream) {
      console.log('비디오 트랙 수:', stream.getVideoTracks().length);
      console.log('트랙 상태:', stream.getVideoTracks()[0]?.readyState);
    }
  },

  clearStream: () => {
    const stream = get().stream;
    if (stream) {
      stream.getTracks().forEach((track) => track.stop());
      console.log('화면 공유 스트림 정리');
    }
    set({ stream: null });
  },
}));
