# 콩쥐 게임 백엔드 PRD

## 1. 개요

### 서비스 설명
콩쥐팥쥐 동화를 기반으로 한 좀비기업 교육용 경영 시뮬레이션 게임의 백엔드 서버

### 기술 스택
- **언어/프레임워크**: Spring Boot
- **데이터베이스**: MySQL
- **ORM**: JPA (Hibernate)
- **배포**: GCP
- **외부 API**: Gemini API (해설 생성)

---

## 2. 도메인 구조

```
콩쥐 게임 백엔드
├── 정책 (Policy)
├── 플레이 결과 (GameResult)
├── 해설 생성 (Commentary)
└── 통계 (Stats)
```

---

## 3. 데이터베이스 설계

### 3-1. 정책 테이블 (policy)

| 컬럼명 | 타입 | 설명 |
|---|---|---|
| id | BIGINT (PK) | 정책 고유 ID |
| year | INT | 연도 (1 / 2 / 3) |
| name | VARCHAR(50) | 정책 이름 |
| description | TEXT | 정책 설명 (플레이어에게 보여줄 설명) |
| meaning | TEXT | 정책 의미 (Gemini에게 넘길 금융 의미 설명) |
| operating_profit_change | INT | 영업이익 변화값 (만원) |
| interest_cost_change | INT | 이자비용 변화값 (만원) |
| side_effect_type | VARCHAR(20) | 부작용 타입 (INTEREST_COST / OPERATING_PROFIT / NONE) |
| side_effect_value | INT | 부작용 수치 (양수: 증가, 음수: 감소) |
| created_at | DATETIME | 생성일 |

**데이터 예시**
```
1년차 - 규제완화:
  operating_profit_change: 40
  interest_cost_change: 0
  side_effect_type: INTEREST_COST
  side_effect_value: 35
  meaning: "규제완화는 단기 이익을 위해 장기 부담을 미루는 정책입니다."

2년차 - 연구개발 투자:
  operating_profit_change: 40
  interest_cost_change: 10
  side_effect_type: OPERATING_PROFIT
  side_effect_value: 30
  meaning: "연구개발 투자는 단기적으로 비용이지만 평균 2~3년 후 영업이익률 개선 효과가 나타납니다. (OECD 2021)"
```

---

### 3-2. 플레이 결과 테이블 (game_result)

| 컬럼명 | 타입 | 설명 |
|---|---|---|
| id | BIGINT (PK) | 결과 고유 ID |
| session_id | VARCHAR(36) | 세션 ID (UUID, 익명 식별용) |
| result_type | VARCHAR(10) | 최종 결과 (WIN / DRAW / LOSE) |
| final_icr | DOUBLE | 최종 이자보상배율 |
| year1_policy_id | BIGINT (FK) | 1년차 선택 정책 ID |
| year2_policy_id | BIGINT (FK) | 2년차 선택 정책 ID |
| year3_policy_id | BIGINT (FK) | 3년차 선택 정책 ID |
| year1_mini_result | VARCHAR(10) | 1년차 미니게임 결과 (SUCCESS / HIGH / LOW) |
| year2_mini_result | VARCHAR(10) | 2년차 미니게임 결과 (SUCCESS / HIGH / LOW) |
| year3_mini_result | VARCHAR(10) | 3년차 미니게임 결과 (SUCCESS / HIGH / LOW) |
| year1_icr | DOUBLE | 1년차 후 이자보상배율 |
| year2_icr | DOUBLE | 2년차 후 이자보상배율 |
| year3_icr | DOUBLE | 3년차 후 이자보상배율 |
| year1_operating_profit | INT | 1년차 후 영업이익 |
| year2_operating_profit | INT | 2년차 후 영업이익 |
| year3_operating_profit | INT | 3년차 후 영업이익 |
| year1_interest_cost | INT | 1년차 후 이자비용 |
| year2_interest_cost | INT | 2년차 후 이자비용 |
| year3_interest_cost | INT | 3년차 후 이자비용 |
| commentary | TEXT | Gemini가 생성한 해설 (캐싱용) |
| created_at | DATETIME | 플레이 일시 |

---

## 4. API 명세

### 4-1. 정책 조회

#### GET /api/policy/year/{year}

연도별 정책 목록 조회

**Path Variable**
| 파라미터 | 타입 | 설명 |
|---|---|---|
| year | INT | 연도 (1 / 2 / 3) |

**Response 200**
```json
{
  "year": 1,
  "policies": [
    {
      "id": 1,
      "name": "규제완화",
      "description": "기업 활동에 적용되는 규제를 줄여 단기 수익을 높입니다",
      "operatingProfitChange": 40,
      "interestCostChange": 0,
      "sideEffectType": "INTEREST_COST",
      "sideEffectValue": 35,
      "sideEffectDescription": "내년 이자비용 +35 증가"
    },
    {
      "id": 2,
      "name": "고용유지 지원",
      "description": "직원을 유지하며 안정적으로 운영합니다",
      "operatingProfitChange": 10,
      "interestCostChange": 10,
      "sideEffectType": "NONE",
      "sideEffectValue": 0,
      "sideEffectDescription": "부작용 없음"
    }
  ]
}
```

---

### 4-2. 플레이 결과 저장

#### POST /api/game/result

게임 종료 시 플레이 결과 저장

**Request Body**
```json
{
  "sessionId": "uuid-string",
  "resultType": "WIN",
  "finalIcr": 3.87,
  "year1PolicyId": 1,
  "year2PolicyId": 7,
  "year3PolicyId": 12,
  "year1MiniResult": "SUCCESS",
  "year2MiniResult": "HIGH",
  "year3MiniResult": "SUCCESS",
  "year1Icr": 1.1,
  "year2Icr": 1.83,
  "year3Icr": 3.87,
  "year1OperatingProfit": 110,
  "year2OperatingProfit": 210,
  "year3OperatingProfit": 290,
  "year1InterestCost": 100,
  "year2InterestCost": 115,
  "year3InterestCost": 75
}
```

**Response 201**
```json
{
  "gameResultId": 123,
  "message": "저장 완료"
}
```

---

### 4-3. 해설 생성

#### POST /api/game/commentary

Gemini API를 활용해 맞춤형 해설 생성

**Request Body**
```json
{
  "gameResultId": 123
}
```

**처리 흐름**
```
1. gameResultId로 플레이 결과 조회
2. 선택한 정책 3개의 meaning 조회
3. 미니게임 의미 상수 조합
4. Gemini API 호출
5. 생성된 해설 game_result 테이블에 저장 (캐싱)
6. 해설 반환
```

**Gemini에 넘기는 프롬프트 구조**
```
플레이어는 다음과 같은 선택을 했습니다:

[1년차]
정책: {정책명} - {정책 meaning}
미니게임(밑빠진 독): {결과} - 지속적 지원의 한계를 체험하는 게임

[2년차]
정책: {정책명} - {정책 meaning}
미니게임(밭갈기): {결과} - 잘못된 선택의 자원 낭비를 체험하는 게임

[3년차]
정책: {정책명} - {정책 meaning}
미니게임(벼털기): {결과} - 구조개혁의 타이밍을 체험하는 게임

최종 결과: 이자보상배율 {finalIcr} ({resultType})
연도별 이자보상배율: 1년차 {year1Icr} → 2년차 {year2Icr} → 3년차 {year3Icr}

이 선택들의 의미를 연결해서
좀비기업 개념과 함께 쉽고 흥미롭게 해설해주세요.
대학생도 이해할 수 있도록 쉬운 말로 작성해주세요.
```

**Response 200**
```json
{
  "gameResultId": 123,
  "commentary": "당신은 1년차에 규제완화를 선택했습니다...(Gemini 생성 텍스트)"
}
```

---

### 4-4. 통계 조회

#### GET /api/game/stats

전체 플레이 통계 조회 (전시회 증명용)

**Response 200**
```json
{
  "totalPlayCount": 342,
  "winRate": 0.31,
  "drawRate": 0.28,
  "loseRate": 0.41,
  "averageFinalIcr": 1.87,
  "mostSelectedPolicy": {
    "year1": "규제완화",
    "year2": "구조조정",
    "year3": "파산정리"
  },
  "policySelectionRate": {
    "year1": [
      { "policyName": "규제완화", "rate": 0.35 },
      { "policyName": "세금감면", "rate": 0.22 }
    ]
  }
}
```

---

## 5. 게임 수치 상수

백엔드 상수로 관리할 값들

### 초기값
```
영업이익: 50만원
이자비용: 100만원
이자보상배율: 0.5
```

### 팥쥐 목표값
```
이자보상배율: 3.0 (고정)
```

### 승패 판정 기준
```
WIN:  최종 이자보상배율 > 3.0
DRAW: 최종 이자보상배율 1.0 ~ 3.0
LOSE: 최종 이자보상배율 < 1.0
```

### 미니게임 보정값
```
SUCCESS: 영업이익 +20
HIGH:    영업이익 +5
LOW:     영업이익 -15
```

### 미니게임 의미 (Gemini 프롬프트용 상수)
```
year1: "밑빠진 독 게임은 아무리 지원해도 새어나가는 지속적 금융지원의 한계를 체험하는 게임입니다"
year2: "밭갈기 게임은 잘못된 정책 선택이 자원 낭비로 이어지는 것을 체험하는 게임입니다"
year3: "벼털기 게임은 구조개혁의 타이밍이 중요하다는 것을 체험하는 게임입니다"
```

---

## 6. 수치 근거 출처

| 수치 | 근거 |
|---|---|
| 초기 이자보상배율 0.5 | 한국경제연구원(2023) 한계기업 실태조사 |
| 팥쥐 목표값 3.0 | OECD 기업재무 가이드라인 |
| 좀비기업 판정 기준 | BIS(국제결제은행) 2018, 한국은행 금융안정보고서 |
| 1년차 부작용 설계 | Caballero, Hoshi, Kashyap(2008) 일본 연구 |
| 연구개발 역부작용 | OECD(2021) 기업혁신 보고서 |
| 규제완화 부작용 | KDI(한국개발연구원) 규제완화 연구 |
| 미니게임 설계 근거 | 맥킨지(2019) 구조조정 연구 |

---

## 7. 로컬 개발 환경 설정

### 구조
```
MySQL       → Docker로 실행
Spring Boot → IDE 또는 터미널에서 직접 실행
```

---

### 7-1. MySQL Docker 실행

**docker-compose.yml**
```yaml
version: '3.8'
services:
  mysql:
    image: mysql:8.0
    container_name: kongjwi-mysql
    environment:
      MYSQL_ROOT_PASSWORD: root
      MYSQL_DATABASE: kongjwi
      MYSQL_USER: kongjwi
      MYSQL_PASSWORD: kongjwi1234
    ports:
      - "3306:3306"
    volumes:
      - mysql-data:/var/lib/mysql
volumes:
  mysql-data:
```

**실행 명령어**
```bash
# 실행
docker-compose up -d

# 중지
docker-compose down

# 로그 확인
docker-compose logs -f mysql
```

---

### 7-2. Spring Boot 실행

**application.yml 환경별 분리**
```
src/main/resources/
├── application.yml          ← 공통 설정
├── application-local.yml    ← 로컬 개발용
└── application-prod.yml     ← 운영용 (GCP)
```

**application.yml (공통)**
```yaml
gemini:
  api-key: ${GEMINI_API_KEY}

spring:
  datasource:
    driver-class-name: com.mysql.cj.jdbc.Driver
  jpa:
    properties:
      hibernate:
        format_sql: true
```

**application-local.yml (로컬 개발용)**
```yaml
spring:
  datasource:
    url: jdbc:mysql://localhost:3306/kongjwi
    username: kongjwi
    password: kongjwi1234
  jpa:
    hibernate:
      ddl-auto: update
    show-sql: true
```

**application-prod.yml (운영용)**
```yaml
spring:
  datasource:
    url: jdbc:mysql://${DB_HOST}:3306/kongjwi
    username: ${DB_USERNAME}
    password: ${DB_PASSWORD}
  jpa:
    hibernate:
      ddl-auto: none
    show-sql: false
```

**ddl-auto 옵션 설명**
```
update   → 엔티티 변경사항만 반영, 데이터 유지 ← 로컬 개발용
none     → 아무것도 안 함 ← 운영용
validate → 엔티티랑 테이블 일치하는지 확인만
```

**IDE에서 실행 (IntelliJ)**
```
1. KongjwiApplication.java 열기
2. Edit Configurations 클릭
3. VM options에 추가:
   -Dspring.profiles.active=local
4. Run 버튼 클릭 또는 Shift + F10
```

**터미널에서 실행**
```bash
./gradlew bootRun --args='--spring.profiles.active=local'
```

---

### 7-3. 실행 순서
```
1. Docker Desktop 실행
2. docker-compose up -d         (MySQL 컨테이너 실행)
3. Spring Boot 실행             (IDE 또는 터미널)
4. http://localhost:8080 접속 확인
```

---

## 8. 에러 코드

| 코드 | 설명 |
|---|---|
| 400 | 잘못된 요청 (year 범위 초과 등) |
| 404 | 정책 또는 결과 없음 |
| 500 | 서버 오류 |
| 502 | Gemini API 호출 실패 |