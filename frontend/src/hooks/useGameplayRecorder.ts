import { useEffect, useRef } from "react";
import { useRecapStore } from "@/stores/useRecapStore";
import { useScreenStreamStore } from "@/stores/useScreenStreamStore";

const RECORDING_DURATION_MS = 20000; // 20초

interface UseGameplayRecorderOptions {
  gameIndex: 1 | 2 | 3;
  enabled?: boolean;
}

export function useGameplayRecorder({ gameIndex, enabled = true }: UseGameplayRecorderOptions) {
  const recorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const timeoutIdRef = useRef<number | null>(null);
  const hasStartedRef = useRef(false);
  const setClip = useRecapStore((state) => state.setClip);
  const stream = useScreenStreamStore((state) => state.stream);

  useEffect(() => {
    console.log(`Game ${gameIndex} 녹화 훅 실행:`, { enabled, hasStarted: hasStartedRef.current, hasStream: !!stream });
    
    if (!enabled || hasStartedRef.current || !stream) {
      if (!stream && enabled) {
        console.warn(`Game ${gameIndex}: 화면 공유 스트림이 없습니다. 온보딩에서 권한을 허용해주세요.`);
      }
      return;
    }

    hasStartedRef.current = true;
    chunksRef.current = [];

    console.log(`Game ${gameIndex} 녹화 시작`);
    console.log('스트림 상태:', stream.active ? '활성' : '비활성');
    console.log('비디오 트랙:', stream.getVideoTracks().length);

    // 지원되는 MIME 타입 확인
    const mimeTypes = [
      "video/webm;codecs=vp9",
      "video/webm;codecs=vp8",
      "video/webm",
    ];
    
    const supportedMimeType = mimeTypes.find((type) =>
      MediaRecorder.isTypeSupported(type)
    );

    if (!supportedMimeType) {
      console.error("지원되는 비디오 코덱이 없습니다");
      return;
    }

    const recorder = new MediaRecorder(stream, {
      mimeType: supportedMimeType,
      videoBitsPerSecond: 2500000, // 2.5 Mbps
    });

    recorder.ondataavailable = (event) => {
      if (event.data.size > 0) {
        chunksRef.current.push(event.data);
        console.log(`Game ${gameIndex} 청크 수집:`, event.data.size, 'bytes, 총:', chunksRef.current.length, '개');
      }
    };

    recorder.onstop = () => {
      const blob = new Blob(chunksRef.current, { type: supportedMimeType });
      console.log(`Game ${gameIndex} 녹화 완료:`, blob.size, 'bytes');
      console.log(`Game ${gameIndex} 수집된 청크 수:`, chunksRef.current.length);
      
      // 0 bytes면 저장하지 않음
      if (blob.size > 0) {
        setClip(gameIndex, blob);
      } else {
        console.warn(`Game ${gameIndex} 녹화 실패: 데이터가 없습니다`);
      }
    };

    // timeslice를 작게 설정하여 자주 데이터 수집
    recorder.start(200); // 200ms마다 데이터 수집
    recorderRef.current = recorder;
    console.log(`Game ${gameIndex} MediaRecorder 시작됨, 상태:`, recorder.state);

    // 20초 후 자동 중지
    timeoutIdRef.current = window.setTimeout(() => {
      console.log(`Game ${gameIndex} 20초 경과, 현재 상태:`, recorder.state);
      if (recorder.state === "recording") {
        console.log(`Game ${gameIndex} 녹화 중지 시도`);
        recorder.stop();
      } else {
        console.warn(`Game ${gameIndex} 이미 중지됨 (상태: ${recorder.state})`);
      }
    }, RECORDING_DURATION_MS);

    // 정리 함수
    return () => {
      console.log(`Game ${gameIndex} cleanup 실행`);
      
      if (timeoutIdRef.current) {
        clearTimeout(timeoutIdRef.current);
      }

      if (recorderRef.current && recorderRef.current.state === "recording") {
        console.log(`Game ${gameIndex} 언마운트 시 강제 중지`);
        
        // 동기적으로 즉시 중지 (requestData 없이)
        // MediaRecorder는 stop() 호출 시 자동으로 마지막 데이터를 ondataavailable로 전달
        recorderRef.current.stop();
      }
    };
  }, [gameIndex, enabled, setClip, stream]);

  return {
    isRecording: recorderRef.current?.state === "recording",
  };
}
