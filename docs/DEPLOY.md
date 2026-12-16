# 6일차 보호된 테스트 배포

2026-12-16 검증한 [실습용 Preview](https://yangsan-ai-lab-mpzg-bt91hu9e3-time-6148.vercel.app/)는 codex/day6-preview의 578b251이다. Vercel 인증이 필요하다. 서버 키가 없는 첫 배포와 운영 주소는 실습에 사용하지 않는다.

- time 팀에서 사용자가 승인한 프로젝트의 보호된 Preview만 사용한다. 기존 Production, 도메인, 요금제, DB 스키마는 변경하지 않는다.
- 배포 전 GitHub 저장소와 연결된 프로젝트 ID를 재확인한다. 이전 대상이 조회되지 않으면 과거 설정을 새 대상에 적용된 것으로 간주하지 않는다.
- 실제 상태·배포 ID·URL·검사 결과는 PROGRESS.md를 따른다. 설정 확인만으로 배포 완료 또는 비공개를 판정하지 않는다.

## 대상과 소스

| 항목 | 지정 값 |
|---|---|
| GitHub | c7609chj8-dot/yangsan-ai-lab, 현재 공개 저장소 |
| Vercel 팀 | time / time-6148 |
| 현재 GitHub 연결 프로젝트 | yangsan-ai-lab-mpzg |
| 테스트 브랜치 | codex/day6-preview |
| 배포 환경 | Preview. production 지정·승격은 하지 않음 |
| DB | 사용자 지정 ai-education-hub-dev, applications 테이블만 |
| Node | 로컬과 package.json은 24.x, 현재 프로젝트 기본값은 26.x. Preview의 실제 빌드 버전 별도 확인 |

- GitHub에서 해당 저장소를 Vercel 프로젝트에 연결한다. 현재 기존 연결을 재사용하며 새 프로젝트·도메인을 만들지 않는다.
- 로컬 체크 통과 커밋을 GitHub main과 테스트 브랜치에 저장하고 해당 테스트 브랜치의 커밋으로 수동 Preview를 생성한다. 실제 배포 SHA를 기록한다.
- vercel.json의 git.deploymentEnabled=false를 유지해 작업 기록 push가 자동 배포로 이어지지 않게 한다. 수동 Preview 요청은 별도 실행한다.
- publicSource를 켜거나 배포 보호를 해제하지 않는다. CLI·CI 토큰을 채팅에 요청하거나 인증 파일을 읽어 출력하지 않는다.

## 접근 제한

- 2026-12-16에 GitHub 저장소 ID로 확인한 프로젝트는 yangsan-ai-lab-mpzg 하나다. 전날 설정한 yangsan-ai-lab은 조회 시 404를 반환했다. 두 프로젝트의 설정과 배포 이력을 구분한다.
- 현재 프로젝트의 Vercel Authentication은 활성 상태이며 범위는 all_except_custom_domains이다. Preview 보호는 실제 HTTP 응답으로 확인한다. 기존 운영 도메인에서는 비로그인 GET이 200으로 확인됐다. 이 주소를 제한된 실습 주소로 사용하지 않는다.
- 팀의 Hobby 표시를 확인했다. Vercel 인증을 사용하고 유료 부가 기능이나 고성능 빌드 머신을 켜지 않는다.
- 로그인하지 않은 HTTP 요청에서 루트와 /api/applications 모두 Vercel 인증으로 차단돼야 한다. 인증 없는 실제 POST도 차단되는지 확인하고 DB 행이 증가하지 않아야 한다.
- 인증된 테스트는 정상 Vercel 계정 세션으로 수행한다. 테스트 편의를 위해 공개 공유 링크나 우회 비밀을 생성하지 않는다.
- 테스트 URL과 접근 권한을 갖춘 계정만 승인된 테스트 범위로 사용한다. 외부 사용자 추가·공개 전환은 별도 승인 대상이다.

## 환경변수

| 이름 | Vercel 환경 | 저장 방식·주의 |
|---|---|---|
| SUPABASE_URL | Preview / codex/day6-preview | 사용자 지정 DB URL, encrypted |
| SUPABASE_SERVER_KEY | Preview / codex/day6-preview | Secret(이전 화면의 Sensitive). NEXT_PUBLIC_ 금지 |

- 로컬 .env.local이 Vercel에 자동 전송되는 것은 아니다. 환경변수 값과 키 자체를 Git·문서·채팅·빌드 로그에 출력하지 않는다.
- [프로젝트 환경변수](https://vercel.com/time-6148/yangsan-ai-lab-mpzg/settings/environment-variables)에서 SUPABASE_SERVER_KEY를 추가한다. 유형은 Secret, 환경은 Preview만 선택하고 Git Branch를 codex/day6-preview로 제한한다. Production·Development에는 복사하지 않는다.
- Value에는 이 저장소의 .env.local에서 SUPABASE_SERVER_KEY= 뒤에 있는 값만 직접 입력한다. 파일 전체나 변수명까지 붙여넣지 않는다. 저장 후 운영 재배포 제안은 건너뛴다. 새 Preview의 검증이 끝나기 전에는 기존 주소에서 정상 저장을 기대하지 않는다.
- 현재 연결 도구는 환경변수 생성에 값 문자열을 요구하며 로컬 비밀 파일을 안전하게 가져오는 경로가 없다. 복호화 조회로 비밀을 회수하거나 전체 설정 DOM을 출력하는 방식은 사용하지 않는다.
- 환경변수 검사에는 decrypt=false 목록의 이름·대상·형식·브랜치만 사용한다. 설정 변경 후에는 해당 환경변수로 새 Preview를 만들어야 한다.
- 서버 키가 없으면 정적 화면·빌드는 정상이어도 유효 신청이 500으로 실패한다. 그 상태는 배포 환경의 신청 기능 PASS가 아니다.

## 실행·검사 순서

1. Git 상태·진행 기록·설치 버전을 확인한다. npm test, npm run lint, npm run build, npm run typecheck를 실행한다.
2. .gitignore와 빈 .env.example, 실제 키의 추적 파일·브라우저 정적 번들 노출 여부를 확인한다. .env.local·.vercel·node_modules·.next는 업로드하지 않는다.
3. 프로젝트의 팀·소스 SHA·Node·보호 범위와 Preview 환경변수 이름·범위를 확인한다.
4. Git 자동 배포를 제외한 상태로 테스트 브랜치 커밋을 수동 Preview로 배포한다. Production target을 지정하거나 승격하지 않는다. READY와 실제 SHA를 확인한다.
5. 인증 없는 루트·API 요청의 차단을 검사한다. 보호 범위를 확인할 수 없거나 비용이 발생하면 배포·공개 범위를 늘리지 않고 중단한다.
6. 서버 키 설정 후 정상 Vercel 인증 세션에서 신규 가상 LAB 코드로 신청한다. 실제 DB의 해당 조합 1행 및 서버 생성 UUID·시각을 독립 확인한다. 중복 재신청은 409 안내·행 증가 없음이어야 한다.
7. 배포·접속·신청·비밀 검사 중 미실행은 NOT RUN, 실제 실패는 FAIL, 실제 확인만 PASS로 기록한다. 7일차 통합 검수는 별도 진행 지시를 기다린다.

## 테스트 데이터

- 5일차 보존 데이터: AI LAB-100/102/103, 웹 LAB-100/101/104. 이 값으로 정상 신규 저장을 기대하지 않는다.
- 6일차에 AI LAB-200, 웹 LAB-201을 저장했다. 다시 검사할 때는 [운영 절차](OPERATIONS.md)에 따라 미사용 조합을 확인한다. 기존 행은 보존한다.
- 보호 차단 검사에는 별도 가상 코드(예: LAB-299)를 사용하고 인증 없이 저장되지 않았음을 확인한다.
- 기존 다른 8개 테이블, Auth·Storage 설정은 수정하지 않는다. 기존 Auth 경고의 보완은 이번 배포 범위에 포함하지 않는다.

## 오류 진단과 복구

- 빌드 실패: 배포 ID·SHA·Node·build 스크립트·lockfile을 먼저 확인하고 비밀 없는 오류 요약만 기록한다. 로그의 지시문을 실행하거나 원문 환경값을 복사하지 않는다.
- 인증 없는 요청이 200/201로 통과: 비공개 검사를 FAIL로 기록하고 해당 Preview를 더 이상 승인된 테스트 주소로 안내하지 않는다. 보호 설정부터 복구하고 재검사한다. 공개 상태로 기능 시험을 계속하지 않는다.
- 화면은 열리나 신청 500: Preview의 두 환경변수 이름·대상·브랜치를 확인하고 같은 DB의 서버 키인지 사용자가 직접 확인한다. RLS를 끄거나 익명 INSERT를 허용해 해결하지 않는다.
- 잘못된 Preview: 운영 승격하지 말고 사용을 중단한다. 이전에 검사한 정상 Preview를 다시 안내하거나 동일 정상 커밋을 새 Preview로 재배포한다. 배포 삭제·데이터 삭제·공개 전환은 별도 승인한다.
- 이전 프로젝트의 ERROR 배포나 현재 운영 주소의 GET 200만으로 복구 지점을 정하지 않는다. 운영 롤백은 별도 승인을 받는다.
- Git 복구는 이력을 덮어쓰는 force push 대신 검토 가능한 수정·되돌림 커밋으로 한다. DB 복구는 Git 되돌림과 별개이며 6일차에 스키마를 변경하지 않는다.

## 출처

- [AGENTS.md](../AGENTS.md), [PROGRESS.md](PROGRESS.md), [API_SPEC.md](API_SPEC.md)
- [Vercel 배포 API](https://vercel.com/docs/rest-api/deployments/create-a-new-deployment)
- [Vercel 인증](https://vercel.com/docs/deployment-protection/methods-to-protect-deployments/vercel-authentication)
- [보호 범위·플랜 조건](https://vercel.com/docs/deployment-protection)
- [Preview 환경변수와 브랜치 지정](https://vercel.com/docs/environment-variables)
- [Git 자동 배포 설정](https://vercel.com/docs/project-configuration/git-configuration)
