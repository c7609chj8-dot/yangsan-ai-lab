# 양산 AI 실전연구소

양산 지역 AI 초보 성인을 위한 교육용 가상 신청 프로젝트입니다. **보호된 Preview와 로컬에서 7일차 필수 검사 24건을 통과하고 사용자 최종 승인을 받았습니다.** [검수 보고서](docs/TEST_REPORT.md)에서 결과와 한계를, [운영 절차](docs/OPERATIONS.md)에서 실행·오류 대응·복구 방법을 확인하세요.

## 환경 및 설치

- Node.js 24.x, npm 11.x를 기준으로 검사합니다. Git이 필요합니다.
- `package-lock.json`을 기준으로 npm을 사용합니다. 설치 버전은 `npm ls --depth=0`으로 확인합니다.
- ESLint는 Next.js 설정의 하위 플러그인 호환 범위 때문에 9.39.5로 고정했습니다. npm에 지원 종료 경고가 있으며 플러그인의 ESLint 10 지원 확보 시 함께 갱신해야 합니다. 강제 peer 우회 옵션은 사용하지 않습니다.
- 기존 AGENTS.md와 기획 문서를 보호하기 위해 자동 생성기로 덮어쓰지 않고 수동 초기화했습니다.
- `next.config.ts`에서 `agentRules`와 `experimental.agentUpgrade`를 꺼서 개발 서버가 기존 AGENTS.md에 자동 문구를 추가하지 않도록 했습니다.

```powershell
npm ci
npm run dev
```

[로컬 기본 화면](http://127.0.0.1:3000)을 엽니다. 개발 서버는 로컬 주소에만 바인딩됩니다. 종료는 실행 터미널에서 Ctrl+C를 누릅니다.

## 검사 및 프로덕션 모드 실행

```powershell
npm run lint
npm test
npm run typecheck
npm run build
npm run start
```

- `typecheck`는 Next.js 경로 타입 생성 후 TypeScript 검사를 실행합니다.
- `build` 성공 후 `start`를 실행합니다. dev와 start는 기본적으로 같은 포트를 사용하므로 동시에 실행하지 않습니다.
- 포트가 사용 중이면 기존 작업을 임의 종료하지 말고 `npm run dev -- --port 3001`처럼 다른 포트를 사용합니다.
- `.next`는 생성 결과입니다. 개발 서버와 빌드를 동시에 실행하지 않습니다.
- 한국어 원페이지에서 과정과 가상 LAB 코드를 입력합니다. 실제 저장이 확인된 경우에만 완료를 표시하며 설정 누락·저장 오류는 실패로 표시합니다. 실제 모집 신청이 아닙니다.
- `npm test`는 Node.js 기본 테스트 도구로 입력, 실제 크기 제한, API 응답, 저장 어댑터를 검사합니다. react-server 조건은 서버 전용 모듈 검사 용도이며 테스트의 저장 응답 대역은 실제 DB 검사 증거가 아닙니다.
- 실제 로컬 HTTP 검사는 `node scripts/check-api.mjs`로 실행합니다. DB 쓰기는 기본 제외이며 API_SPEC.md의 별도 --write 절차를 따릅니다.

## 환경변수 및 안전한 저장

- 화면·빌드는 환경변수가 없어도 실행되지만, 유효한 신청은 저장 연결이 없으면 500으로 실패합니다. 모의 성공으로 대체하지 않습니다.
- `.env.example`에는 `SUPABASE_URL`, `SUPABASE_SERVER_KEY`의 빈 값만 유지합니다. 실제 값은 Git 제외된 `.env.local`에 직접 설정합니다.
- 현재 연결 대상은 사용자가 지정한 ai-education-hub-dev입니다. .env.local의 URL만 변경하고 서버 키 값은 보존했습니다. 키도 이 프로젝트의 서버용 Secret key여야 합니다. publishable 키를 넣으면 저장되지 않습니다.
- 이 대상에는 명시적 승인 후 applications만 신규 생성하고 제약·권한·RLS·롤백 검사를 통과했습니다. 기존 8개 테이블의 구조·권한 메타데이터는 유지됐으며 서버 키 설정 후 실제 API 저장·중복·동시 요청 검사도 통과했습니다.
- 서버 모듈은 SDK 없이 Supabase REST INSERT를 사용합니다. 신규 의존성은 브라우저 번들 사용을 차단하는 server-only 0.0.1입니다. NEXT_PUBLIC_ 접두사를 서버 키에 붙이지 않습니다.
- 환경변수 변경 후 실행 서버를 재시작합니다. 비밀값은 Git·문서·채팅·로그에 복사하지 않습니다.
- `.gitignore`는 의존성, 빌드 결과, 비밀 환경 파일, Vercel 설정 파일을 제외합니다.
- robots 메타데이터는 검색 제외 요청일 뿐 접근 제한이 아닙니다.

## 구조

| 경로 | 역할 |
|---|---|
| `src/app/layout.tsx` | 한국어 문서 및 공통 레이아웃 |
| `src/app/page.tsx` | 원페이지 진입점 |
| `src/components/LandingPage.tsx` | 과정 소개·이동·실제 신청 상태 및 접근성 |
| `src/lib/validation.ts` | 과정·LAB 코드 검증 |
| `src/lib/application-handler.ts` | 크기·JSON·입력 검증과 응답 |
| `src/lib/supabase-server.ts` | 서버 전용 Supabase INSERT |
| `src/app/api/applications/route.ts` | POST 요청 진입점 |
| `scripts/check-api.mjs` | 로컬 직접 HTTP 검사, 쓰기 옵션 별도 |
| `tests/validation.test.mjs` | 의존성 없는 입력 검증 검사 |
| `src/app/globals.css` | 기본 글꼴·여백·색상 |
| `docs/PLAN.md` | 범위·기능·데이터/API 계약 |
| `docs/UI_SPEC.md` | 후속 화면 구현 명세 |
| `docs/DB_SPEC.md` | 신규 실습 DB 적용 범위·권한·검사 절차 |
| `docs/API_SPEC.md` | API 계약·응답·환경변수·실제 검사 절차 |
| `docs/DEPLOY.md` | 보호된 Preview 설정·환경변수·검사·복구 절차 |
| `docs/TEST_REPORT.md` | 7일차 T01~T24 기대값·실제값·판정 |
| `docs/OPERATIONS.md` | 실습 준비·실행·오류 조치·복구·데이터 관리 |
| `supabase/schema.sql` | 승인 후 신규 DB에 적용할 스키마 |
| `supabase/verify.sql` | 빈 실습 테이블에서 롤백하며 제약·권한·RLS 검사 |
| `docs/PROGRESS.md` | 단계별 실제 검사와 미해결 항목 |

## 작업 범위와 GitHub

- 사용자 승인에 따라 단계별 작업 완료 시 검사 후 커밋·push합니다. 비밀·개인정보·빌드 결과는 올리지 않습니다.
- 원격 변경이 있으면 먼저 확인하며 force push로 덮어쓰지 않습니다.
- 2026-12-15 현재 공개 GitHub 저장소 업로드에 대한 명시적 승인을 받았습니다. 외부 배포·DB 변경·유료 서비스 사용 승인과는 구분합니다.
- Vercel 연결이 확인되어 `vercel.json`의 `git.deploymentEnabled: false`로 모든 브랜치의 Git 자동 배포를 제외했습니다. 수동 배포·다른 서비스의 연동까지 막는 설정은 아니며 승인된 배포 단계에서 다시 검토합니다.
- 6일차에 사용자가 승인한 yangsan-ai-lab-mpzg의 보호된 Preview를 배포했습니다. 비로그인 차단과 인증 후 화면 접속을 확인했습니다. 기존 운영 주소는 실습용으로 사용하지 않습니다.
- 6일차 [보호된 Preview](https://yangsan-ai-lab-mpzg-bt91hu9e3-time-6148.vercel.app/)에서 두 과정의 실제 저장과 중복 안내를 확인했습니다. 로컬 환경변수는 Vercel에 자동 전송되지 않습니다. [배포 절차](docs/DEPLOY.md)와 [진행 기록](docs/PROGRESS.md)을 확인하세요.
- 테스트 데이터는 보존합니다. 재실행 전에 새 미사용 코드 조합을 준비하고 승인 없이 행을 삭제하지 않습니다.

## 신규 DB 적용 전 검토

현재 연결한 실습 테이블에는 가상 신청이 저장돼 있습니다. 아래 절차는 별도 승인한 신규 실습 DB를 준비할 때만 사용합니다.

- [DB_SPEC.md](docs/DB_SPEC.md), [schema.sql](supabase/schema.sql), [verify.sql](supabase/verify.sql)을 검토합니다.
- 신규 실습 DB만 사용합니다. 기존 테이블이 있으면 스키마 적용을 중단하고 기존 데이터가 있으면 검증을 중단합니다. 임의 삭제·초기화는 하지 않습니다.
- 전체 SQL을 순서대로 실행합니다. 검증 파일의 PASS 행과 ROLLBACK 이후 모든 boolean=true를 확인해야 합니다.
- 키나 DB 비밀번호를 GitHub·문서·채팅에 올리지 않습니다.

출처: [AGENTS.md](AGENTS.md), [Next.js 공식 설치 문서](https://nextjs.org/docs/app/getting-started/installation). 실제 수행 결과는 [PROGRESS.md](docs/PROGRESS.md)를 확인합니다.
