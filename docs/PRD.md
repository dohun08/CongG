# 콩쥐팥쥐 기반 좀비기업 체험 서비스 PRD

## 1) 문서 정보
- 문서명: Product Requirements Document (PRD)
- 대상: React 프론트엔드 + Spring Boot 백엔드 + MySQL
- 작성 목적: 실제 개발/운영 가능한 수준으로 기능, 기술, 품질 기준 명확화
- 버전: v1.0

---

## 2) 제품 개요

### 2.1 문제 정의
좀비기업(영업이익으로 이자조차 감당 어려운 기업) 이슈는 뉴스로 자주 노출되지만,
일반 사용자 입장에서 원인과 구조를 직관적으로 이해하기 어렵다.

### 2.2 제품 목표
경제 개념 학습형 웹서비스를 통해 사용자가 아래를 체험적으로 이해하도록 한다.
- 좀비기업의 판별 기준(이자보상배율 등)
- 왜 좀비기업이 발생하는지(정책/시장 구조)
- 단기 처방과 구조개혁의 차이

### 2.3 핵심 가치
- 어려운 경제 개념을 게임화로 쉽게 전달
- 데이터 기반 판독 + 스토리 기반 체험 결합
- 교육적 메시지를 행동 변화로 연결

---

## 3) 타깃 사용자
- 경제 비전공 대학생
- 취업준비생(경제/시사 기본기 강화 목적)
- 경제 교양 수업 보조 콘텐츠 이용자

대표 페르소나
- 이름: 박서연(21)
- 특징: 경제 기사에 관심은 높지만 구조 이해가 어려움
- 선호: 텍스트보다 인터랙티브 콘텐츠 선호

---

## 4) 범위 정의

### 4.1 In Scope (v1)
- 기업 검색 및 재무 기반 좀비기업 위험 판독
- 콩쥐팥쥐 스토리 기반 2년 시뮬레이션 게임
- 정책 선택/랜덤 이벤트/미니게임 결과를 반영한 최종 판정
- 결과 해설 및 교훈 메시지 제공
- 결과 통계(선택 비율/엔딩 비율) 대시보드(기본 수준)

### 4.2 Out of Scope (v1)
- 실시간 멀티플레이
- 복잡한 계정 권한 체계(관리자 콘솔 고도화)
- 결제/유료화

---

## 5) 기능 요구사항

## 5.1 기능 A: 좀비기업 판독

입력
- 기업명 검색 또는 직접 재무값 입력
- 필수 데이터: 영업이익, 이자비용, 매출, 총부채, 연도

계산
- 이자보상배율 = 영업이익 / 이자비용
- 영업이익률 = 영업이익 / 매출

위험 점수(가중합)
- 이자보상배율 점수 * 0.5
- 좀비 지속년도 점수 * 0.3
- 영업이익률 점수 * 0.2

산출
- 정상(녹색) / 재무위험(노랑) / 좀비위험(빨강)
- 계산 근거 및 해석 텍스트 제공

예외 처리
- 이자비용 0 또는 음수일 때 분기 처리 규칙 적용
- 데이터 결측 시 수집 실패/수동입력 유도

## 5.2 기능 B: 게임형 체험

흐름
1. 인트로(세계관/목표/조작 안내)
2. 1년차 정책 선택(3개 중 1)
3. 밑 빠진 독 미니게임
4. 랜덤 경제 이벤트
5. 2년차 정책 선택(3개 중 1)
6. 밭 갈기 미니게임
7. 최종 기업 상태 계산
8. 결과/해설/교훈 메시지

상태 변수
- 자산
- 부채
- 매출
- 영업이익
- 이자비용
- 고용안정도(게임 내부 지표)
- 생산성(게임 내부 지표)

정책 효과 예시
- 금융지원 확대: 자산 증가, 부채 증가, 단기 파산위험 감소
- 구조조정: 단기 비용 증가, 장기 생산성 증가
- R&D 투자: 단기 이익 감소 가능, 장기 매출 성장률 증가

이벤트 효과 예시
- 금리 상승: 이자비용 증가
- 경기 침체: 매출 감소
- 기술 혁신: R&D 선택 시 보너스

## 5.3 기능 C: 해설/교육
- 최종 결과에 따라 1~2문장 교훈 메시지
- 용어 사전(이자보상배율, 구조조정, 구제금융 등)
- 사용자가 선택한 정책의 장단점 요약

---

## 6) 프론트엔드 요구사항 (React)

### 6.1 기술 스택
- React + TypeScript + Vite
- 상태관리: Zustand
- 서버 상태: TanStack Query
- HTTP: Axios
- 스타일: Emotion

### 6.2 권장 디렉터리(현재 방향 유지)
- src/pages: 라우트 엔트리
- src/containers: 페이지 조립/뷰 로직
- src/components: 공통 UI
- src/services: API 호출 모듈
- src/stores: 전역 상태
- src/types: DTO/도메인 타입
- src/constants: 정책/이벤트 상수
- src/utils, src/hooks, src/styles

### 6.3 프론트 품질 기준
- 접근성: 키보드 조작 가능, 버튼 aria-label 준수
- 성능: Lighthouse 모바일 75점 이상(초기 목표)
- 반응형: 360px ~ 1920px 구간 핵심 화면 깨짐 없음
- 에러 UX: API 실패 시 재시도/안내 문구 제공

---

## 7) 백엔드 요구사항 (Spring, 실무형)

### 7.1 기술 스택
- Java 21
- Spring Boot 3.x
- Spring Web, Validation, Data JPA
- MySQL 8.x
- Flyway(스키마 버전 관리)
- OpenAPI(Swagger)
- JUnit5 + Mockito + Testcontainers

### 7.2 아키텍처 개요
이 프로젝트는 도메인 중심 + 계층형 구조로 설계한다.

한 줄 요약
- 기본 흐름은 Controller -> Service -> Repository
- 복잡 유스케이스는 Facade/Strategy를 중간에 둔 확장형

핵심 원칙
- API 계층과 도메인 규칙 계층을 분리한다.
- DTO와 Entity를 분리한다.
- 도메인 규칙은 domain/application 계층에서 관리한다.
- 공통 예외 처리와 공통 응답 규칙은 global에서 통일한다.

### 7.3 도메인별 폴더 구조
각 도메인은 아래처럼 동일한 골격으로 분리한다.

예시 도메인
- after_school
- leave_seat
- auth

도메인 내부 계층
- presentation: API 엔드포인트, 요청/응답 DTO, 검증
- application: 유스케이스 실행(Service, Facade, Strategy, Mapper)
- domain: Entity, Repository 인터페이스, 도메인 규칙
- infra(infrastructure): JWT, 보안, 외부 연동, Repository 구현체
- exception: 도메인별 예외 정의

공통 처리
- global: 공통 예외 핸들러, 공통 응답 포맷, 로깅/필터, 설정

### 7.4 계층별 역할 정의

presentation
- REST API 엔드포인트 제공
- 요청 파라미터/바디 검증
- application 계층 호출 후 응답 DTO 반환

application
- 유스케이스 오케스트레이션
- 단순 케이스: Service 1개로 처리
- 복합 트랜잭션: Facade로 여러 Service/Repository 조합
- 상태 전이: Strategy 패턴으로 정책 분기

domain
- 핵심 비즈니스 모델(Entity, Value Object)
- 도메인 규칙/불변식
- Repository 인터페이스 정의

infra(infrastructure)
- JPA/QueryDSL 구현체
- JWT/보안, 외부 API 연동 클라이언트
- 캐시, 메시징, 기타 인프라 코드

exception
- 도메인별 예외 타입
- 에러 코드/메시지 규약
- global handler와 연동

### 7.5 실제 호출 흐름 패턴

패턴 A: 단순 조회형(전형적인 3계층)
- Controller -> Service -> Repository
- Repository는 JPA + QueryDSL 확장으로 조회 성능/동적 조건 대응

패턴 B: 복합 트랜잭션형
- Controller -> Facade -> 다중 Repository
- Facade가 트랜잭션 경계를 관리하고 여러 저장소 작업을 원자적으로 수행

패턴 C: 상태 전이형
- Service -> Strategy Selector -> 상태별 Strategy 구현체
- 정책/상태별 분기 로직을 클래스로 분리해 변경 영향 최소화

패턴 D: 인증/인가형
- Controller -> AuthService -> JWT 매니저 + 사용자 Repository
- auth 도메인은 infrastructure 비중이 상대적으로 큼

### 7.6 API 설계 (v1)

기업/재무
- GET /api/v1/companies/search?keyword=
- GET /api/v1/companies/{corpCode}/financials?year=

판독
- POST /api/v1/diagnosis
  - request: operatingIncome, interestExpense, revenue, zombieYears
  - response: interestCoverageRatio, operatingMargin, riskScore, grade

게임
- POST /api/v1/game/sessions
- POST /api/v1/game/sessions/{sessionId}/policy
- POST /api/v1/game/sessions/{sessionId}/mini-games/bucket
- POST /api/v1/game/sessions/{sessionId}/mini-games/farm
- POST /api/v1/game/sessions/{sessionId}/events/draw
- GET /api/v1/game/sessions/{sessionId}/result

통계
- GET /api/v1/stats/choices
- GET /api/v1/stats/endings

### 7.7 데이터 모델 (핵심)

company
- id, corp_code, name, market, created_at

financial_statement
- id, company_id, fiscal_year, revenue, operating_income, interest_expense, total_debt, source

game_session
- id(uuid), started_at, ended_at, final_grade, final_score

game_state_snapshot
- id, session_id, year, assets, debt, revenue, operating_income, interest_expense, productivity, employment_stability

policy_selection
- id, session_id, year, policy_code, applied_effect_json

event_log
- id, session_id, year, event_code, effect_json

diagnosis_history
- id, session_id(nullable), input_json, result_json, created_at

### 7.8 외부 API 연동 요구사항
- DART API
  - 초당 호출 제한 대응(캐시 + 지수백오프)
  - 원본 응답 저장 금지(필요 필드만 정규화 저장)
- CompanyEnrich Logo API
  - 실패 시 기본 로고 fallback

### 7.9 보안/안정성
- CORS: 프론트 도메인 화이트리스트
- 입력 검증: Bean Validation + 커스텀 검증
- Rate limiting: 기업 검색/외부 API 경로 우선 적용
- Secret 관리: 환경변수/Secret Manager 사용
- 로그: 개인정보 및 키값 마스킹

### 7.10 성능/운영 기준
- API p95 응답시간 목표: 600ms 이하(외부 API 제외)
- 서버 헬스체크: /actuator/health
- 모니터링: 요청량, 에러율, 외부 API 실패율, DB 슬로우쿼리
- 장애 대응: 외부 API 장애 시 캐시 데이터/기본 응답으로 강등

### 7.11 테스트 전략
- Unit Test: 도메인 계산 로직(위험 점수, 이벤트 반영)
- Integration Test: Controller-Service-Repository 및 Facade 트랜잭션 구간
- Strategy Test: 상태별 전략 선택/실행 분기 검증
- External Contract Test: DART/로고 API 스키마 변경 감지
- E2E(최소): 게임 시작 -> 정책 선택 -> 결과 계산 1개 시나리오

테스트 커버리지 목표
- 핵심 도메인(Service/Facade/Strategy) 80% 이상

---

## 8) 개발환경 요구사항

### 8.1 로컬 개발환경
- Node.js 20 LTS
- pnpm 9+
- JDK 21
- MySQL 8
- Docker Desktop (권장)

### 8.2 환경변수
프론트(.env)
- VITE_API_BASE_URL

백엔드(application-local.yml 또는 env)
- SPRING_PROFILES_ACTIVE=local
- DB_HOST, DB_PORT, DB_NAME, DB_USER, DB_PASSWORD
- DART_API_KEY
- COMPANY_ENRICH_API_KEY
- CORS_ALLOWED_ORIGINS

### 8.3 실행 표준
- 프론트: 로컬 5173 포트
- 백엔드: 로컬 8080 포트
- DB: 로컬 3306 포트

### 8.4 브랜치/릴리즈 전략
- main: 운영 배포
- develop: 통합 개발
- feature/*: 기능 개발
- release/*: 배포 준비
- hotfix/*: 긴급 수정

### 8.5 코드 규칙
- 프론트: ESLint + Prettier
- 백엔드: Checkstyle(or Spotless) + Sonar 규칙
- PR 필수 항목: 요구사항 링크, 변경 범위, 테스트 결과, 스크린샷/샘플 응답

---

## 9) 배포 아키텍처
- Frontend: Vercel
- Backend: GCP (Cloud Run 또는 GCE)
- Database: Cloud SQL(MySQL)

배포 요구
- dev/stage/prod 분리
- 무중단 배포(rolling 또는 blue/green)
- DB 마이그레이션 자동화(Flyway)

---

## 10) 성공 지표 (KPI)
- 서비스 체류시간 평균 3분 이상
- 게임 완주율 50% 이상
- 결과 해설 열람률 70% 이상
- 판독 기능 재사용률(1인 2회 이상) 30% 이상
- 서버 에러율(5xx) 1% 미만

---

## 11) 수용 기준 (Acceptance Criteria)
1. 사용자는 기업 검색 또는 수동입력으로 판독 결과를 2초 내 확인할 수 있다(캐시 hit 기준).
2. 사용자는 2년 시뮬레이션을 끊김 없이 완료하고 최종 등급을 받을 수 있다.
3. 결과 화면에는 점수 근거(지표별 점수)가 명시된다.
4. 외부 API 실패 시에도 서비스는 사용자에게 대체 흐름을 제공한다.
5. 핵심 API에 대한 테스트와 문서(OpenAPI)가 최신 상태로 유지된다.

---

## 12) 일정안 (예시: 6주)
1주차
- 요구사항 확정, ERD/API 초안, 와이어프레임

2주차
- 백엔드 기본 골격, DB 마이그레이션, 기업/판독 API

3주차
- 게임 세션/정책/이벤트 API, 프론트 기본 화면 연결

4주차
- 미니게임 로직 연동, 결과/해설, 통계 API

5주차
- 테스트 강화, 성능 튜닝, 에러 UX 개선

6주차
- 스테이징 검증, 배포, 운영 모니터링 셋업

---

## 13) 리스크 및 대응
- 외부 API 품질/한도 리스크: 캐시, 재시도, fallback 데이터
- 게임 로직 복잡도 증가: 연산 규칙을 상수/테이블 기반으로 분리
- 일정 지연: v1 핵심(판독+2개 미니게임+결과) 우선 릴리즈

---

## 14) 부록: 프론트 구조 요약 (현재 방향 유지)

루트 파일 역할
- package.json: 프로젝트 메타정보, 스크립트, 의존성
- vite.config.ts: 개발서버/번들 설정
- tsconfig*.json: 타입스크립트 빌드 설정
- eslint.config.js: 린트 규칙
- vercel.json: 프론트 배포 설정

핵심 디렉터리
- src: 애플리케이션 소스
- public: 정적 리소스
- docs: 문서

src 내부 탐색 순서 추천
1. pages -> containers
2. services -> API 흐름
3. stores -> 상태 변경
4. types/constants -> 계약 확인
5. hooks/utils/components -> 공통 처리