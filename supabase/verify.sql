-- 승인된 빈 실습 applications 테이블의 postgres 관리 연결 전용.
-- 기존 프로젝트에서는 DB_SPEC.md의 명시적 대상 승인 범위 안에서만 실행한다.
-- 모든 가상 행과 임시 권한 변경은 마지막 ROLLBACK으로 취소된다.
-- 오류 시 PASS로 처리하지 말고 ROLLBACK 후 원인을 확인한다.
begin;
set local lock_timeout = '5s';
set local statement_timeout = '15s';
lock table public.applications in share row exclusive mode;

do $verify$
declare
  role_name text;
  privilege_name text;
  statement_text text;
  invalid_code text;
  affected bigint;
begin
  if exists (select 1 from public.applications) then
    raise exception 'Verification requires an empty isolated practice table; do not delete existing data';
  end if;
  if (select count(*) from information_schema.columns
      where table_schema = 'public' and table_name = 'applications') <> 4 then
    raise exception 'Expected exactly four application columns';
  end if;
  if not exists (select 1 from pg_class
      where oid = 'public.applications'::regclass and relrowsecurity) then
    raise exception 'RLS is not enabled';
  end if;
  if exists (select 1 from pg_policies
      where schemaname = 'public' and tablename = 'applications') then
    raise exception 'Unexpected RLS policy; review before testing';
  end if;

  foreach role_name in array array['anon', 'authenticated', 'service_role'] loop
    foreach privilege_name in array array['SELECT', 'INSERT', 'UPDATE', 'DELETE', 'TRUNCATE', 'REFERENCES', 'TRIGGER'] loop
      if has_table_privilege(role_name, 'public.applications', privilege_name)
         <> (role_name = 'service_role' and privilege_name = 'INSERT') then
        raise exception 'Unexpected table privilege: % %', role_name, privilege_name;
      end if;
    end loop;
    foreach privilege_name in array array['SELECT', 'UPDATE'] loop
      if has_any_column_privilege(role_name, 'public.applications', privilege_name) then
        raise exception 'Unexpected column privilege: % %', role_name, privilege_name;
      end if;
    end loop;
    if role_name <> 'service_role'
       and has_any_column_privilege(role_name, 'public.applications', 'INSERT') then
      raise exception 'Unexpected column INSERT privilege: %', role_name;
    end if;
  end loop;

  insert into public.applications (course, lab_code) values
    ('ai-planning', 'LAB-001'), ('web-making', 'LAB-002'),
    ('web-making', 'LAB-001'), ('ai-planning', 'LAB-000'), ('ai-planning', 'LAB-999');
  if exists (select 1 from public.applications where id is null or created_at <> now()) then
    raise exception 'UUID/timestamp server defaults failed';
  end if;

  begin
    insert into public.applications (course, lab_code) values ('ai-planning', 'LAB-001');
    raise exception 'Expected duplicate rejection';
  exception when unique_violation then null;
  end;
  begin
    insert into public.applications (course, lab_code) values ('other', 'LAB-003');
    raise exception 'Expected invalid course rejection';
  exception when check_violation then null;
  end;
  begin
    insert into public.applications (course, lab_code) values (null, 'LAB-003');
    raise exception 'Expected null course rejection';
  exception when not_null_violation then null;
  end;
  begin
    insert into public.applications (course, lab_code) values ('ai-planning', null);
    raise exception 'Expected null code rejection';
  exception when not_null_violation then null;
  end;
  foreach invalid_code in array array['', 'LAB-12', 'LAB-1234', 'LAB-ABC', 'ABC-123', 'lab-001', ' LAB-001', 'LAB-001 ', E'LAB-001\n', E'LAB-001\r\n', 'LAB-１２３', 'LAB-١٢٣'] loop
    begin
      insert into public.applications (course, lab_code) values ('ai-planning', invalid_code);
      raise exception 'Expected malformed code rejection';
    exception when check_violation then null;
    end;
  end loop;

  -- Test actual statements, not only ACL metadata. Any unexpected success aborts.
  foreach role_name in array array['anon', 'authenticated'] loop
    foreach statement_text in array array[
      'select count(*) from public.applications',
      'insert into public.applications (course, lab_code) values (''ai-planning'', ''LAB-003'')',
      'update public.applications set course = ''web-making'' where false',
      'delete from public.applications where false'
    ] loop
      execute format('set local role %I', role_name);
      begin
        execute statement_text;
        raise exception 'Expected direct-access denial: %', role_name;
      exception when insufficient_privilege then null;
      end;
      execute 'reset role';
    end loop;
  end loop;

  execute 'set local role service_role';
  insert into public.applications (course, lab_code) values ('ai-planning', 'LAB-003');
  foreach statement_text in array array[
    'select count(*) from public.applications',
    'update public.applications set course = ''web-making'' where false',
    'delete from public.applications where false'
  ] loop
    begin
      execute statement_text;
      raise exception 'Expected service_role non-INSERT denial';
    exception when insufficient_privilege then null;
    end;
  end loop;
  execute 'reset role';
  if (select count(*) from public.applications) <> 6 then
    raise exception 'Unexpected test row count';
  end if;

  -- Isolate RLS from ACLs with transaction-only grants. ROLLBACK restores the ACLs.
  grant select, insert, update, delete on table public.applications to anon, authenticated;
  foreach role_name in array array['anon', 'authenticated'] loop
    execute format('set local role %I', role_name);
    select count(*) into affected from public.applications;
    if affected <> 0 then raise exception 'RLS leaked rows'; end if;
    begin
      insert into public.applications (course, lab_code) values ('web-making', 'LAB-003');
      raise exception 'Expected RLS insert denial';
    exception when insufficient_privilege then null;
    end;
    update public.applications set lab_code = 'LAB-004';
    get diagnostics affected = row_count;
    if affected <> 0 then raise exception 'RLS allowed update'; end if;
    delete from public.applications;
    get diagnostics affected = row_count;
    if affected <> 0 then raise exception 'RLS allowed delete'; end if;
    execute 'reset role';
  end loop;
end;
$verify$;

-- A result row is produced only if every assertion completed successfully.
select 'PASS' as result, 'constraints_acl_rls_service_insert' as test_group;
rollback;

-- Confirm rollback: zero rows and no direct ACLs. These booleans must all be true.
select
  (select count(*) = 0 from public.applications) as no_test_rows,
  not has_any_column_privilege('anon', 'public.applications', 'SELECT,INSERT,UPDATE') as anon_columns_blocked,
  not has_any_column_privilege('authenticated', 'public.applications', 'SELECT,INSERT,UPDATE') as authenticated_columns_blocked,
  not has_table_privilege('anon', 'public.applications', 'DELETE') as anon_delete_blocked,
  not has_table_privilege('authenticated', 'public.applications', 'DELETE') as authenticated_delete_blocked;
