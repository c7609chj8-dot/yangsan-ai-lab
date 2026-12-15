# DB 설계 및 적용·검사 절차

- 작성일: 2026-12-15, 4일차.
- 현재 상태: 사용자의 “적용해” 승인 후 신규 실습 프로젝트 yangsan-ai-lab-practice(busrowutzgpstjklhnhk)에 적용·실제 검사 완료. 제약·ACL·RLS·서버 INSERT 검사 PASS, 롤백 후 0행 확인. 앱 API를 통한 실제 저장 검사는 별도 5일차 결과를 따른다.
- 최신 연결 대상: 사용자 지정 ai-education-hub-dev(uenvjqgylrevujdjpfed). 기존 8개 테이블 유지 및 applications·해당 권한만 신규 생성하는 예외를 사용자에게 구체적으로 제시하고 명시적 승인을 받은 뒤 적용했다. 이 대상에서도 verify.sql 전체 검사 PASS, 롤백 후 0행·접근 차단 유지 확인. 새 실습 DB의 결과를 대신 사용하지 않았다.
- 기준: [AGENTS.md](../AGENTS.md), [PLAN.md](PLAN.md).
- 검토 파일: [schema.sql](../supabase/schema.sql), [verify.sql](../supabase/verify.sql).

## 1. 적용 전에 확인할 변경 범위

- 기본은 승인된 **신규 격리 실습 Supabase 프로젝트 한 곳**에만 적용한다. 이번에는 사용자가 기존 ai-education-hub-dev를 지정하고 applications 신규 생성만 명시적으로 승인해 그 범위에 한정해 적용했다. 기존 운영 테이블·다른 프로젝트를 수정할 일반 승인은 아니다.
- 생성: public.applications 테이블 1개, 기본키와 고유 제약의 인덱스, CHECK 2개, NOT NULL, UUID·시각 기본값.
- 설정: 해당 테이블 RLS 활성화. PUBLIC·anon·authenticated·service_role의 해당 테이블 권한을 회수한 뒤 service_role에 INSERT만 부여한다.
- 다른 테이블·스키마·기본 권한·Auth·Storage·공개 범위는 변경하지 않는다. 서비스 키 조회·출력과 앱 연결은 이번 단계에서 하지 않는다.
- 기존 applications가 있으면 중단한다. IF NOT EXISTS로 스키마 불일치를 숨기거나 DROP/초기화로 덮어쓰지 않는다. 전체 schema.sql을 한 트랜잭션으로 실행한다.
- 실습 프로젝트 생성은 조직 지정과 비용 확인이 필요하다. 추가 비용 0원 목표를 검증하기 전 유료 자원을 생성하지 않는다.

## 2. 테이블 계약

| 필드 | PostgreSQL 형식 | 조건 |
|---|---|---|
| id | uuid | 기본키, gen_random_uuid() 자동 생성 |
| course | text | NOT NULL, ai-planning 또는 web-making |
| lab_code | text | NOT NULL, char_length=7 및 정확히 ^LAB-[0-9]{3}$ |
| created_at | timestamptz | NOT NULL, now() 서버 기본값 |

- UNIQUE(course, lab_code): 같은 과정·같은 코드는 거부하며 다른 과정·같은 코드는 허용한다. 별도 중복 인덱스는 추가하지 않는다.
- LAB-000~LAB-999 모두 허용한다. 공백·소문자·개행·전각 숫자는 자동 변환하지 않는다. 길이 검사와 ASCII 숫자 정규식을 함께 사용한다.
- 데이터는 과정·실습 코드뿐이다. LAB 코드는 식별용 가상 입력이며 인증 수단이 아니다.
- UUID와 시각은 서버 기본값으로 생성한다. 후속 API는 course·lab_code만 받고 나머지 필드를 클라이언트가 지정하지 못하게 한다.

## 3. 접근 권한과 RLS

| 역할 | SELECT | INSERT | UPDATE | DELETE |
|---|---|---|---|---|
| PUBLIC·anon·authenticated | 차단 | 차단 | 차단 | 차단 |
| service_role | 차단 | 허용 | 차단 | 차단 |
| DB 소유자·관리 역할 | 검토·검사용 관리 권한 | 관리 권한 | 관리 권한 | 관리 권한 |

- 테이블 권한 회수와 RLS를 함께 적용한다. 허용 정책은 만들지 않으며 익명·일반 인증 역할에 데이터 접근 경로를 열지 않는다.
- service_role은 BYPASSRLS가 있는지 선행 검사한다. RLS 우회가 있어도 테이블 SELECT·UPDATE·DELETE 권한을 주는 것은 아니며 INSERT만 허용한다.
- service_role 자격은 이 테이블 밖에서 더 큰 권한을 가질 수 있다. 키를 브라우저에 노출하지 않고 후속 서버 전용 모듈에 격리한다.
- 5일차 서버 삽입은 반환 최소화(return=minimal) 방식으로 진행한다. .select()·RETURNING·조회 API·upsert를 추가하지 않는다. DB 성공 응답 후에만 실제 완료를 표시한다.
- 다른 경로의 상속·열 단위 권한이 있다면 검사에서 실패해야 한다. 테스트를 통과시키려고 광범위 GRANT를 영구 적용하지 않는다.

## 4. 적용 절차

1. 사용자가 Supabase 조직과 신규 실습 프로젝트를 지정한다. 현재 연결된 조직은 time이며 기존 프로젝트 2개를 이번 실습용으로 재사용하지 않는다.
2. 신규 생성 비용·계정 잔여 한도를 확인한다. 0원이 아니면 중단하고 유료 사용 승인을 별도로 받는다. 다른 기존 프로젝트를 삭제하거나 일시중지하지 않는다.
3. 프로젝트가 ACTIVE_HEALTHY인지 확인하고 public 테이블 목록·기존 applications 유무를 읽기 전용으로 확인한다. 신규 프로젝트임과 대상 프로젝트 ID를 기록한다.
4. 이 문서의 변경 범위와 schema.sql을 제시하고 해당 신규 DB 적용에 대한 명시적 승인을 확보한다. “GitHub 업로드 승인”을 SQL 실행 승인으로 확대하지 않는다.
5. 관리 연결에서 schema.sql을 전체 실행한다. 테이블·권한 변경만 수행하고 앱의 모의 신청은 유지한다.
6. verify.sql을 전체 실행하고 결과 표를 확인한다. 예기치 않은 오류는 FAIL, 실행하지 못하면 NOT RUN이다. 마지막의 ROLLBACK 후 검증 boolean도 모두 true여야 한다.
7. 읽기 전용 재조회로 RLS·제약·권한과 테스트 행 0개를 확인하고 Supabase 보안 advisor를 검사한다. 결과·명령·대상을 PROGRESS.md에 기록한다.

접근할 수 없는 경우 사용자는 승인된 신규 프로젝트 Dashboard → SQL Editor에서 위 순서로 실행한다. 비밀값을 복사하지 않고 PASS 결과·오류 코드·권한 검사 boolean만 공유한다.

## 5. 검사 SQL의 범위

verify.sql은 **빈 신규 실습 테이블 전용**이다. 기존 행이 있으면 삭제하지 않고 중단한다. postgres 등 역할 전환이 가능한 관리 연결이 필요하다.

| 검사 | 기대 결과 |
|---|---|
| 구조·RLS·정책·권한 | 4열, RLS 활성, 허용 정책 없음, 익명/일반 인증 열·테이블 권한 없음 |
| 정상·경계 코드 | 두 과정·같은 코드의 다른 과정 및 LAB-000/999 삽입 허용 |
| 기본값 | UUID·서버 시각 자동 생성 |
| 중복 | UNIQUE 위반 23505 |
| 잘못된 과정·코드 | CHECK 위반 23514 |
| null | NOT NULL 위반 23502 |
| 익명·일반 인증 직접 SELECT/INSERT/UPDATE/DELETE | 권한 오류 42501 |
| service_role | INSERT 성공, SELECT/UPDATE/DELETE 거부 |
| 독립적인 RLS 방어 | 트랜잭션 내 임시 권한 부여 후에도 조회 0행·삽입 거부·수정/삭제 0행 |
| 검사 종료 | ROLLBACK으로 가상 행·임시 GRANT 취소, 테스트 행 0개·접근 차단 유지 |

- 실제 서비스 행을 삭제하는 스크립트가 아니다. RLS 방어 검사의 DELETE는 트랜잭션 내 가상 행에 대해 RLS가 0행을 허용하는지 검사하며 전부 ROLLBACK한다. 기존 데이터가 있으면 시작 단계에서 중단한다.
- 모든 assertion 완료 후에만 PASS 행을 출력한다. 일부 문장만 실행하거나 오류를 무시한 채 뒤의 SELECT만 실행해서 통과 처리하지 않는다.
- 동시 요청의 실제 경합, HTTP 201/409, REST 인증별 직접 접근 검사는 5·7일차 범위다. SQL 검사만으로 해당 API 검사를 PASS로 처리하지 않는다.
- 검증 도중 오류가 나면 연결에서 ROLLBACK 후 원인을 조사한다. 테스트 데이터를 지우거나 테이블을 삭제해 해결하지 않는다.

## 6. 복구와 다음 단계

- schema.sql이 커밋되기 전 오류가 발생하면 트랜잭션을 롤백한다. 성공 후에는 임의 DROP하지 않고 원인·영향·별도 복구 승인부터 확보한다.
- GitHub에 SQL 파일을 올리는 것은 DB 적용이 아니다. 파일 업로드만으로 스키마·권한 실제 검사 완료를 주장하지 않는다.
- 4일차 완료 기준은 실제 스키마·제약·권한 검사 통과다. 프로젝트·승인·연결이 미확보이면 5일차 진입을 보류한다.

## 7. 실제 적용 증거

- 승인: “5일차진행” 요청 후 “적용해” 응답으로 앞서 제시한 time 조직 신규 실습 DB·SQL 적용 승인 확보.
- 생성 견적: get_cost(type=project) 월 0달러. 신규 프로젝트는 서울(ap-northeast-2), 생성 후 ACTIVE_HEALTHY 확인. 기존 프로젝트 두 곳은 변경하지 않았다.
- 적용 전 list_tables(public) 결과 0개. apply_migration(create_applications)에 검토한 schema.sql 적용 성공.
- verify.sql 전체 실행 성공. 마지막 결과 no_test_rows·anon_columns_blocked·authenticated_columns_blocked·anon_delete_blocked·authenticated_delete_blocked 모두 true.
- 독립 재조회: RLS=true, 행=0, CHECK=2, UNIQUE=1, service_role INSERT=true, 그 밖 SELECT/UPDATE/DELETE 차단=true, 익명·일반 인증 열 권한 차단=true.
- 보안 advisor: ERROR/WARN 없음. INFO rls_enabled_no_policy 1건은 의도한 서버 전용 INSERT 설계와 일치한다. 이를 없애려고 공개 허용 정책을 만들지 않는다. [공식 안내](https://supabase.com/docs/guides/database/database-linter?lint=0008_rls_enabled_no_policy).
- 가상 검증 행·임시 권한은 ROLLBACK됐고 실제 데이터 삭제는 수행하지 않았다. 이후 5일차 API 검사에서 저장하는 가상 행은 별도 기록하며 승인 없이 삭제하지 않는다.
- 사용자 지정 대상 추가 적용: ai-education-hub-dev는 기존 8개 테이블의 열·기본값·제약·테이블 ACL·RLS 메타데이터 지문을 적용 전후 비교했고 441d1aea0e37a46ff5ea0a11ee6e8821로 동일했다. 사용자 데이터 내용은 조회하지 않았다.
- create_yangsan_applications 적용 후 CHECK 2개·UNIQUE 1개·RLS 및 역할 권한 재조회 통과. verify.sql의 첫 요청은 도구 확인 만료로 미실행됐고 새 확인 요청으로 재실행해 성공했다. 마지막 no_test_rows·익명/인증 열·삭제 차단 boolean 모두 true.
- 후속 5일차 실제 API·브라우저 저장 검사 완료 후 applications에 가상 행 6개를 보존했다. ai-planning/LAB-100·102·103 및 web-making/LAB-100·101·104가 각각 1행이며 UUID·서버 시각 자동 생성 확인. 빈 테이블 전용 verify.sql은 이 상태에서 재실행하지 않는다. 기존 행 삭제 승인은 없다.

## 출처

- [프로젝트 지침](../AGENTS.md)
- [Supabase API 접근 권한](https://supabase.com/docs/guides/api/securing-your-api)
- [Supabase RLS](https://supabase.com/docs/guides/database/postgres/row-level-security)
- [Supabase 변경 이력](https://supabase.com/changelog)
