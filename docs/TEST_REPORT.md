# 7일차 통합 검수 보고서

2026-12-16 기준 필수 검사 **24건 PASS, 0건 FAIL, 0건 NOT RUN**이다. 사용자는 추가 미실행 항목을 확인하고 7일차 검수 결과를 최종 승인했다. 이 승인은 검증한 실습 환경에 한정한다.

## 대상과 증거

- [보호된 Preview](https://yangsan-ai-lab-mpzg-bt91hu9e3-time-6148.vercel.app/) · yangsan-ai-lab-mpzg · `dpl_7fEGdL7Js4ecxs2urAAfZSdexbAi` · `codex/day6-preview` · [578b251](https://github.com/c7609chj8-dot/yangsan-ai-lab/commit/578b25129bf6bc13ef3ab9d68a3d110761042ee7)
- 로컬 검수 시작 시 main은 `1cc5fd6`이다. Preview와의 차이는 문서뿐이다. Windows에서 Node 24.21.0 및 Next.js 16.5.1로 빌드하고 Chrome에서 확인했다.
- 정상 서버는 127.0.0.1:3100, 장애 모의 서버는 127.0.0.1:3101이다. 후자만 해당 프로세스의 DB 주소를 무효화했다. 두 서버는 검사 후 종료했다.
- 직접 HTTP 검사는 Node fetch로 POST /api/applications에 전송했다. 아래 직접 POST는 상태 코드와 [계약 문구](../src/lib/application-messages.ts), 응답 키가 message 하나인지, Cache-Control이 no-store인지 함께 검사했다. 화면 결과는 Chrome에서, 저장 건수는 별도의 Supabase 집계 SELECT에서 확인했다.
- DB 대상은 사용자 지정 ai-education-hub-dev의 public.applications다. 재실행 전에는 [운영 절차](OPERATIONS.md)에 따라 새 조합을 고른다.

## 필수 검사

| ID | 기대값 | 실제값과 근거 | 판정 |
|---|---|---|---|
| T01 | AI 기획반 LAB-001 신규 저장 | 직접 POST 201, 해당 조합 0 → 1행 | PASS |
| T02 | 웹 제작반 LAB-002 신규 저장 | 직접 POST 201, 해당 조합 0 → 1행 | PASS |
| T03 | 과정 미선택 차단 | LAB-305만 입력 시 과정 안내와 라디오 초점, 직접 POST 400 | PASS |
| T04 | 코드 빈값 차단 | 화면에서 코드 오류 및 입력란 초점, 직접 POST 400 | PASS |
| T05 | LAB-12 차단 | 화면에서 코드 오류 및 입력란 초점, 직접 POST 400 | PASS |
| T06 | LAB-1234 차단 | 화면에서 코드 오류 및 입력란 초점, 직접 POST 400 | PASS |
| T07 | LAB-ABC 차단 | 화면에서 코드 오류 및 입력란 초점, 직접 POST 400 | PASS |
| T08 | ABC-123 차단 | 화면에서 코드 오류 및 입력란 초점, 직접 POST 400 | PASS |
| T09 | 허용되지 않은 과정 거부 | invalid 과정 직접 POST 400 | PASS |
| T10 | 가상 연락처 추가 필드 거부 | 유효 조합에 contact 추가 시 400, LAB-305 최종 0행 | PASS |
| T11 | 같은 과정·코드 중복 차단 | AI LAB-001 두 번째 POST 409, 최종 1행. Preview AI LAB-200도 중복 안내 및 입력 유지 | PASS |
| T12 | 다른 과정에 같은 코드 허용 | 웹 LAB-001 POST 201, AI와 웹 각각 1행 | PASS |
| T13 | 연속 클릭과 동시 요청 모두 조합당 1행 | AI LAB-301 동시 4건 중 201 한 건과 409 세 건. 모바일 웹 LAB-302 이중 클릭 시 처리 중 표시·입력 잠금 후 성공. 두 조합 각각 1행 | PASS |
| T14 | 저장 장애 시 실패 안내 및 거짓 성공 없음 | 3101에서 AI LAB-303 직접 POST 500. 화면에서 재시도 후에도 실패 안내, 코드와 과정 유지, 결과 초점, 0행 | PASS |
| T15 | 비정상 직접 요청 거부 | null, 배열, 숫자 과정, 공백·대문자 과정 모두 400 | PASS |
| T16 | 익명 및 일반 인증 사용자 직접 조회 차단 | anon과 authenticated 각각 SELECT 시 권한 부족, RLS 활성 및 정책 0개 확인 | PASS |
| T17 | 두 역할 모두 직접 쓰기·삭제 차단 | 역할별 INSERT·UPDATE·DELETE 총 6건 모두 권한 부족. LAB-304 0행 | PASS |
| T18 | Git·브라우저·로그에 키 노출 없음 | 검사 시작 시 Git 파일 객체 73개와 커밋 메시지, 빌드 정적 파일 11개, 브라우저 HTML·콘솔, 서버 출력 및 배포 빌드 로그에서 아래 검사 범위 내 일치 0건 | PASS |
| T19 | PC·360px 가로 잘림 없음, 키보드 조작 | 뷰포트 1280/360px에서 clientWidth와 scrollWidth 각각 1265/1265, 345/345px. 주요 요소 가로 넘침 0건. Enter·Tab, 과정 반영, 오류 초점, 완료 후 초기화 확인 | PASS |
| T20 | 승인된 Preview에서 접속·저장 | 인증 없는 GET 302 인증 이동, POST 401, LAB-299 0행. 정상 로그인 후 7일차 AI LAB-306 성공, DB 13 → 14행, 해당 조합 1행 | PASS |
| T21 | 소문자·공백·개행·비문자 거부 | 소문자, 앞뒤 공백 각각, 끝 개행, 숫자, 불리언, null, 배열, 객체 총 9건 모두 400 | PASS |
| T22 | 잘못된 JSON·초과 크기·형식 거부 | 손상된 JSON 400, 1025바이트 413, text/plain 415 | PASS |
| T23 | 직접 삽입 시 DB CHECK 제약으로 거부 | 잘못된 과정 1종과 빈값·길이·문자·소문자·공백·개행·전각 숫자 등 코드 9종 모두 check_violation | PASS |
| T24 | 단위 검사·빌드·타입·lint 오류 없음 | npm test 14/14, npm run lint, npm run build, npm run typecheck 모두 종료 0 | PASS |

## 재검증과 제한

- **DB** — 7일차 시작 8행 → 오류·장애 요청 25건 후 8행 → 정상·중복·동시 요청 후 12행 → 모바일 연속 클릭 후 13행 → Preview 확인 후 14행이다. 최종 UUID 고유 14개, 생성 시각 14개다. 기존 8행을 보존했다.
- **권한** — 빈 테이블 전용 verify.sql은 재실행하지 않았다. 별도 트랜잭션에서 SET LOCAL ROLE로 직접 실행하고, UPDATE와 DELETE에는 WHERE false를 적용했다. 권한 부족 8건과 CHECK 거부 10건을 확인하고 ROLLBACK했다. service_role은 테이블 INSERT 허용, SELECT·UPDATE·DELETE 미허용을 확인했다. 권한이나 정책은 변경하지 않았다.
- **화면** — 상단·학습 결과·절차에서 신청 양식, 메인·교육 대상에서 과정 영역으로 이동했다. 모바일에서 선택 → 코드 입력 → Tab 제출 → 연속 클릭 → 결과 초점 → Enter 초기화까지 확인했다.
- **비밀 검사** — 실제 로컬 키와 Git·정적 번들·로컬 서버 출력을 값 표시 없이 대조했다. 서버 출력에는 LAB 코드와 lab_code 필드명도 없었다. Preview HTML·빌드 로그와 브라우저 콘솔은 변수명 또는 키 형식 패턴으로 검사했다. Vercel 런타임 로그 조회 결과는 0건이다. 플랫폼 내부 로그 전체 원문 대조, 실제 스크린리더와 브라우저 200% 확대는 추가 검사로 **NOT RUN**이다.
- **실패와 재검사** — 이전 프로젝트가 404로 조회돼 사용자 승인 후 현재 프로젝트를 사용했다. 최초 Preview는 서버 키가 없어 실패 안내만 확인했다. 전용 Secret 설정 후 같은 소스를 재배포해 두 과정 저장과 중복을 검증했고 T20도 통과했다. 로컬 HTTP 검사 첫 시도는 격리 환경의 연결 시간 초과로 중단돼 서버에 접근 가능한 환경에서 같은 검사를 다시 실행했다. 앱 코드 수정은 없었다.
- **기록 파일** — [진행 기록](PROGRESS.md), [운영 절차](OPERATIONS.md), [배포 절차](DEPLOY.md), [README](../README.md). 판정 기준은 [AGENTS.md](../AGENTS.md)의 T01~T24다.
