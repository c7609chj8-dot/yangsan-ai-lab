# 작업 진행 기록

## 지속 적용할 사용자 승인

- 2026-12-15: “2일차 진행하고 작업끝날때마다 github에 올려줘”. 1일차 명세를 승인된 기준으로 사용하고 단계별 작업 종료 시 검사 후 커밋·push한다. 당시 공개 저장소 push는 자동 승인 검토에서 거절됐으며 이후 공개 업로드 승인은 아래 최신 응답으로 확보했다. 매 단계의 진행 지시는 별도로 기다린다. DB 변경·외부 배포·공개 설정 변경·유료 사용 승인으로 확대하지 않는다.
- 최신 승인: 2026-12-15 공개 저장소 업로드 여부 질문에 “승인하고 4일차 진행해줘” 응답을 받아 공개 GitHub 업로드 차단 사유를 해소했다. 기존 차단 기록은 당시 이력으로 보존한다. 신규 DB의 조직·생성·구체적 SQL 적용 및 유료 사용·배포 승인은 별도 확인한다.
- 추가 승인: “5일차진행”에 이어 “적용해” 응답으로 앞서 제시한 time 조직 신규 실습 DB 준비·schema.sql 및 롤백 검사 적용 승인 확보. 월 0달러 생성 견적을 안내한 뒤 신규 프로젝트만 생성했다. 유료 사용·외부 배포·기존 DB 변경은 승인 범위에 포함하지 않는다.
- 대상 변경 승인: 사용자가 기존 ai-education-hub-dev URL을 지정한 후 “applications 테이블과 해당 권한만 신규 생성 승인”을 명시했다. 기본 신규 DB 제한의 예외는 이 대상·새 신청 테이블에만 한정한다. 기존 8개 테이블·데이터·권한 변경, 다른 기존 DB 변경, 공개 범위 변경·배포·유료 사용은 포함하지 않는다.

## 2026-12-16 | 7일차 통합 검수 및 최종 승인

- **완료** — [필수 검사](TEST_REPORT.md) T01~T24는 24건 PASS, 0건 FAIL, 0건 NOT RUN이다. 사용자 응답 “7일차 검수 결과 최종 승인”을 받았다. 승인 범위는 보호된 실습 환경의 검수 결과까지다. 후속 개발·운영 배포·최종 공개·데이터 삭제는 진행하지 않았다.
- 기준점은 6일차 완료 기록을 GitHub main에 올린 1cc5fd6이다. 검수한 Preview 소스는 578b251이며 두 커밋 사이의 차이는 문서뿐이다. 작업 시작 시 Git 변경은 없었다.
- 변경 파일은 docs/TEST_REPORT.md와 [docs/OPERATIONS.md](OPERATIONS.md) 신규 작성, README.md·docs/DEPLOY.md·docs/PROGRESS.md 갱신이다. 앱 소스·의존성·스키마·기존 권한은 수정하지 않았다.
- PASS — npm test 14/14, npm run lint, npm run build, npm run typecheck 모두 종료 0. AGENTS.md와 원본 계획서의 SHA-256 일치를 확인했다.
- PASS — next start를 127.0.0.1의 3100(정상)·3101(무효 DB 주소)에서 실행했다. 처음에는 격리 환경에서 연결 시간 초과가 발생해 권한을 갖춘 환경에서 같은 요청을 재검사했다. Node fetch로 오류·장애 25건과 정상·중복·동시 8건의 상태·응답 문구·no-store를 확인했다. 두 임시 서버를 종료했다.
- PASS — Chrome에서 과정 선택, 잘못된 입력 6종, 이동 링크 5개, 1280px·360px, 키보드, 연속 클릭, 처리 중 잠금, 재시도와 초기화를 확인했다. 보호 Preview에서 AI LAB-306을 추가 신청해 정상 저장을 확인했다.
- PASS — Supabase에서 트랜잭션 내 역할별 접근 거부 8건과 CHECK 거부 10건을 확인하고 ROLLBACK했다. 집계 SELECT 결과 8 → 12 → 13 → 14행이다. 기존 8행, 신규 6행, UUID 고유 14개, 생성 시각 14개다. 데이터 삭제는 없었다.
- PASS — git rev-list, git cat-file, 정적 번들·브라우저·빌드 및 로컬 서버 출력 대조에서 검사한 키 노출은 0건이다. 로컬 서버 두 개의 출력에서 실제 키·LAB 코드·lab_code 필드명도 없었다. Git 제외 규칙과 빈 환경변수 예시를 확인했다.
- PASS — git diff --check, 검수표의 T01~T24 순서와 각 판정, 문서 5개 내부 링크 44개를 확인했다. Git 업로드 대상 35개 파일과 브라우저 정적 파일 11개에 현재 서버 키 일치 0건이다.
- 추가 검사 NOT RUN — Vercel 런타임 로그 조회 결과가 0건이어서 해당 원문 대조는 하지 못했다. 실제 스크린리더와 200% 브라우저 확대도 수행하지 않았다. 이 한계를 알린 뒤 최종 승인을 받았다.
- 잔여 유의점 — 기존 운영 홈페이지는 비로그인 접근이 가능하므로 실습에는 [보호된 Preview](https://yangsan-ai-lab-mpzg-bt91hu9e3-time-6148.vercel.app/)만 사용한다. 기존 Supabase Auth 경고와 ESLint 9 지원 종료 경고는 별도 관리한다. 0~7일차 일정은 종료했다.

## 2026-12-16 | 6일차 완료 및 7일차 진입

- PASS — 사용자 설정 후 Vercel 환경변수 목록의 이름과 범위만 확인했다. SUPABASE_URL(encrypted) 및 SUPABASE_SERVER_KEY(sensitive)는 Preview / codex/day6-preview 전용이다. 운영은 변경하지 않았다.
- PASS — git ls-remote로 확인한 578b251을 수동 재배포했다. [보호된 Preview](https://yangsan-ai-lab-mpzg-bt91hu9e3-time-6148.vercel.app/)는 dpl_7fEGdL7Js4ecxs2urAAfZSdexbAi, target=null, READY, Next.js 16.5.1이다. 빌드 시작부터 준비까지 약 17.1초다.
- PASS — 자격 증명 없는 Node fetch로 GET / → 인증 302, POST /api/applications → 401을 확인했다. DB 6행 유지, LAB-299 0행이다. 정상 인증 Chrome에서 AI LAB-200 성공 → 같은 조합 중복 안내 및 값 유지 → 웹 LAB-201 성공을 확인했다. Supabase 집계 SELECT로 총 6 → 8행, 두 조합 각각 1행, UUID·생성 시각 모두 존재함을 확인했다.
- PASS — 현재 키와 저장소 33개 파일 및 로컬 정적 번들 11개의 일치 0건, 브라우저 번들 서버 키 이름 0건이다. 새 Preview 화면 HTML·빌드 로그에서 확인한 키 패턴은 0건이고 브라우저 콘솔 기록은 0건이다. 별도 Vercel 런타임 로그 조회는 결과 0건으로 원문 대조는 NOT RUN이다.
- 6일차 완료 기준을 충족해 기존 사용자 승인에 따라 7일차에 진입한다. 최종 승인·운영 배포·데이터 삭제는 별도다. 변경 파일은 README.md, docs/DEPLOY.md 및 본 기록이다.

## 2026-12-16 | 6일차 보호된 Preview 배포와 7일차 진입 조건

- 승인 범위는 사용자 답변에 따라 yangsan-ai-lab-mpzg의 보호된 Preview 배포 및 6일차 통과 후 7일차 진행이다. 운영 배포·설정·도메인·DB 스키마는 변경하지 않았다.
- 시작 시 main과 origin/main은 578b251로 일치하고 작업 트리는 깨끗했다. git push origin 578b25129bf6bc13ef3ab9d68a3d110761042ee7:refs/heads/codex/day6-preview 및 git ls-remote --heads origin main codex/day6-preview로 동일 SHA를 확인했다. 자동 배포 제외 설정은 유지했다.
- Vercel 프로젝트 환경변수 0개에서 시작해 SUPABASE_URL만 Preview / codex/day6-preview 범위에 설정했다. 복호화 없이 이름·대상·브랜치를 확인했다. 프로젝트 기본 Node 버전과 운영 환경은 그대로 두었다.
- 변경 파일은 README.md, docs/DEPLOY.md, docs/PROGRESS.md이다. 앱 및 검증한 소스는 6일차 로컬 검사 때와 동일하다.

| 확인 항목 | 실제 확인 내용 | 판정 |
|---|---|---|
| 수동 Preview | Vercel create_deployment 및 get_deployment. dpl_4p5F3tbRHHBq5Dtku9tQttrWGHWN, codex/day6-preview, 578b251, target=null, READY, Next.js 16.5.1, 빌드 시작부터 준비까지 약 7.7초 | PASS |
| 인증 없는 접속 | Node fetch, redirect=manual. GET / → 302 Vercel 인증 이동. POST /api/applications → 401 인증 요구. Supabase 집계 결과 LAB-299 0행 | PASS |
| 인증 후 접속 | Chrome의 정상 계정 세션에서 제목·신청 양식 확인 | PASS |
| 키 미설정 오류 처리 | AI 기획반 LAB-298 신청 시 실패·재시도 안내, 코드 유지, 결과로 초점 이동, 성공 표시 없음. 집계 SELECT 결과 해당 코드 0행, 전체 6행 | PASS |
| 노출 검사 범위 | 첫 Preview의 빌드 로그와 화면 HTML에서 점검한 서버 키 패턴 0건. 이 배포에는 서버 키 자체가 없다 | PASS |
| 키 설정 후 재배포·신청·중복·DB 대조·비밀 검사 | Preview 전용 서버 키 입력 대기. 런타임 로그에서 신청 상태 코드를 확인할 자료도 확보하지 못함 | NOT RUN |

- [첫 Preview](https://yangsan-ai-lab-mpzg-e281a5r9d-time-6148.vercel.app/)는 접근 제한과 실패 처리 확인용이다. 저장 가능한 완료본으로 사용하지 않는다. [환경변수 설정과 재배포](DEPLOY.md) 후 새 URL과 소스 SHA를 검증한다.
- 6일차 완료 보류. 7일차 통합 검수와 운영 문서 작성은 NOT RUN이다. 선행 조건 충족 후 기존 승인에 따라 진행한다.

## 2026-12-16 | 6일차 배포 대상 재확인

- 시작 시 main과 origin/main은 e6648ae로 일치했다. 전날 작성 중이던 README.md, docs/DEPLOY.md, docs/PROGRESS.md만 이어서 편집했다. 앱 코드·의존성·스키마는 그대로다.
- PASS — npm test 14/14, npm run lint, npm run build, npm run typecheck 모두 종료 0. AGENTS.md와 원본 계획서의 SHA-256도 기존 기록과 일치한다.
- PASS — git check-ignore 및 git ls-files로 .env.local·.next·.vercel·node_modules 제외와 .env.example의 두 값이 비었음을 확인했다. Node로 실제 키를 출력 없이 대조했다. 업로드 후보 33개 및 새 .next/static 11개에서 키 일치 0건, 번들에서 서버 키 변수명 0건이다.
- FAIL — 전날 설정한 Vercel 프로젝트를 ID와 이름으로 다시 조회했으나 404였다. 삭제 여부는 단정하지 않는다. 같은 팀에서 저장소 ID로 검색하니 yangsan-ai-lab-mpzg 하나가 연결돼 있었다. Node 기본값 26.x, Vercel Authentication 활성(all_except_custom_domains), 복호화 없이 확인한 프로젝트 환경변수 0개다.
- 기존 Production의 소스는 e6648ae이며 상태는 READY였다. 운영 홈페이지에 인증 없이 GET을 보내 HTTP 200과 양식 표시를 확인했다. 비공개 실습 주소로 사용하지 않는다. 기존 운영 배포·설정은 변경하지 않았으며 운영 신청은 NOT RUN이다.
- Supabase 집계 SELECT만 실행했다. 기존 6행, AI LAB-200·웹 LAB-201·차단 확인용 LAB-299는 각각 0행이다.
- PASS — git diff --cached --check와 DEPLOY.md 내부 링크 3개 검사 후 문서 3개만 커밋했다. git push origin main 후 git ls-remote로 f40862f 일치를 확인했다. Vercel에서 이 SHA로 조회한 배포는 0건이었다. git rev-list --objects --all과 git cat-file로 로컬 Git 이력의 파일 객체 69개 및 커밋 메시지를 대조했으며 현재 서버 키와 일치한 값은 없었다.
- 현재 연결 프로젝트의 보호된 Preview 사용 여부를 사용자에게 확인 중이다. Preview 배포·비인증 차단·인증 후 신청·배포 환경 비밀 검사는 NOT RUN이다. 6일차 완료 전이며 7일차는 보류한다.

## 2026-12-15 | 6일차 보호된 테스트 배포 준비

- 승인: “6일차 진행”을 기존 time/yangsan-ai-lab의 보호된 Preview 배포와 필요한 설정 승인으로 반영한다. 운영 배포·최종 공개·유료 기능·DB 스키마 변경·7일차 진행으로 확대하지 않는다.
- 시작: main...origin/main, e6648ae, 작업 폴더 변경 없음. 5일차 실제 저장 PASS 확인. 현재 DB의 가상 행 6개는 삭제하지 않는다.
- 계획 → 검사: 설치 스크립트·환경 제외 설정 확인 → 단위 14개·lint·build·typecheck 모두 종료 0 → Vercel 프로젝트·인증 범위·환경변수 메타데이터·계정 플랜 확인 → 검토 가능한 배포·복구 문서 작성.
- 적용 설정: Vercel yangsan-ai-lab(prj_cyUoxaAv523yKSQe8NyMPvr4AWK5), time 팀. Node 26.x → 24.x, Vercel Authentication all_except_custom_domains → all로 변경 성공. 기존 최신 배포는 production ERROR/live=false였으며 정상 운영 배포로 취급하지 않는다.
- 비용·보호 확인: 실제 계정 상단 time/Hobby 표시와 해당 팀 링크 확인. 공식 문서에서 Vercel 인증 및 All Deployments의 전 플랜 지원·유료 부가 기능 불필요 확인. 업그레이드·비밀번호 보호·고성능 빌드 옵션을 켜지 않는다. 계정별 남은 사용량의 상세 수치는 미확인이다.
- 환경변수: 최초 decrypt=false 목록 0개. SUPABASE_URL을 Preview에 encrypted로 설정했다. SUPABASE_SERVER_KEY는 아직 Vercel에 없으며 로컬 .env.local이 자동 전송된 것으로 간주하지 않는다. CLI 명령·인증 파일·VERCEL_TOKEN도 현 환경에서 확인되지 않아 불필요한 CLI 설치·토큰 조회를 하지 않는다.
- 파일: docs/DEPLOY.md 신규 작성, README.md·본 기록 갱신. 앱 소스·의존성·DB는 변경하지 않는다. Git 자동 배포 제외는 유지하고 codex/day6-preview 브랜치의 검토한 커밋으로 수동 Preview를 준비한다.
- 현재 판정: 로컬 검사·대상/Node/인증 설정 확인 PASS. 실제 Preview READY·비인증 차단·배포 환경 신청은 아직 NOT RUN이며 후속 실제 결과를 기록한다. 7일차는 보류한다.
- 출처: [DEPLOY.md](DEPLOY.md), [Vercel 인증](https://vercel.com/docs/deployment-protection/methods-to-protect-deployments/vercel-authentication), [보호 범위](https://vercel.com/docs/deployment-protection), 연결 도구·계정 UI 실제 확인.

## 2026-12-15 | 5일차 실제 저장 최종 확인

- 결론: 사용자의 “설정완료” 응답 후 비밀값을 출력하지 않고 대상 URL·서버 키 존재·공개 키 여부를 boolean으로 검사했다. selectedProjectUrlMatches=true, serverKeyConfigured=true, publicKeyProvided=false. 지정된 ai-education-hub-dev에서 실제 API 저장·오류·중복·동시 요청·화면 결과를 확인해 5일차 완료 기준 PASS.
- 범위: 기존 5일차 코드를 변경하지 않고 현재 빌드를 재시작해 로컬 실행·실제 DB 검사를 완료했다. 변경 파일은 README.md, docs/API_SPEC.md·DB_SPEC.md·UI_SPEC.md·본 기록뿐이다. 6일차는 진행하지 않는다.
- 사전 검사: applications 행=0, 예정 코드 충돌=0. 기존 8개 테이블은 검사·쓰기 대상으로 삼지 않았다. 실제 개인정보 없이 가상 LAB 코드만 사용했다.

| ID | 기대값 | 실제값·증거 | 판정 |
|---|---|---|---|
| D5-F01 | 두 과정 정상 저장 | scripts/check-api.mjs --write: AI/LAB-100 및 웹/LAB-101 각각 201 | PASS |
| D5-F02 | 잘못된 입력·JSON·추가 필드 거부 | 실제 연결 서버에 누락·빈값·길이/문자·소문자·공백·개행·잘못된 과정·가상 연락처 추가 필드·비문자·null/배열·잘못된 JSON → 400 | PASS |
| D5-F03 | 크기·형식·조회 차단 | 1025바이트 → 413, text/plain → 415, GET → 405 | PASS |
| D5-F04 | 중복 저장 방지 | AI/LAB-100 재신청 409, 최종 해당 조합 1행 | PASS |
| D5-F05 | 다른 과정의 동일 코드 허용 | 웹/LAB-100 → 201, AI/웹 LAB-100 각각 1행 | PASS |
| D5-F06 | 동시 요청 1행만 저장 | AI/LAB-102 동시 4건 → 201 1건·409 3건, 최종 해당 조합 1행 | PASS |
| D5-F07 | 실제 저장과 서버 기본값 확인 | 직접 API 후 행=4. 화면 검사 후 최종 행=6. 아래 6조합 모두 1행, UUID/created_at 존재=true·UUID 고유=true | PASS |
| D5-F08 | PC·모바일 실제 화면 동작 | PC AI/LAB-103 저장 완료, 같은 값 재제출 → 중복 안내·코드 유지·초점 result. 모바일 웹/LAB-104 저장 완료·초점 result, 초기화 Enter → 빈 코드·미선택·초점 top | PASS |
| D5-F09 | 실제 연결 후 화면 가로 넘침 없음 | PC viewport=1280/client=1265/scrollWidth=1265, 모바일 viewport=360/client=345/scrollWidth=345. 모바일 완료 화면 육안 확인 | PASS |
| D5-F10 | 비밀 파일·브라우저 번들 보호 | .env.local Git 제외. 추적 파일·브라우저 정적 번들에 실제 서버 키 문자열 발견 0건. 키·원문 환경값은 출력하지 않음 | PASS |
| D5-F11 | 이전 코드·검사 보호 | 소스 변경 없음. 앞선 단위 검사 14개·빌드·타입·lint·격리 실패 HTTP 20건 PASS 유지. 실제 저장 확인으로 이전 NOT RUN 해소 | PASS |
| D5-F12 | 후속 단계 검사 | 외부 배포·승인된 접근 범위·200% 확대·보조기기 실사용·플랫폼 로그 전체 검사는 이번에 수행하지 않음 | NOT RUN |

- 보존한 가상 행: ai-planning/LAB-100·LAB-102·LAB-103, web-making/LAB-100·LAB-101·LAB-104 총 6개. 중복·잘못된 값으로 증가한 행은 없다. 승인 없이 테스트 행을 삭제하지 않았다.
- 재실행 주의: 위 조합은 이미 사용됐다. scripts/check-api.mjs --write를 그대로 재실행하면 정상 생성 기대값과 충돌한다. 데이터를 삭제하지 말고 새로운 미사용 코드 묶음으로 검사 계획을 조정해야 한다. 빈 테이블 전용 verify.sql도 현재 상태에서는 시작 가드가 중단하는 것이 정상이다.
- 실행 명령: git status --short --branch, node --env-file=.env.local의 boolean 설정 검사, Supabase get_project 및 applications 집계 SQL, npm run start -- --port 3100, node scripts/check-api.mjs --write, 브라우저 실제 버튼·입력·Enter 조작 및 읽기 전용 DOM 측정, git check-ignore .env.local, 실제 키의 추적 파일·브라우저 정적 번들 일치 검사, Get-FileHash.
- 독립 DB 증거: SQL 단일 결과에서 total_rows=6, server_defaults_present=true, ids_unique=true, stored_combinations의 6조합 모두 rows_per_combination=1 확인. HTTP 상태만으로 저장을 확정하지 않았다.
- 종료 상태: 임시 로컬 서버·검사 탭 종료, viewport override 복구. AGENTS.md·기존 DOCX SHA256은 이전과 동일. 추가 DB 스키마 변경·배포·비밀 업로드 없음.
- 남은 항목: 기존 Auth 유출 비밀번호 보호 WARN 및 ESLint 9 지원 종료 경고는 앞선 기록대로 별도 검토 대상이다. 5일차 신청 기능 통과를 프로젝트 전체 보안·배포·최종 검수 통과로 확대하지 않는다.
- 다음 단계: 6일차 진입 가능, 현주님의 진행 지시 대기. 현재 Git 자동 배포 제외 설정 유지.
- GitHub 저장 PASS: 5일차 완료 문서 5개를 05e2c4f1ad58a1c7515a657d9dc370f8fb83009c에 커밋·push했고 원격 SHA=로컬 HEAD 및 변경 없음 확인. 해당 SHA의 Vercel 배포 조회는 0건. 문서 링크 오류 0건·스테이징 자격증명/비밀 경로 0건 확인. 이 업로드 결과 기록도 후속 문서 커밋으로 저장한다.
- 출처: [API_SPEC.md](API_SPEC.md), [DB_SPEC.md](DB_SPEC.md), 실제 로컬 HTTP·브라우저·DB 집계 검사 결과.

## 2026-12-15 | 4일차 실제 적용 완료 및 5일차 API 연결

- 상태: 선행 4일차 실제 DB 검사 PASS 후 5일차 코드 구현·검사 진행. 실제 API의 정상 저장·중복·동시 요청 검사는 서버 키 로컬 설정 대기이므로 아직 NOT RUN이다. 사용자는 “로컬에 설정하고 완료 여부만 알리겠습니다”라고 응답했으며 설정 완료로 간주하지 않는다.
- 최신 대상 변경: 사용자가 https://uenvjqgylrevujdjpfed.supabase.co 연결을 명시했다. get_project로 기존 ai-education-hub-dev, ACTIVE_HEALTHY 확인. list_tables(public)에서 기존 8개 테이블 확인, metadata SQL에서 applications_exists=false 확인. 실제 사용자 데이터는 조회하지 않았다. .env.local의 URL만 요청 주소로 변경하고 서버 키 값은 출력·덮어쓰기 없이 보존했다. 이 대상의 applications 신규 생성·제약·RLS·서버 INSERT 권한만 적용하는 구체적 승인을 질문했으며 기존 테이블은 변경하지 않았다. 새 실습 DB의 PASS를 이 기존 DB의 PASS로 간주하지 않는다.
- 최신 대상 적용 PASS: 위 질문에 명시적 승인 확보 후 create_yangsan_applications 적용 성공. 기존 8개 테이블 메타데이터 지문(열·기본값·제약·테이블 ACL·RLS) 441d1aea0e37a46ff5ea0a11ee6e8821로 적용 전후 동일. 실제 사용자 데이터는 조회·수정하지 않았다. 이 대상에서도 CHECK=2·UNIQUE=1·RLS=true·service_role INSERT 및 다른 연산 차단·익명/인증 차단 확인. 전체 verify.sql 재실행 성공, 마지막 롤백 후 0행·권한 차단 boolean 전부 true. 첫 검증 요청은 도구 확인 만료로 NOT RUN이었고 재요청 후 PASS로 해소했다.
- 시작: main...origin/main, 79734a4 기준 작업 폴더 변경 없음. 기존 프로젝트 목록만 재확인했으며 해당 두 DB는 수정하지 않았다.
- DB 생성: get_cost(time, project) 월 0달러 확인·안내, yangsan-ai-lab-practice(busrowutzgpstjklhnhk), 서울(ap-northeast-2) 신규 생성, ACTIVE_HEALTHY 확인. public 테이블 0개 확인 후 schema.sql을 create_applications 마이그레이션으로 적용했다.
- 4일차 실제 검사: verify.sql 전체 실행 성공. 롤백 후 no_test_rows·anon_columns_blocked·authenticated_columns_blocked·anon_delete_blocked·authenticated_delete_blocked 전부 true. 별도 SQL 재조회에서도 RLS=true, 행=0, CHECK=2, UNIQUE=1, service_role INSERT=true·다른 연산 차단=true, 익명·인증 열 권한 차단=true 확인.
- 보안 advisor: ERROR/WARN 없음. INFO rls_enabled_no_policy 1건은 의도한 서버 전용 INSERT 설계다. 허용 정책을 만들어 경고를 숨기지 않는다. [공식 설명](https://supabase.com/docs/guides/database/database-linter?lint=0008_rls_enabled_no_policy).
- 5일차 계획 → 구현: DB 실제 검사 통과 → 서버 전용 REST INSERT·POST 핸들러·엄격한 요청 검사 → 모의 타이머를 실제 fetch로 교체 → 단위·정적·실제 HTTP 실패 검사 → 로컬 서버 키 설정 후 실제 저장·행 수 검사.
- 변경 파일: src/lib/validation.ts·application-messages.ts·application-handler.ts·supabase-server.ts, src/app/api/applications/route.ts, src/components/LandingPage.tsx·src/app/globals.css, tests/application-handler.test.mjs·supabase-server.test.mjs, scripts/check-api.mjs, package.json·package-lock.json·tsconfig.json, docs/API_SPEC.md·DB_SPEC.md·UI_SPEC.md·본 기록 및 README.md.
- 신규 의존성: server-only 0.0.1만 추가(설치 audit 알려진 취약점 0건). SDK 대신 서버 fetch로 Supabase REST INSERT, Prefer:return=minimal 사용. 서비스 역할 SELECT 권한을 추가하지 않는다.
- 입력·응답: course/lab_code 두 필드만 허용, 1024바이트 실제 스트림 제한·엄격한 UTF-8·JSON·타입·형식 검사. 201/400/409/413/415/500을 일반화된 메시지로 반환하고 Cache-Control:no-store 적용. GET은 405이며 조회 API 없음.
- 저장 안전성: DB 201 확인 시만 성공, 23505 중복만 409. 설정 누락·저장/통신 오류·예상 밖 응답은 실패. 키·원문 요청·DB 오류를 기록하지 않으며 리다이렉트 차단·서버 8초/화면 12초 제한 적용. 모의 성공 대체 경로 없음.

| 검사 | 실제 결과·증거 | 판정 |
|---|---|---|
| 4일차 제약·권한·RLS | 위 신규 DB에서 실제 SQL·롤백·독립 재조회 통과 | PASS |
| 단위 검사 | npm test 14개 통과. 전수 LAB 코드, JSON/필드/타입, 실제·선언 크기·스트리밍, UTF-8, 저장 확인 대기, 중복·장애·서버 어댑터 검사 | PASS |
| 빌드·타입·lint | 환경 타입 오류 수정 후 npm run build·typecheck·lint 종료 0. 마지막 초점 보완 후 재검사 결과는 후속 기록 참조 | PASS |
| 실제 로컬 API 잘못된 요청 | 3101 격리 프로세스에서 400/413/415/405, 저장 불가 500 등 scripts/check-api.mjs --expect-storage-failure 20건 통과 | PASS |
| 저장 실패 화면 | 로컬 브라우저에서 일반 오류·LAB-103 및 선택 과정 유지·재시도 확인, 성공 제목 0개 | PASS |
| 실제 API 정상 저장·중복·동시 요청 | 서버 키 직접 설정 완료 응답 대기, 아직 미실행. SQL 성공·단위 응답 대역을 대신 근거로 삼지 않음 | NOT RUN |
| 외부 배포·공개 운영 | git.deploymentEnabled=false 유지. 배포·유료 사용·요청 제한·플랫폼 로그 전체 검사 미수행 | NOT RUN |

- 수정·재검사: 초기 빌드의 ProcessEnv/StorageEnvironment 타입 불일치는 서버 환경값을 명시적으로 읽도록 수정해 해결했다. 서버 오류 시에도 결과 영역으로 초점을 이동하도록 보완했다. 입력 검증 오류는 해당 입력 초점을 유지한다.
- 실제 HTTP 실패 시험은 별도 프로세스에 유효하지 않은 URL을 지정해 외부 저장 요청을 보내지 않는 조건에서 실행했다. 사용자 .env.local을 덮어쓰거나 기존 DB를 중단하는 방식으로 장애를 만들지 않았다.
- 비밀 설정 차단: Supabase 연결 도구는 서버 비밀키 조회 기능이 없다. 키 설정 페이지 전체 DOM 읽기는 비밀이 채팅·로그에 노출될 위험으로 자동 승인 검토가 거절했다. 우회하지 않고 해당 검사를 중단했다. .env.local은 기존 파일이 없는 경우에만 프로젝트 URL·빈 서버 키로 생성했으며 Git 제외 확인. 키는 사용자 직접 설정 대상이다.
- 실행: Supabase get_cost/create_project/get_project/list_tables/apply_migration/execute_sql/get_advisors, npm install server-only@0.0.1, npm test, npm run lint/build/typecheck, 격리 npm run start -- --port 3101, node scripts/check-api.mjs --expect-storage-failure, 브라우저 실제 조작. 비밀값은 결과에 포함하지 않는다.
- 완료 기준: 4일차는 실제 검사 통과로 완료. 5일차는 코드·실패 처리 검사만 완료했으며 실제 저장·중복·동시 요청 및 행 수 증거 확보 전에는 최종 완료 처리하지 않는다. 6일차는 보류한다.
- 마지막 재검사: 초점 처리 수정 후 lint·build·typecheck 종료 0. 실제 브라우저에서 서버 오류 후 초점=result, 성공 제목=0, 재시도 동작 확인. 서버 오류에서도 입력은 유지됐다. 브라우저 번들의 SUPABASE_SERVER_KEY 언급 0건, 문서 상대 링크 오류 0건, 기존 AGENTS.md·DOCX SHA256 불변 확인. 임시 검사 서버·탭 종료.
- 로컬 설정 현재값 검사: 비밀값을 출력하지 않고 boolean만 확인해 selectedProjectUrlMatches=true, serverKeyConfigured=false. 사용자 요청 URL 설정은 완료했지만 아직 서버 키 설정 완료를 확인하지 못했다. 실제 API 201·409·동시 요청 검사는 NOT RUN 유지. .env.local은 Git 제외 상태다.
- 대상별 보안 구분: 신규 양산 실습 DB와 달리 기존 ai-education-hub-dev의 advisor에는 rls_enabled_no_policy INFO 3건과 auth_leaked_password_protection WARN 1건이 있다. 기존 Auth 설정은 이번 신청 테이블 생성 범위 밖이므로 변경하지 않았다. 프로젝트 전체 보안 검사 PASS로 확대하지 않는다. [유출 비밀번호 보호 안내](https://supabase.com/docs/guides/auth/password-security#password-strength-and-leaked-password-protection).
- 자원 기록: 먼저 승인받아 생성한 yangsan-ai-lab-practice는 유지돼 있지만 현재 앱 연결 대상은 아니다. 자동 삭제·일시중지하지 않았다.
- GitHub 저장 PASS: 코드·테스트·DB 실제 적용 기록 20개 파일을 2dc042333113f26a59f6673be5cea88ee500534c에 커밋하고 origin/main에 push 성공. 원격 SHA와 로컬 HEAD 동일, 작업 폴더 깨끗함 확인. Git 저장 대상의 자격증명 패턴·금지 환경 파일 0건. .env.local은 제외했다. 업로드 결과 기록도 후속 문서 커밋으로 저장한다.
- 비배포 확인: 위 업로드 SHA의 Vercel 배포 목록 실제 조회 결과 0건. Git 자동 배포 제외 설정 유지. 6일차는 진행하지 않았다.
- 출처: [AGENTS.md](../AGENTS.md), [DB_SPEC.md](DB_SPEC.md), [API_SPEC.md](API_SPEC.md), [Supabase API 키](https://supabase.com/docs/guides/getting-started/api-keys), [RLS](https://supabase.com/docs/guides/database/postgres/row-level-security).

## 2026-12-15 | 4일차 DB 설계·적용 준비

- 현재 결론: DB_SPEC.md·schema.sql·verify.sql 작성 및 문서 대조 완료. 신규 DB 조직·프로젝트와 SQL 적용 승인을 질문한 상태이며 실제 스키마·권한 검사는 NOT RUN이다. 4일차 전체 완료 및 5일차 진입은 보류한다.
- 시작: 로컬 main, 기준 0c99fc0, 작업 폴더 변경 없음. Supabase 프로젝트 목록 조회 성공: 기존 2개(활성 1·일시중지 1), 조직 time 1개. 어느 기존 DB도 실습 대상으로 지정하거나 접속하지 않았다.
- 계획 → 구현: 원문 DB 계약·기존 진행 상황 확인 → Supabase 스킬 전체 및 변경 이력·현재 권한/RLS 문서 확인 → 스키마와 롤백 검증 SQL·적용 문서 작성 → 실제 적용은 대상·승인 확인 후 진행.
- 변경: docs/DB_SPEC.md, supabase/schema.sql·verify.sql 신규 작성. README.md·본 기록 갱신. 원격 Git/Vercel 변경 발견으로 비배포 업로드 보호 설정 vercel.json 추가. 앱·의존성·실제 DB는 변경하지 않았다.
- 스키마 검토: public.applications의 UUID·course·lab_code·created_at 4열, NOT NULL·서버 기본값·CHECK 2개·UNIQUE(course,lab_code), RLS 및 익명/일반 인증 권한 회수, service_role INSERT만 허용. 기존 테이블 발견 시 중단하며 전체 트랜잭션으로 적용한다.
- 검증 준비: 빈 신규 실습 테이블만 대상으로 정상/경계값·중복·잘못된 값·기본값·익명/인증 실제 명령 차단·service_role INSERT·독립 RLS 방어를 검사하고 모든 가상 행·임시 GRANT를 ROLLBACK한다. 검사 SQL을 실제 실행했다고 주장하지 않는다.

| 검사 | 실제 결과·증거 | 판정 |
|---|---|---|
| DB 계약 문서·SQL 대조 | 원문 4열·형식·중복 규칙·권한·RLS·신규 실습 제한 반영, 문서 간 충돌 발견 없음 | PASS |
| 파일 형식·링크·비밀 검사 | Git 저장 전 공백·상대 링크·빈 환경 예시·주요 자격증명 패턴 검사 | PASS |
| Supabase 접근 | list_projects·list_organizations 실제 조회 성공, 기존 프로젝트는 변경하지 않음 | PASS |
| 로컬 DB 검사 환경 | psql·docker·supabase CLI가 현재 PATH에 없어 로컬 SQL 실행 환경 미확보. 새 도구 설치하지 않음 | NOT RUN |
| 신규 실습 DB 생성·SQL 적용 | 조직 지정 및 구체적 SQL 실행 승인 응답 대기 | NOT RUN |
| 실제 제약·ACL·RLS·가상 데이터 검사 | DB 적용 전이며 verify.sql 미실행. T16·T17·T23을 PASS로 처리하지 않음 | NOT RUN |
| 앱·API·배포 | 화면 코드를 바꾸지 않았으며 실제 API·DB 연결·외부 배포 미수행 | NOT RUN |

- 원격 변경 발견: git fetch에서 origin/main이 bf8728d → 6fc8d5e로 변경된 것을 확인했다. 사용자 업로드 10파일 중 9파일은 로컬 2일차 커밋과 내용이 정확히 같고, 추가 파일은 생성 캐시 tsconfig.tsbuildinfo다. 사용자 커밋을 보존하는 병합으로 처리하며 force push하지 않는다.
- Vercel 변경 발견: 기존에 없었던 yangsan-ai-lab 프로젝트 연결 확인. 마지막 배포 상태 ERROR, live=false, 설정 Node 26.x는 로컬 Node 24.x와 다름. 이번 범위에서 설정을 변경하거나 배포하지 않는다. 현재 성공 배포·접근 제한 검사를 완료한 것으로 간주하지 않는다.
- 비배포 업로드 보호: 공식 Git Configuration 문서를 확인하고 vercel.json에 git.deploymentEnabled=false를 추가했다. 모든 Git 자동 배포를 제외하며 수동 배포·다른 서비스 연동까지 차단하는 설정은 아니다.
- 사용자 승인: 공개 GitHub 업로드 승인은 확보했다. 신규 DB 조직·구체적 SQL 적용은 추가 응답 대기, 비용·잔여 한도는 미확인이다. 기존 운영 DB를 임의 선택하지 않는다.
- 원격 병합 PASS: 원격 6fc8d5e를 로컬에 병합했다. add/add 충돌 README.md·package.json은 원격 내용이 기존 2일차 파일과 동일함을 확인하고 최신 로컬 3~4일차 내용을 보존해 해결했다. 병합 전후 앱·package.json·DB 파일·vercel.json 내용 차이 없음. tsconfig.tsbuildinfo는 로컬 파일을 보존하고 Git 추적에서만 제외했다. 원격 사용자 커밋은 조상으로 보존됐으며 force push하지 않았다.
- GitHub 업로드 PASS: 공개 업로드 승인 후 git push origin main 성공. 원격·로컬 모두 c81eb1a7ac602aeb44b3c8d29c59f3bdf21514fa, git status에서 동기화·변경 없음 확인. 이전 0~3일차 산출물과 4일차 설계·SQL을 함께 업로드했다. 이 결과 기록도 후속 문서 커밋으로 업로드한다.
- 비배포 확인: Vercel list_deployments를 업로드 SHA c81eb1a로 조회한 실제 결과 배포 0건. 자동 배포 제외 설정을 유지하며 6일차를 진행한 것으로 간주하지 않는다.
- 최종 파일 보호 확인: AGENTS.md SHA256 41718F22886E1CE84B4FD9A474CE97C4E983BE1858200DC0D624A3CCAA568760, DOCX SHA256 952601B04DDC643B2DC754BC3B631E24F4ECFFB8A296667889CE619109066BA6으로 기존과 동일. 문서 상대 링크 오류 0건, 대상 파일 비밀 패턴 0건, vercel.json 파싱 및 deploymentEnabled=false 확인.
- 완료 기준: 문서·SQL 작성과 공개 GitHub 저장은 완료. 신규 실습 DB 미지정·SQL 적용 승인 대기로 실제 스키마·제약·권한 검사는 NOT RUN이다. 준비 항목을 완료로 위장하지 않으며 5일차는 보류한다.
- 출처: [AGENTS.md](../AGENTS.md), [DB_SPEC.md](DB_SPEC.md), [Supabase API 접근 권한](https://supabase.com/docs/guides/api/securing-your-api), [RLS](https://supabase.com/docs/guides/database/postgres/row-level-security), [변경 이력](https://supabase.com/changelog), [Vercel Git 설정](https://vercel.com/docs/project-configuration/git-configuration).

## 2026-12-15 | 3일차 화면·모의 신청

- 결론: 9개 필수 구역과 과정 선택·LAB 코드 검증·처리 중·오류·재시도·모의 완료·초기화를 구현하고 로컬 브라우저에서 검사했다. 3일차 완료 기준은 PASS. 실제 DB 저장으로 표시하지 않는다.
- 시작: main...origin/main [ahead 2], 작업 파일 변경 없음, 로컬 기준 커밋 353f485. 2일차 검사 완료 및 GitHub 업로드 차단 이력을 확인했다.
- 계획 → 구현 → 검사 → 수정: AGENTS.md·UI_SPEC.md·PROGRESS.md·설치 스크립트 확인 → 흰색·파란색 원페이지 및 모의 상태 구현 → 입력 함수·빌드·타입·lint 및 실제 브라우저 검사 → ARIA 경고 수정 후 재검사.
- 변경 파일: src/app/page.tsx·layout.tsx·globals.css, 신규 src/components/LandingPage.tsx·src/lib/validation.ts·tests/validation.test.mjs, package.json(test 스크립트·ES module 명시), README.md·UI_SPEC.md·본 기록. 새 의존성·패키지 버전 변경 없음.
- 필수 구역: 상단 메뉴 + 메인·교육 대상·과정 소개·학습 결과·절차·양식 6개 section + 신청 결과 영역 + 하단 안내 = 9개. 개인 연락처·로그인·결제·실제 모집 일정·인증·수강료는 추가하지 않았다.
- 모의 방식: 800ms 타이머로 처리 중을 구분한다. 외부 요청·DB·localStorage 사용 코드 없음. 완료 문구는 “모의 신청 테스트가 완료되었습니다. DB에는 저장되지 않았습니다.”이며 실제 저장 성공 문구와 구별한다.

| ID | 기대값 | 실제값·증거 | 판정 |
|---|---|---|---|
| D3-01 | 필수 구역·허용 입력만 표시 | 브라우저 AX/DOM에서 9개 구역 확인. input은 course 라디오 2개와 lab_code 텍스트 1개뿐 | PASS |
| D3-02 | 이동 버튼의 목적 구역·초점 일치 | 첫걸음·과정 살펴보기 → courses, 실습·상단/학습 결과 신청 → application. activeElement.id 확인 | PASS |
| D3-03 | 두 과정 선택을 양식에 반영 | AI 선택 → ai-planning, 웹 선택 → web-making. 과정 변경 시 LAB-999 유지 및 application 초점 | PASS |
| D3-04 | 미선택·빈 코드·형식 오류 차단 | 빈 제출 → 과정·코드 오류, 첫 라디오 초점. 과정 선택 후 빈 코드 → lab-code 초점. LAB-12/1234/ABC, ABC-123, 소문자·앞뒤 공백 모두 aria-invalid=true | PASS |
| D3-05 | 엄격한 검증 및 경계 코드 | npm test 3개 테스트 통과: LAB-000~999 전수, 잘못된 형식·개행·전각/비ASCII 숫자·비문자 타입, 허용 과정 2개 검사 | PASS |
| D3-06 | 처리 중 조작·중복 제출 방지 | AI/LAB-001 더블클릭 → aria-busy=true, 과정 버튼 비활성화, 결과 제목 1개. 웹/LAB-002 처리 중 fieldset.disabled 및 코드/제출 :disabled=true | PASS |
| D3-07 | 두 과정 모의 결과·초기화 | AI/LAB-001·웹/LAB-002 모의 완료와 DB 미저장 안내 확인. 성공 초점=result. 처음으로 돌아가기 → 코드 빈값·미선택·초점 top | PASS |
| D3-08 | 오류 후 재시도 및 입력 유지 | 모바일 LAB-12 → 오류, 재시도 Enter 후 같은 코드 유지·오류 안내·lab-code 초점 | PASS |
| D3-09 | 키보드로 선택·입력·제출 | 과정 버튼 Enter, 라디오 Space·좌우 방향키, Tab·Shift+Tab, 제출 Enter, 초기화 Enter 동작 확인 | PASS |
| D3-10 | PC·360px 모바일 가로 스크롤 없음 | PC viewport=1280/client=1265/scrollWidth=1265, 모바일 viewport=360/client=345/scrollWidth=345. 모바일 전체 DOM 경계 넘침 0개. 화면·양식·모의 결과 스크린샷 육안 확인 | PASS |
| D3-11 | 모바일에서도 신청 가능 | 360px에서 AI/LAB-999 모의 완료, 미저장 안내·초기화 버튼 잘림 없음. 브라우저 error/warn 로그 0개 | PASS |
| D3-12 | 빌드·타입·설정된 lint 통과 | npm run build → / 및 /_not-found 정적 생성, npm run typecheck·lint → 종료 0. 최초 radio의 aria-invalid lint 경고 FAIL은 제거 후 PASS | PASS |
| D3-13 | 200% 브라우저 확대·스크린리더 실사용 | 미실행. 키보드·DOM 검사로 해당 실사용 검사를 대체하지 않음 | NOT RUN |
| D3-14 | 실제 DB·API·배포·서버 중복 방어 | 이번 단계 범위 밖. T01~T02 등의 201·행 저장 및 T11~T18 서버/권한/로그·T20 배포 검사는 통과 처리하지 않음 | NOT RUN |

- 실행 명령: git status --short --branch, Get-Content(지침·명세·package.json·기존 화면), npm test, npm run lint, npm run build, npm run typecheck, npm run start -- --port 3100, git diff --check, Get-FileHash. 모의 입력은 LAB 가상 코드만 사용했다.
- 브라우저 증거: in-app browser의 로컬 127.0.0.1:3100에서 AX 스냅샷·읽기 전용 DOM 측정·Playwright 버튼/입력/키보드 조작·PC/모바일 스크린샷으로 위 실제값 확인. 검사 뒤 viewport override 복구, 임시 탭 닫기, 로컬 서버 종료.
- 수정 내역: 라디오 역할에서 지원하지 않는 aria-invalid 제거, 그룹의 오류 연결·텍스트·오류 초점 유지. Node 테스트의 모듈 형식 경고는 package.json의 type:module로 해결했다. 기존 AGENTS.md 자동 생성 비활성화 설정 유지.
- 남은 문제: 기존 ESLint 9 지원 종료 경고, 무료 한도·DB/배포 준비 미확인. 200% 확대 및 보조기기 실사용은 후속 검수에서 확인해야 한다.
- GitHub: 이전 자동 승인 검토 거절(공개 저장소 업로드 승인 미확인)이 해소되지 않았다. 이번 “3일차 진행”을 공개 게시 승인으로 해석하지 않으며 push를 재시도하거나 우회하지 않았다. 작업은 로컬 커밋으로 보존한다.
- 다음 단계: 4일차 설계 진행 지시 대기. SQL 실행·DB 변경은 별도 승인 전까지 NOT RUN이며 이번에 SQL·연결·배포를 추가하지 않았다.
- 출처: [AGENTS.md](../AGENTS.md), [UI_SPEC.md](UI_SPEC.md), 실제 로컬 명령·브라우저 검사 결과. 외부 기사·문헌은 사용하지 않았다.

## 2026-12-15 | 2일차 개발환경 구성

- 상태: 개발환경 완료. 기본 실행·빌드·타입·lint·설치 재현성 검사를 통과했다. GitHub 저장 결과는 아래 후속 기록에서 확인한다.
- 시작: main...origin/main, 미추적 docs/의 기존 0~1일차 문서 존재. 원격 main은 `git ls-remote`로 bf8728d9e04ce7bd48298d1d2788c5b2ca85f618 확인. 초기 앱·package.json·lockfile 없음.
- 계획 → 구현: 기존 문서·Git 상태 확인 → 공식 설치 문서와 npm 레지스트리 버전 확인 → 기존 AGENTS.md를 보호하는 수동 초기화 → 실행·빌드·타입·lint·설치 재현성 검사 → 수정 → 보고·커밋·push.
- 변경: package.json·package-lock.json, tsconfig.json·next-env.d.ts·next.config.ts·eslint.config.mjs, src/app/layout.tsx·page.tsx·globals.css, .gitignore·.env.example·README.md 신규 작성. PLAN.md·UI_SPEC.md에 명세 승인 상태 반영, 본 기록 갱신. 기존 AGENTS.md·DOCX는 보존.
- 범위: 개발환경 확인용 한국어 기본 화면만 구현. 신청 양식·모의 신청·API·Supabase 연결·SQL·배포는 구현하거나 수행하지 않음.
- 버전: Node v24.21.0, npm 11.19.0, Git 2.55.0.windows.5. Next 16.5.1, React/React DOM 19.3.1, TypeScript 5.9.3, eslint-config-next 16.5.1. 정확한 버전은 package-lock.json에 고정.
- 문제와 수정: 제한된 실행 환경에서 npm·GitHub DNS 조회 실패(ENOTFOUND/Could not resolve host). 승인된 네트워크 실행으로 재검사 성공. ESLint 10.17.0 시험 중 `npm ls eslint --all`에서 하위 플러그인의 peer 범위 불일치 FAIL을 발견해 9.39.5로 수정. ESLint 9 지원 종료 경고는 남아 README에 기록했다. 강제 peer 우회는 하지 않는다.
- 추가 수정: 최초 개발 서버가 AGENTS.md에 자동 블록 18줄을 추가했다. diff로 이번 자동 변경만 확인 후 복구했으며 줄바꿈까지 시작 SHA256과 일치시켰다. next.config.ts에 agentRules:false, experimental.agentUpgrade:false를 설정하고 서버 실행·빌드를 재검사했다. 샌드박스의 로컬 HTTP 조회 시간 초과는 로컬 전용 서버·검사 명령을 승인된 실행 환경에서 실행해 해결했다.

| 검사 | 명령·증거 | 실제 결과 | 판정 |
|---|---|---|---|
| 설치 재현성 | `npm ci --no-fund`(네트워크 재시도·시간 제한 포함) | 357개 설치, audit 358개, 알려진 취약점 0건. ESLint 9 지원 종료 경고 유지 | PASS |
| 의존성 정합성 | `npm ls eslint --all --parseable`, `npm ls --depth=0` | ESLint 9.39.5로 peer 불일치 해소, 종료 0 | PASS |
| 빌드 | `npm run build` | Next 16.5.1, 정적 / 및 /_not-found 생성, 종료 0. 자동 지침 변경 비활성화 후 재검사 | PASS |
| 타입 | `npm run typecheck` | 경로 타입 생성 및 tsc --noEmit, 종료 0 | PASS |
| lint | `npm run lint` | ESLint, 경고 허용 0 설정, 종료 0 | PASS |
| 기본 실행 | `npm run dev -- --port 3100`, Invoke-WebRequest | 127.0.0.1:3100 HTTP 200, 한국어 제목·기본 화면·신청 미제공 안내·lang=ko 확인. 검사 후 서버 종료 | PASS |
| 기존 파일 보호 | SHA256·git diff | AGENTS.md: 41718F22886E1CE84B4FD9A474CE97C4E983BE1858200DC0D624A3CCAA568760, DOCX: 952601B04DDC643B2DC754BC3B631E24F4ECFFB8A296667889CE619109066BA6. 시작값과 일치 | PASS |
| 비밀 파일 제외 | git check-ignore, .env.example 읽기 | .env.local·.env.production·.next·node_modules·.vercel 제외, 예시 파일만 허용·값 비어 있음 | PASS |
| 업로드 대상 비밀 패턴 검사 | 변경 텍스트의 주요 토큰·개인키 패턴 검사 | 발견 0건. 전체 Git 이력·브라우저·플랫폼 로그 검사를 대체하지 않음 | PASS |
| 앱 화면·신청·DB·배포 | T01~T23 및 브라우저 모바일·키보드 시각 검수 | 이번 범위 밖, 미실행. T24 개발 도구 검사만 수행 | NOT RUN |

- 검사 명령: 위 표 외 `Get-Location`, `git status --short --branch`, `git ls-remote origin refs/heads/main`, `git diff --check`, `Get-FileHash`, npm view(next/ESLint 설정 peer 범위), 원문·문서·설정 읽기 및 Git 저장 대상 검사.
- 1일차 승인: 이번 “2일차 진행” 요청으로 명세 승인 반영. 과거 기록의 승인 대기 상태는 당시 이력으로 보존한다.
- 미해결: ESLint 9 지원 종료 경고는 하위 플러그인의 10 호환 확보 후 갱신 필요. 무료 한도·DB 지정·배포 접근 제한 등 기존 미확인 사항은 유지한다. npm audit 0건은 취약점 부재 보장이 아니다.
- 다음 단계: 3일차 진행 가능하나 명시적 진행 지시 대기. DB·API·신청 화면은 아직 없으며 외부 배포·DB 변경은 수행하지 않았다.
- Git 저장 PASS: 이전 0~1일차 문서와 이번 개발환경 15개 파일을 로컬 main의 `5b44465`에 커밋했다. 기존 AGENTS.md와 DOCX의 커밋 변경은 없다.
- GitHub 업로드 NOT RUN(차단): `git push origin main` 실행 요청을 자동 승인 검토가 거절해 push 명령은 실행되지 않았다. 거절 사유는 대상 저장소가 공개 상태이고 GitHub 업로드 요청만으로 공개 범위 승인이 명확하지 않다는 것이다. 우회하지 않았으며 공개 업로드 여부를 사용자에게 확인 요청했다. 마지막 실제 원격 조회는 bf8728d다.
- 후속: 공개 저장소 업로드에 대한 명시적 승인 후 일반 push와 원격 커밋 검증을 수행한다. 이번 요청은 단계별 업로드의 지속 선호로 유지하되 차단을 해소한 것으로 간주하지 않는다. 업로드 차단 결과도 별도 로컬 문서 커밋으로 저장한다.
- 공개·비용: 현재 저장소에 대한 GitHub 업로드는 이번 요청으로 승인됐다. 저장소 공개 설정 자체는 변경하지 않는다. 무료 한도·DB 및 배포 준비의 기존 NOT RUN은 유지한다. Vercel list_projects(repoUrl) 응답은 조회 계정 범위에서 연결 프로젝트 0개였으며 다른 계정·서비스의 연동 부재까지 보장하지 않는다.
- 출처: [Next.js 공식 설치 문서](https://nextjs.org/docs/app/getting-started/installation), npm 레지스트리 실제 응답, [AGENTS.md](../AGENTS.md).

## 2026-12-15 | 1일차 기획·명세 작성

- 결론: 현주님의 “1일차 진행” 요청에 따라 로컬 문서 작업을 수행했다. PLAN.md·UI_SPEC.md 작성 및 원문 대조 검사를 완료했으며, 사용자 검토 전이므로 명세 확정과 1일차 최종 완료는 대기다.
- 선행 조건 처리: 0일차에서 필수 계정 접근·로컬 도구는 PASS였다. 공개 저장소와 미확인 비용·실습 환경은 그대로 남아 있다. 이번 명시적 진행 요청은 외부 변경 없는 1일차 문서 작성 승인으로만 적용했다. 0일차의 FAIL·NOT RUN을 PASS로 변경하거나 공개 범위 승인을 받은 것으로 간주하지 않는다.
- 시작 상태: `C:\yangsan-ai-lab`, main...origin/main, 미추적 docs/PROGRESS.md 존재. 기존 기록을 보존하고 이번 기록을 추가했다.
- 변경 파일: `docs/PLAN.md`, `docs/UI_SPEC.md` 신규 작성, `docs/PROGRESS.md` 갱신.
- 계획 → 구현: AGENTS.md·기존 PROGRESS.md 확인 → 목표·범위·데이터/API·단계·검수 기준과 9개 화면 구역·버튼·양식 상태를 문서화 → 대조·파일 보호 검사.

| 검사 | 기대값 | 실제값·증거 | 판정 |
|---|---|---|---|
| 원문·기존 기록 확인 | 지침과 기존 변경 보호 | Get-Content 및 git status로 확인 | PASS |
| 요구사항 대조 | 대상·과정·제외·화면·입력·DB/API·보안·단계·검수 반영 | PLAN.md·UI_SPEC.md를 AGENTS.md와 대조, 충돌 발견 없음 | PASS |
| 필수 구역·버튼 | 9개 구역과 원문 버튼 이동·과정 연동 | UI_SPEC.md 1~2절에서 전부 확인 | PASS |
| 성공·실패 구분 | 모의·처리 중·실제 성공·오류·중복·재시도 명시 | 두 문서의 상태·응답 표에서 확인 | PASS |
| 문서 형식·링크·기존 파일 보호 | 공백 오류 없음, 상대 링크 유효, 기존 두 파일 동일 | PowerShell 문서 검사·SHA256 비교 및 git diff 검사 | PASS |
| 실제 앱·API·DB·배포 및 T01~T24 | 후속 단계에서 실제 검사 | 코드·환경을 만들거나 실행하지 않음 | NOT RUN |
| 사용자 검토로 명세 확정 | 사용자 승인 | 새 문서에 대한 검토·승인 대기 | NOT RUN |

- 검사 명령: `Get-Location`, `git status --short --branch`, `Get-Content AGENTS.md`, `Get-Content docs/PROGRESS.md`, `rg --files`, 작성 문서 읽기·항목 대조, `git diff --check`, `git diff --quiet`, `git diff --cached --quiet`, `Get-FileHash`, PowerShell 상대 링크·필수 항목·줄 끝 공백 검사.
- 미해결: 0일차 공개 범위·무료 조건·실습 환경 미확인 사항, 새 명세의 사용자 승인. 상세 UI 동작은 검토안이며 요청 크기의 정확한 바이트 기준·복합 오류 판정 순서는 5일차에 확정한다.
- 수정 사항: 코드·SQL·설치·외부 변경 없음. 이번 문서 대조에서 수정이 필요한 원문 충돌은 발견하지 못했다.
- 다음 단계: 2일차 보류. 사용자 명세 검토 및 2일차 진행 승인 전에는 초기화·설치하지 않는다. push·배포·DB 변경·공개 범위 변경·유료 사용은 별도 명시적 승인 대상이다.
- Git 저장 지점: 기존 bf8728d 유지. 이번 문서는 로컬 변경으로 남기며 새 커밋·push는 하지 않았다.
- 출처: [AGENTS.md](../AGENTS.md), [PLAN.md](PLAN.md), [UI_SPEC.md](UI_SPEC.md). 외부 자료는 사용하지 않았다.

## 2026-12-15 | 0일차 사전 준비

- 결론: 저장소·실행 환경·서비스 계정 접근 검사를 완료했다. 공개 범위 승인, 무료 조건·사용량, 실습 환경 지정은 미확인이다. 0일차 기록은 완료했으나 준비 완료 판정 및 1일차 진입은 보류한다.
- 범위: AGENTS.md 전체 검토, 로컬 상태 및 읽기 전용 계정 접근 확인, 준비 체크리스트 작성만 수행했다.
- 변경 파일: `docs/PROGRESS.md` 신규 작성. 기존 파일 수정, 설치, 초기화, 커밋, push, 배포, DB 변경은 수행하지 않았다.
- 판정: PASS = 실제 검사 통과, FAIL = 실제 검사 결과가 기대에 미달, NOT RUN = 실제 미검사. 서비스 목록 조회 성공은 앱 연결·저장·배포 성공을 뜻하지 않는다.

### 전체 요구사항 확인

- 양산 지역 AI 초보 성인을 위한 한국어 원페이지 교육용 가상 신청이다. Next.js App Router·TypeScript·GitHub·Supabase·Vercel을 사용한다.
- AI 기획반과 웹 제작반만 제공하며 입력은 과정과 정확한 `LAB-숫자 3자리`뿐이다. 개인정보·로그인·결제·관리자·외부 AI API는 제외한다.
- 상단 메뉴, 메인 제목, 교육 대상, 과정 소개, 학습 결과, 절차, 양식, 결과, 하단 안내의 9개 구역과 과정 선택 연동을 구현한다. 큰 글씨·모바일·키보드·오류·처리 중 상태를 검사한다.
- DB 연결 전에는 모의 결과를 명시한다. 실제 연결 후 저장 확인 시에만 완료 안내를 표시한다.
- DB는 `public.applications`에 UUID, course, lab_code, 서버 생성 시각을 저장한다. CHECK, UNIQUE(course, lab_code), RLS 및 익명·일반 인증 직접 접근 차단이 필요하다. 다른 과정의 같은 코드는 허용한다.
- API는 `POST /api/applications`만 제공한다. 두 필드만 엄격하게 검사하며 자동 보정하지 않는다. 요청 크기·형식 제한과 201/400/409/413/415/500 처리를 구현한다.
- 서버 키는 서버 전용으로 격리하며 비밀 파일은 Git에서 제외한다. 승인된 테스트 환경·공개 범위만 사용하고 추가 비용 0원 가능 여부를 실제 계정에서 확인해야 한다.
- 1~7일차는 각각 명세, 초기화, 화면, DB, API, 테스트 배포, 통합 검수다. 최종 완료에는 T01~T24 실검사와 사용자 승인이 필요하다. 이번에는 모두 진행하지 않았다.

### 저장소 및 실행 환경 검사

| 항목 | 실제 결과·증거 | 판정 |
|---|---|---|
| 작업 경로 | `Get-Location`: `C:\yangsan-ai-lab` | PASS |
| 작업 시작 Git 상태 | `git status --short --branch`: `## main...origin/main`, 변경 항목 없음 | PASS |
| 저장 지점 | `git log -1 --format='%h %cs'`: `bf8728d 2026-12-15` | PASS |
| 기존 파일 | `git ls-files`, `rg --files`, `Get-ChildItem -Force -Name`: AGENTS.md, Codex_실행계획서.docx 및 .git | PASS |
| 지침 검토 | `Get-Content -LiteralPath AGENTS.md`: 전체 요구사항과 0일차 명세 확인 | PASS |
| 로컬 Node.js | `node --version`: v24.21.0 | PASS |
| 로컬 npm | `npm --version`: 11.19.0 | PASS |
| 로컬 Git | `git --version`: 2.55.0.windows.5 | PASS |
| 기존 파일 보호 | 작성 전후 SHA256 및 Git diff 확인. 기존 두 파일 변경 없음 | PASS |
| 앱 실행·빌드·타입·lint 및 T01~T24 | package.json·lockfile·앱 코드 없음. 2일차 이후 검사 범위 | NOT RUN |

설치 가능한 로컬 도구는 확인했다. 아직 Next.js를 설치하거나 특정 버전과의 호환성을 검증하지 않았다. 불필요한 설치는 하지 않는다. 기존 DOCX는 수정하거나 별도 명세로 채택하지 않았으며 이번 요구사항 기준은 AGENTS.md다.

### 필수 계정 및 공개 범위 검사

| 항목 | 실제 결과·증거 | 판정 |
|---|---|---|
| ChatGPT/Codex 접근 | 현재 Codex 세션에서 저장소 읽기 및 명령 실행 가능 | PASS |
| GitHub 계정 접근 | GitHub `get_profile` 인증 응답 성공. 개인정보는 기록하지 않음 | PASS |
| 대상 저장소 접근 | GitHub `get_repo`: main, 읽기·쓰기·관리 권한 확인. 원격 쓰기는 미수행 | PASS |
| 비공개 우선 원칙 대비 현황 | `get_repo`의 visibility가 `public`. 비공개 우선 원칙과 차이가 있고 공개 승인 근거 미확인 | FAIL |
| Supabase 계정 접근 | `list_projects` 성공. 기존 프로젝트 2개: ACTIVE_HEALTHY 1개, INACTIVE 1개 | PASS |
| 신규 실습 DB 지정·접속·권한 | 어느 기존 프로젝트도 이번 실습 대상으로 지정하지 않음. DB 접속·SQL·키 조회 미수행 | NOT RUN |
| Vercel 계정 접근 | `list_teams(limit:10)` 성공, 팀 1개 확인 | PASS |
| 승인된 Vercel 테스트 환경·접근 제한 | 대상 프로젝트·배포 범위·실제 접근 제한 미검사 | NOT RUN |
| 계정별 무료 조건·사용량 | 청구·사용량 화면 및 현재 약관 미검사. 무료 또는 비용 0원으로 확정하지 않음 | NOT RUN |

주의: 로컬의 origin/main 추적 정보는 원격 최신 상태 보장이 아니다. fetch/pull/push는 하지 않았다. 공개 저장소 상태는 실제 원격 메타데이터 조회 결과다. 공개 범위 변경은 승인 없이 수행하지 않는다.

### 사용자 확인용 준비 체크리스트

아래 항목은 현재 모두 NOT RUN이며, 비밀값이나 실제 개인정보를 채팅·문서에 복사하지 않는다. 결과는 플랜 이름, 잔여량, 접근 가능 여부 등 비밀이 아닌 요약만 확인한다.

- [ ] ChatGPT/Codex: 계정 설정에서 현재 플랜, Codex 사용 가능량·초기화 시각, 추가 사용 과금 여부를 확인한다. 현재 세션 실행 가능과 잔여 한도는 별개다.
- [ ] GitHub: Billing and licensing에서 플랜·사용량·예산을 확인하고 비공개 저장소 사용 조건을 확인한다. 대상 저장소 Settings → General → Danger Zone에서 현재 공개 상태를 확인한다. 비공개 전환 또는 현 공개 범위 유지에 대한 명시적 승인을 확보한다. 설정 변경은 이번에 수행하지 않는다.
- [ ] Supabase: 조직의 Billing 및 Usage에서 플랜·잔여 프로젝트 한도·DB/스토리지/트래픽·초과 과금·지출 제한을 확인한다. 신규 격리 실습 DB를 사용할 수 있는지 확인하되 생성·재개·SQL 실행은 별도 승인 후 진행한다.
- [ ] Vercel: 팀의 Billing 및 Usage에서 플랜·잔여 사용량·초과 과금과 교육용 사용 조건을 확인한다. 승인할 테스트 범위와 현재 플랜에서 제공되는 Deployment Protection 적용 가능 여부를 확인한다. Preview 주소만으로 비공개라고 판단하지 않는다.
- [ ] 접근 제한을 비용 0원으로 충족할 수 없다면 로컬 검사 유지 여부를 결정한다. 이번에는 배포하지 않는다.

### 완료 기준 및 다음 단계

- PASS: 미확인 준비 항목을 숨기지 않고 명시했으며 0일차 준비 체크리스트와 실제 검사 증거를 기록했다.
- FAIL: 공개 저장소 상태와 비공개 우선 원칙의 차이가 해결되지 않았다. 이 판정은 접근 실패나 비밀 유출 발견을 의미하지 않는다.
- NOT RUN: 계정별 무료 조건·잔여 한도, 실습 DB 및 테스트 배포 환경 지정·권한 검증. 비밀 노출 전체 검사도 이번에 수행하지 않았으므로 안전성을 확정하지 않는다.
- 다음 단계: 보류. 공개 범위 승인과 필수 준비 미확인 항목을 해소한 뒤 현주님의 명시적 1일차 진행 승인이 필요하다.
- Git 저장: 기존 커밋 bf8728d를 기준으로 신규 문서 변경만 남겼다. 새 커밋·원격 저장은 미수행이다.

### 실행 기록

- 로컬 읽기: `Get-Location`, `git status --short --branch`, `rg --files`(의존성·lockfile 제외), `Get-Content -LiteralPath AGENTS.md`, `git ls-files`, `git log -1 --format='%h %cs'`, `Get-ChildItem -Force -Name`.
- 도구 버전: `node --version`, `npm --version`, `git --version`.
- 원격 대상 식별: `git config --get remote.origin.url` 결과에서 저장소 경로만 추출. 원문 URL은 출력하지 않음.
- 읽기 전용 연결 검사: GitHub get_profile/get_repo, Supabase list_projects, Vercel list_teams.
- 보호·문서 확인: `Get-FileHash -Algorithm SHA256`, `git diff --quiet`, `git diff --cached --quiet`, `git diff --check`, `git status --short`, 생성 문서 읽기.

### 출처 및 후속 확인 경로

- 요구사항 원문: [AGENTS.md](../AGENTS.md)
- 현재 계정 접근·공개 상태 근거: 위 연결 도구의 실제 응답. 아래 링크의 요금·정책 내용은 이번에 열람하지 않았으며 후속 확인용이다.
- [ChatGPT 계정 설정](https://chatgpt.com/#settings)
- [GitHub 청구 설정](https://github.com/settings/billing)
- [Supabase 대시보드](https://supabase.com/dashboard)
- [Vercel 대시보드](https://vercel.com/dashboard)
