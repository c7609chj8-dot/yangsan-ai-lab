# 양산 AI 실전연구소 실습 운영 절차

## 수업 전 확인

1. [인증이 필요한 실습용 Preview](https://yangsan-ai-lab-mpzg-bt91hu9e3-time-6148.vercel.app/)를 승인된 계정으로 연다. 제목과 두 과정, 실제 개인정보 입력 금지 안내를 확인한다.
2. 로그인하지 않은 세션에서는 Vercel 인증 화면으로 이동해야 한다. 인증 없이 양식에 접근할 수 있으면 주소 안내를 중단하고 프로젝트의 Deployment Protection을 확인한다. 보호 우회 링크를 만들지 않는다.
3. 과정과 사용하지 않은 가상 코드만 준비한다. 두 과정은 AI 기획반과 웹 제작반이다. LAB-000부터 LAB-999까지 허용한다. 이름·연락처 등은 받지 않는다. LAB 코드는 본인 인증 수단으로 쓸 수 없다.
4. 신청 성공 화면은 실제 DB 저장을 의미한다. 재시도 전에 [오류별 조치](#오류별-조치)를 확인한다. 유효한 신청 한 번은 실습 데이터 한 행을 남긴다.

기존 Production 홈페이지는 비로그인 상태에서 HTTP 200으로 열렸다. 실습 링크로 사용하지 않는다. 이번 승인 범위에 운영 배포·공개 범위 변경·신규 사용자 초대·유료 기능은 포함되지 않는다.

## 로컬 설치와 실행

Node.js 24.x, npm 11.x, Git을 사용한다. 저장소 루트에서 작업하고 기존 변경을 먼저 확인한다. 새 환경에서만 npm ci로 lockfile에 맞게 설치한다. 설치된 의존성은 npm ci 실행 시 교체된다.

```powershell
Set-Location C:\yangsan-ai-lab
git status --short --branch
node --version
npm --version
npm ci
if (-not (Test-Path -LiteralPath .env.local)) {
    Copy-Item -LiteralPath .env.example -Destination .env.local
}
git check-ignore .env.local
```

실제 값은 편집기에서 .env.local에 직접 넣는다. 설정이 끝나면 개발 서버는 `npm run dev`로 시작하고 [로컬 페이지](http://127.0.0.1:3000/)를 연다. Ctrl+C로 종료한 후 빌드·검수한다.

```powershell
npm test
npm run lint
npm run build
npm run typecheck
npm run start -- --port 3100
```

각 명령이 성공한 뒤 다음 명령을 실행한다. 검수용 서버를 유지한 채 별도 터미널에서 `node scripts/check-api.mjs`를 실행하면 저장 성공 요청을 생략하고 잘못된 요청과 조회 차단을 확인한다. 실행 종료 시 서버 터미널에서 Ctrl+C를 누른다.

## 환경변수와 보호 범위

| 항목 | 설정 방법 |
|---|---|
| SUPABASE_URL | 승인한 ai-education-hub-dev의 HTTPS 프로젝트 기본 주소. REST 경로나 쿼리를 붙이지 않는다. |
| SUPABASE_SERVER_KEY | 같은 프로젝트의 서버 전용 키. 브라우저 공개용 키를 사용하지 않는다. Vercel에서는 Secret으로 저장한다. |
| 로컬 | .env.local만 사용한다. .env.example에는 두 변수의 이름과 빈 값만 둔다. 바꾼 후 서버를 재시작한다. |
| Vercel | time 팀의 yangsan-ai-lab-mpzg, Preview, codex/day6-preview 브랜치로 두 변수 모두 제한한다. 변경 후 새 Preview에 반영한다. |

- 두 이름에 NEXT_PUBLIC_을 붙이지 않는다. 값, 환경 파일 원문, 원본 요청, 인증 쿠키를 Git·채팅·로그·오류 보고서에 넣지 않는다.
- 서버 키는 RLS를 우회할 수 있다. 이 앱의 INSERT 제한은 applications 테이블에 설정한 권한이다. 해당 키가 다른 테이블에서도 같은 제한을 갖는다고 가정하지 않는다.
- 노출이 의심되면 해당 환경 사용을 중지한다. 노출 경로와 시간을 값 없이 기록하고 소유자에게 알린다. 다른 서비스의 사용 여부와 교체 범위를 확인한 뒤 승인된 절차로 키를 교체·폐기하고 새 Preview에서 재검증한다.

## 오류별 조치

| 증상 | 확인 및 대응 |
|---|---|
| 인증 화면 또는 401 | 승인된 계정인지 확인한다. 로그인하지 않은 사용자의 접근 차단은 정상이다. 운영 도메인으로 이동하거나 보호 기능을 끄지 않는다. |
| 201 | 완료 안내와 과정·가상 코드를 확인한다. 같은 조합을 반복 제출하지 않는다. |
| 400 | 과정과 대문자 LAB-숫자 세 자리를 확인한다. 공백·줄바꿈·추가 필드·비문자·깨진 JSON은 거부된다. |
| 409 | 같은 과정·코드가 이미 있다. 새로운 실습이면 미사용 조합을 고른다. 직전 요청이 시간 초과됐다면 먼저 저장 여부를 집계로 확인한다. |
| 413 / 415 | 각각 요청 본문 1024바이트 초과, 지원하지 않는 전송 형식이다. application/json으로 course와 lab_code 두 문자열만 보낸다. |
| 500 또는 네트워크 오류 | 성공으로 안내하지 않는다. 환경·브랜치·최근 배포 시점·두 변수의 존재·Supabase 상태·INSERT 권한을 점검한다. 장애 복구 후 같은 조합으로 재시도한다. |
| 빌드 실패 | Node 24.x, lockfile, 검사 명령과 실패한 커밋을 확인한다. 정상 Preview를 유지한다. 비밀값을 제거한 오류 요약만 남긴다. |

장애 모의는 정상 서버와 다른 PowerShell 터미널에서 아래처럼 무효 주소를 지정한다. 실제 DB나 .env.local은 변경되지 않는다. Ctrl+C로 종료하면 해당 터미널의 기존 설정을 복원한다.

```powershell
$previousUrl = $env:SUPABASE_URL
try {
    $env:SUPABASE_URL = 'invalid-local-test-only'
    npm run start -- --port 3101
} finally {
    $env:SUPABASE_URL = $previousUrl
}
```

장애 서버의 [양식](http://127.0.0.1:3101/)을 열어 실패 안내, 입력 유지, 재시도를 확인한다. 검사가 끝나면 해당 프로세스만 종료한다.

## 배포와 복구

- [배포 절차](DEPLOY.md)에서 프로젝트와 브랜치, SHA, 접근 범위를 확인한다. Git 자동 배포는 꺼져 있다. main에 문서가 올라가도 검증된 Preview 소스는 달라지지 않는다.
- 검증된 기준점은 `578b251`과 `dpl_7fEGdL7Js4ecxs2urAAfZSdexbAi`이다. 문제가 생기면 신규 주소 사용을 중지하고 유효한 기존 보호 주소를 확인한다. 서버 키가 없던 첫 Preview로 돌아가지 않는다.
- 재배포가 필요한 경우 권한과 비용 범위를 먼저 확인한다. 검증한 소스와 올바른 환경변수로 Preview를 만든 뒤 인증 차단, 로그인 후 신청, 중복, DB 행 수, 비밀 검사를 다시 수행한다. Production으로 승격하지 않는다.
- Git 복구로 DB 데이터가 복원되지는 않는다. DB 복구·스키마 수정·행 삭제·운영 전환은 별도 승인 후 대상과 복구 계획을 확인한다.

## 테스트 데이터 관리

신청 전후에 권한 있는 운영자가 승인된 프로젝트에서 아래와 같이 집계만 확인한다. 예시 과정과 코드를 실제로 검사할 가상 조합으로 바꾼다. 앱에는 조회 API가 없다.

```sql
select count(*) as total,
       count(*) filter (where course = 'ai-planning' and lab_code = 'LAB-001') as matching
from public.applications;
```

- 정상 신규 신청은 matching이 0에서 1로, 중복은 1에서 1로 유지돼야 한다. 다른 과정에는 같은 코드를 사용할 수 있다. 최종 검수 시 총 14행이다.
- 사용한 AI 기획반 코드는 LAB-001, 100, 102, 103, 200, 301, 306이다. 웹 제작반은 LAB-001, 002, 100, 101, 104, 201, 302다. 모든 숫자 앞에 LAB-을 붙인다.
- 기존 `scripts/check-api.mjs --write`의 고정 조합은 이미 사용됐다. 그대로 재실행하지 않는다. 승인한 테스트 범위에서 새 조합을 확인해 사용하고 검사 기록에 남긴다.
- 비어 있지 않은 테이블에 초기 설치용 schema.sql이나 빈 테이블 전용 verify.sql을 재실행하지 않는다. 기존 8개 다른 테이블, 인증 설정 및 저장된 가상 신청 행은 보존한다.

관련 문서는 [검수 보고서](TEST_REPORT.md), [DB 계약](DB_SPEC.md), [API 계약](API_SPEC.md), [진행 기록](PROGRESS.md)이다.
