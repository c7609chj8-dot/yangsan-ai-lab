# 가상 신청 API 계약 및 검사

- 단계: 5일차 실제 저장·중복·동시 요청·오류·브라우저 검사 PASS. 실제 DB 적용·권한 검사는 DB_SPEC.md, 개별 증거는 PROGRESS.md 참조. 배포·후속 통합 검수는 별도다.
- 서버 경로: `POST /api/applications`. 조회 API는 없다. GET 요청은 405다.
- 구현: src/app/api/applications/route.ts, src/lib/application-handler.ts, src/lib/supabase-server.ts, src/lib/validation.ts.

## 입력 계약

```json
{"course":"ai-planning","lab_code":"LAB-001"}
```

- JSON 객체만 허용하고 키는 course, lab_code 정확히 두 개다. 배열·null·추가 필드·비문자 타입은 거부한다.
- course는 ai-planning 또는 web-making, lab_code는 길이 7 및 ^LAB-[0-9]{3}$ 모두 충족해야 한다.
- 소문자·공백·개행 등을 자동 변환하지 않는다. LAB-000~999 모두 형식상 허용한다.
- Content-Type은 application/json을 허용한다. 매개변수(예: charset=utf-8)는 허용하며 실제 본문은 엄격한 UTF-8로 디코딩한다.
- 최대 요청 본문은 UTF-8 기준 1024바이트(1KiB)다. Content-Length를 신뢰하지 않고 스트림의 실제 바이트도 누적 검사한다. 초과 시 본문 읽기를 중단한다.
- 판정 순서: 선언 크기 초과 → 413, 지원하지 않는 Content-Type → 415, 실제 크기 초과 → 413, UTF-8/JSON/입력 오류 → 400, 저장 결과 → 201/409/500.

## 응답 계약

응답은 message 문자열만 포함하며 Cache-Control: no-store를 적용한다. 요청 원문·코드·DB 오류 세부·비밀값은 응답과 로그에 남기지 않는다.

| HTTP | 응답 message |
|---|---|
| 201 | 가상 신청이 완료되었습니다. |
| 400 | 과정과 LAB 코드 형식을 확인해 주세요. |
| 409 | 이미 신청된 실습 코드입니다. |
| 413 | 입력값을 확인해 주세요. |
| 415 | 올바른 신청 형식이 아닙니다. |
| 500 | 신청에 실패했습니다. 다시 시도해 주세요. |

## 서버 저장

- SDK를 추가하지 않고 서버 fetch로 Supabase Data API `/rest/v1/applications`에 INSERT한다. `server-only@0.0.1`로 클라이언트 번들 사용을 차단한다.
- SUPABASE_URL·SUPABASE_SERVER_KEY는 서버 전용이다. 환경값 누락·잘못된 주소·공개 키·연결 오류 시 500이며 모의 성공으로 대체하지 않는다.
- 목적지는 HTTPS Supabase 프로젝트 도메인만 허용하고 경로·사용자 인증정보·쿼리가 섞인 URL과 리다이렉트는 거부한다.
- Secret key는 apikey 헤더로 전송한다. 레거시 service_role JWT를 쓰는 경우에만 Bearer 헤더도 설정한다. publishable 키는 서버 INSERT 용도로 사용하지 않는다.
- Prefer: return=minimal을 사용하며 SELECT·RETURNING·upsert를 하지 않는다. 서버 역할은 INSERT만 필요하다.
- Supabase의 201 저장 확인 후에만 201을 반환한다. 409이면서 DB 코드 23505인 경우 중복 409, 나머지는 일반화된 500이다. 오류 본문은 로그로 출력하지 않는다.
- UNIQUE(course,lab_code)가 동시 요청의 중복을 방어한다. 응용 코드의 사전 조회로 중복을 판단하지 않는다.
- 서버 저장 요청은 8초 제한이다. 자동 재시도하지 않는다. 시간 초과 뒤 실제 커밋 여부가 불확실하면 성공이라고 단정하지 않는다.

## 화면 연결

- 모의 타이머를 제거하고 실제 POST로 교체했다. 처리 중에 과정·코드·제출을 비활성화하고 ref 잠금으로 중복 제출을 막는다.
- 서버 201과 정해진 성공 응답이 함께 확인돼야 완료를 표시한다. 예상하지 못한 응답·통신 오류는 실패로 표시한다.
- 400/409/413/415/500에 맞는 안내를 표시하고 실패 시 입력을 유지한다. 재시도는 같은 검증과 잠금을 거친다.
- 화면 요청은 12초 제한이며 페이지 이탈 시 취소한다. 서버에서 이미 저장된 후 통신만 실패했다면 재시도 때 중복 안내가 나올 수 있다. 요청 제한·인증을 제공하는 코드로 LAB 코드를 취급하지 않는다.

## 로컬 설정 및 검사

- 최신 사용자 지정 연결 대상: ai-education-hub-dev(uenvjqgylrevujdjpfed). .env.local의 URL을 변경하고 기존 서버 키 값은 출력·덮어쓰기 없이 보존했다. 서버 키도 이 프로젝트의 키여야 하며 값을 채팅·README·Git에 복사하지 않는다.
- 대상 변경 시 기존 테이블 8개·applications 부재를 읽기 전용 확인하고 신청 테이블·해당 권한만 신규 생성하는 명시적 승인을 확보했다. 제약·ACL·RLS·롤백 검사 후 사용자가 서버 키를 로컬에 직접 설정했고, 이 대상의 실제 API 저장·중복·동시 요청 및 DB 행 수 검사도 통과했다.
- 연결 도구에는 서버 비밀키 조회 기능이 없다. Supabase 키 페이지 전체 DOM 읽기는 비밀 노출 우려로 자동 검토가 거절했으므로, 비밀값을 노출하는 우회 방법은 사용하지 않는다.
- `.env.example`은 빈 값만 유지한다. 환경 파일 변경 후 실행 중인 서버를 재시작한다.
- `npm test`: DB 접속 없는 입력·API 핸들러·저장 어댑터 단위 검사. 이 결과는 실제 DB 저장 증거가 아니다.
- `npm run lint`, `npm run build`, `npm run typecheck`로 정적 검사를 수행한다.
- `node scripts/check-api.mjs`: 로컬 서버에 잘못된 값·JSON·크기·형식·GET 요청 검사. 유효 값 쓰기는 기본 미실행이다.
- `node scripts/check-api.mjs --expect-storage-failure`: 연결 미설정 등 격리된 실패 조건에서 유효 요청이 500인지 검사한다. 정상 저장이 가능한 서버에는 이 옵션을 사용하지 않는다.
- `node scripts/check-api.mjs --write`: 승인된 실습 DB에서만 실행한다. AI/LAB-100, 웹/LAB-101, 웹/LAB-100, 동시 AI/LAB-102를 사용한다. 재실행 시 기존 코드 충돌을 먼저 확인해야 한다. 삭제하지 않는다.
- 실제 쓰기 검사 후 관리 연결에서 조합별 행 수와 증가량을 확인한다. 단위 테스트·HTTP 상태만으로 실제 1행 저장을 확정하지 않는다.
- 서버 키 누락 시 정상 입력도 500으로 실패한다. 이 조건의 실패 처리 PASS는 실제 저장 검사 PASS가 아니다.
- 실제 검사 결과: 위 --write 정상 요청 201, 중복 409, 동시 4건 중 201 1건·409 3건 및 DB 4행 확인. 브라우저에서 AI/LAB-103·웹/LAB-104 추가 저장 후 최종 6조합 각각 1행, UUID·서버 시각 자동 생성 확인.
- 현재 위 코드 조합은 이미 사용됐다. 재실행 시 그대로 --write를 실행하거나 데이터를 삭제하지 말고 미사용 코드 묶음으로 검사 계획을 조정한다.
- 외부 배포·요청 제한·악용 방지·플랫폼 로그 전체 검사는 후속 단계이며 이번 코드만으로 공개 운영 준비 완료를 주장하지 않는다.

출처: [AGENTS.md](../AGENTS.md), [DB_SPEC.md](DB_SPEC.md), [Supabase API 키](https://supabase.com/docs/guides/getting-started/api-keys), [API 접근 권한](https://supabase.com/docs/guides/api/securing-your-api).
