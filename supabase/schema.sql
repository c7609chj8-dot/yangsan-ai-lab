-- 기본은 신규 격리 실습 DB 전용. DB_SPEC.md 검토 및 대상/변경 승인 후 실행.
-- 기존 프로젝트에는 명시적으로 승인한 경우에만 새 applications 테이블을 추가한다.
-- 기존 테이블이 있으면 중단한다. 재실행을 위한 삭제/덮어쓰기는 하지 않는다.
begin;
set local lock_timeout = '5s';
set local statement_timeout = '15s';

do $preflight$
begin
  if to_regclass('public.applications') is not null then
    raise exception 'applications already exists; inspect the target before proceeding';
  end if;
  if not exists (select 1 from pg_roles where rolname = 'anon')
     or not exists (select 1 from pg_roles where rolname = 'authenticated')
     or not exists (select 1 from pg_roles where rolname = 'service_role' and rolbypassrls) then
    raise exception 'Expected Supabase roles and service_role BYPASSRLS are required';
  end if;
  if not has_schema_privilege('service_role', 'public', 'USAGE') then
    raise exception 'service_role needs public schema USAGE; review the target settings';
  end if;
end;
$preflight$;

create table public.applications (
  id uuid primary key default gen_random_uuid(),
  course text not null,
  lab_code text not null,
  created_at timestamptz not null default now(),
  constraint applications_course_check
    check (course in ('ai-planning', 'web-making')),
  constraint applications_lab_code_check
    check (char_length(lab_code) = 7 and lab_code ~ '^LAB-[0-9]{3}$'),
  constraint applications_course_lab_code_key unique (course, lab_code)
);

alter table public.applications enable row level security;
-- No permissive policies: anon/authenticated have no row access even if granted later.
-- Explicitly remove grants inherited from Supabase's default table ACLs.
revoke all privileges on table public.applications
  from public, anon, authenticated, service_role;
grant insert on table public.applications to service_role;

commit;
