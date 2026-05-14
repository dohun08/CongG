# 플레이 요약을 해설(크레딧) 화면에 넣기 — 권장안 및 구현 가이드

이 문서는 **CongG** 결과 화면의 영화 크레딧式 해설(`frontend/src/pages/play/result/index.tsx`, `creditLines` / `CreditsRoll`)에, 사용자가 방금 플레이한 내용을 **부분적으로** 녹여 넣을 때의 **가장 무난한 접근**과, 구현 담당(Claude 등)이 따라갈 수 있는 단계를 정리한다.

---

## 필수 제품 스펙: 녹화 구간 (3개 클립)

크레딧에 붙일 **플레이 영상 조각은 정확히 3개**이며, 각각 아래 규칙을 따른다.

| 클립 | 녹화 시작 시점 | 녹화 종료 시점 | 길이 |
|------|----------------|----------------|------|
| **Game 1** | Game 1 플레이가 **시작**된 시점 | 그 시작 시점으로부터 **20초가 경과**한 시점 | 최대 **약 20초** |
| **Game 2** | Game 2 플레이가 **시작**된 시점 | 그 시작 시점으로부터 **20초가 경과**한 시점 | 최대 **약 20초** |
| **Game 3** | Game 3 플레이가 **시작**된 시점 | 그 시작 시점으로부터 **20초가 경과**한 시점 | 최대 **약 20초** |

- **“시작”의 정의**: 각 미니게임 화면에서 사용자가 실제로 조작·진행이 가능해진 시점(예: 카운트다운 종료 후, 첫 입력 가능 프레임, 또는 해당 라우트에서 `useEffect`로 확정한 “세션 시작” 플래그)으로 구현한다. 세 화면 간 일관되게 맞출 것.
- **종료**: `setTimeout(20000)` 또는 `requestAnimationFrame` + 시작 타임스탬프로 **정확히 20초**에 `MediaRecorder.stop()` 호출.
- **조기 종료**: 사용자가 20초 전에 게임을 끝내 페이지를 벗어나면, 그 시점에서 `stop()` 하여 **20초 미만 클립**이 될 수 있음(허용). 정책은 “최대 20초”로 문서화.
- **크레딧 UI**: 위에서 만든 **Blob(WebM 등) 3개**를 순서대로 배치한다(예: `Game 1` → `Game 2` → `Game 3` 라벨 + `<video>` 3개 또는 하나의 연속 재생 UI).

구현 시 **각 게임 루트 컴포넌트**(또는 공통 `useGameplayRecorder` 훅)에서 `gameIndex: 1 | 2 | 3`만 바꿔 동일 로직을 재사용하는 것이 좋다.

---

## 결론(권장안)

**영상:** 위 스펙대로 **로컬 `MediaRecorder`로 클립 3개**를 만든 뒤, 같은 플레이 세션 안에서 **Blob URL**로 크레딧에 붙인다(기본은 **백엔드 업로드 없음**).

**보조(선택):** 같은 구간에 **스냅샷 1장**이나 **핵심 수치 텍스트**를 추가하면, 영상이 실패(Safari 등)해도 크레딧이 비지 않는다.

**기본 비권장:** 세 클립을 합쳐 **전 세션 단일 장시간 녹화**만 하거나, 처음부터 **백엔드에 원본 그대로 저장**하는 방식(비용·지연·호환성)은 1차 목표로 두지 않는다.

---

## 왜 이 순서인가

| 접근 | 장점 | 단점 |
|------|------|------|
| **고정 20초 × 3클립** | 길이·용량이 예측 가능(대략 수분 내 아님), 크레딧에 “연도별 미니게임” 내러티브와 맞물림 | 총 최대 ~60초 분량 Blob·메모리 — 모바일에서 품질·fps 낮추는 옵션 검토 |
| **스냅샷 + 상태** | 영상 실패 시 폴백 | “움직임”은 약함 |
| **풀 세션 녹화 + 백엔드** | 재방문·공유 | 업로드·저장·코덱·비용 |

현재 앱은 이미 **`gameResultId`로 해설 API**를 쓰고(`POST /api/game/commentary`), 크레딧은 **텍스트 롤**이다. 여기에 **위 3개 `<video>` 슬롯**을 얹는 구조가 자연스럽다.

---

## 구현 상세: `MediaRecorder`

### 캡처 소스

- 가능하면 **미니게임이 그리는 단일 `canvas`**에 `canvas.captureStream(fps)`를 연결한다.
- DOM 위주 게임이면 **해당 게임 루트 `div` + `html-to-image` 프레임 샘플링**은 녹화 품질이 떨어질 수 있어, 우선 **캔버스 경로**를 확보하는 것이 좋다.

### 상태 보관 (프론트)

- `Map<1 \| 2 \| 3, Blob>` 또는 `{ game1: Blob \| null, game2: ..., game3: ... }` 형태로 **세션 메모리**(Zustand/모듈 스코프)에 저장.
- 결과 페이지로 이동할 때 **`location.state` 또는 전역 스토어**로 3개 Blob(또는 Object URL 문자열과 revoke 책임 분리)을 넘긴다.
- **페이지 이탈 시** `URL.revokeObjectURL`로 누수 방지.

### 타이밍 의사코드

```text
onGamePlayStart(gameIndex):  // 1 | 2 | 3
  stream = getCaptureStream()
  recorder = new MediaRecorder(stream, { mimeType: preferredWebM })
  chunks = []
  recorder.ondataavailable = (e) => chunks.push(e.data)
  recorder.start(1000)  // timeslice ms는 환경에 맞게
  timeoutId = setTimeout(() => { recorder.stop(); persistClip(gameIndex, chunks) }, 20_000)

onUnmount / onGameEarlyEnd:
  clearTimeout(timeoutId)
  if (recorder.state === 'recording') recorder.stop()
```

---

## 백엔드에 영상을 올릴지 말지

| 요구 | 권장 |
|------|------|
| 같은 세션에서 크레딧만 보면 됨 | **업로드 없음** (Blob URL로 3클립 재생) |
| 나중에 다시 들어와도 같은 영상 | **객체 스토리지 + DB에 URL(클립당)** 또는 **합본 업로드** — 용량·만료 정책 필수 |
| 공유·소셜 | 별도 제품 스펙 |

**1차 구현에서는 백엔드 저장 없이** 프론트만으로 완결하는 것을 권장한다.

---

## 코드베이스 힌트 (CongG)

- **Game 1**에 해당하는 라우트·컴포넌트(예: 물/첫 미니게임 `play/water` 등) — 실제 코드에서 “game1” 진입점을 확정해 훅을 연결한다.
- **Game 2**: `frontend/src/pages/play/game2/*`
- **Game 3**: `frontend/src/pages/play/game3/*`
- 크레딧·해설: `frontend/src/pages/play/result/index.tsx` (`phase === "credits"`, `creditLines`, `commentaryData`)
- 게임 종료 직후 해설 생성: `frontend/src/pages/play/game3/index.tsx` (`createCommentary`, `transitionTo` 시 state)
- 결과 저장: `frontend/src/services/game/*`
- 상수 크레딧 문구: `frontend/src/constants/play-result.ts`

**라우팅 state 예:** `{ recapClips: { game1: string /* object URL */, game2: string, game3: string } }` — Blob 자체는 직렬화 불가이므로 **전역 스토어에 Blob 보관 + state에는 키만** 넘기는 방식이 안전하다.

---

## Claude에게 넘길 때 체크리스트

- [ ] Game1/2/3 각각 **“플레이 시작” 이벤트**를 코드 한 곳에서 명확히 정의
- [ ] 각 게임에서 **시작 시 `MediaRecorder` 시작, 20초 후 자동 `stop`**, 언마운트/조기 종료 시 정리
- [ ] **클립 3개**를 세션 동안 누적 저장하고, `result` 크레딧에 **순서대로 3개 `<video>`** (또는 섹션) 삽입
- [ ] `mimeType` 폴백(`video/webm;codecs=vp8` 등), 실패 시 해당 슬롯만 스킵·텍스트 폴백
- [ ] iOS Safari **실기기 스모크**(녹화 가능 여부, 파일 크기)
- [ ] Object URL **revoke** 시점(크레딧 종료 또는 result unmount)
- [ ] 백엔드 업로드는 **요구 생길 때만** 별도 스펙

---

## 한 줄 요약

**Game 1·2·3 각각 “시작 시점부터 20초”만 녹화해 클립 3개를 만들고, 크레딧에서 순서대로 보여 준다. 기본은 로컬 Blob 재생이며, 백엔드 저장은 2차 옵션으로 둔다.**
