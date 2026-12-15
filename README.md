# 양산 AI 실전연구소

양산 지역 AI 초보 성인을 위한 교육용 가상 신청 프로젝트입니다. 현재는 **3일차 화면·모의 신청** 단계입니다. 과정 소개와 LAB 코드 검증, 모의 결과를 제공합니다. 실제 API·DB 저장 기능은 아직 없습니다.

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
- 한국어 원페이지에서 과정 선택 후 LAB-001 같은 가상 코드를 입력합니다. 모의 완료와 “DB에는 저장되지 않았습니다.” 안내를 확인합니다. 실제 모집 신청이 아닙니다.
- `npm test`는 Node.js 기본 테스트 도구로 전체 1,000개 LAB 코드, 잘못된 코드·타입·과정 값을 검사합니다. 추가 테스트 의존성은 없습니다.
- 브라우저에서 확인한 360px·1280px 화면과 버튼·키보드·모의 신청 결과는 PROGRESS.md에 기록합니다. 모의 검사 통과는 실제 DB·API 검사의 통과를 의미하지 않습니다.

## 환경변수 및 안전한 저장

- 3일차까지 환경변수가 없어도 실행됩니다. Supabase SDK·키·연결 설정은 추가하지 않았습니다. 모의 신청은 브라우저 메모리에서만 처리하며 새로고침하면 초기화됩니다.
- `.env.example`의 `SUPABASE_URL`, `SUPABASE_SERVER_KEY`는 후속 단계용 빈 예시입니다.
- 실제 환경변수는 승인된 DB 연결 단계에서 로컬 `.env.local`에 설정하며 Git·문서·채팅에 키를 기록하지 않습니다.
- `.gitignore`는 의존성, 빌드 결과, 비밀 환경 파일, Vercel 설정 파일을 제외합니다.
- robots 메타데이터는 검색 제외 요청일 뿐 접근 제한이 아닙니다.

## 구조

| 경로 | 역할 |
|---|---|
| `src/app/layout.tsx` | 한국어 문서 및 공통 레이아웃 |
| `src/app/page.tsx` | 원페이지 진입점 |
| `src/components/LandingPage.tsx` | 과정 소개·이동·모의 신청 상태 및 접근성 |
| `src/lib/validation.ts` | 과정·LAB 코드 검증 |
| `tests/validation.test.mjs` | 의존성 없는 입력 검증 검사 |
| `src/app/globals.css` | 기본 글꼴·여백·색상 |
| `docs/PLAN.md` | 범위·기능·데이터/API 계약 |
| `docs/UI_SPEC.md` | 후속 화면 구현 명세 |
| `docs/PROGRESS.md` | 단계별 실제 검사와 미해결 항목 |

## 작업 범위와 GitHub

- 사용자 승인에 따라 단계별 작업 완료 시 검사 후 커밋·push합니다. 비밀·개인정보·빌드 결과는 올리지 않습니다.
- 원격 변경이 있으면 먼저 확인하며 force push로 덮어쓰지 않습니다.
- GitHub 업로드 승인은 외부 배포·DB 변경·유료 서비스 사용 승인과 별개입니다. GitHub 연동 자동 배포 여부와 접근 제한은 배포 단계에서 확인해야 합니다.
- 공개 저장소 업로드는 자동 승인 검토에서 차단된 상태입니다. 명시적 공개 업로드 승인 전에는 로컬 커밋으로 보존합니다.
- 다음 단계는 4일차 DB 설계이며 별도 진행 지시를 기다립니다. SQL 실행과 DB 변경은 별도 승인이 필요합니다.

출처: [AGENTS.md](AGENTS.md), [Next.js 공식 설치 문서](https://nextjs.org/docs/app/getting-started/installation). 실제 수행 결과는 [PROGRESS.md](docs/PROGRESS.md)를 확인합니다.
