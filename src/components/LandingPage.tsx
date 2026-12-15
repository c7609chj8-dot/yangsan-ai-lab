"use client";

import { useEffect, useRef, useState, type FormEvent, type MouseEvent } from "react";
import { courses, isCourse, isLabCode, type Course } from "@/lib/validation";
import { applicationMessages } from "@/lib/application-messages";

function moveTo(id: string) {
  const target = document.getElementById(id);
  target?.focus({ preventScroll: true });
  target?.scrollIntoView({ block: "start" });
}

function SectionLink({ children, target, secondary = false }: {
  children: React.ReactNode; target: string; secondary?: boolean;
}) {
  function navigate(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault(); moveTo(target);
  }
  return <a className={`button${secondary ? " button-secondary" : ""}`} href={`#${target}`} onClick={navigate}>{children}</a>;
}

export default function LandingPage() {
  const [course, setCourse] = useState<Course | "">("");
  const [labCode, setLabCode] = useState("");
  const [errors, setErrors] = useState({ course: false, code: false });
  const [status, setStatus] = useState<"idle" | "pending" | "error" | "success">("idle");
  const [errorMessage, setErrorMessage] = useState<string>(applicationMessages[500]);
  const busy = useRef(false);
  const request = useRef<AbortController | null>(null);
  const mounted = useRef(true);
  const firstCourse = useRef<HTMLInputElement>(null);
  const codeInput = useRef<HTMLInputElement>(null);
  const result = useRef<HTMLDivElement>(null);
  useEffect(() => {
    mounted.current = true;
    return () => { mounted.current = false; request.current?.abort(); };
  }, []);
  useEffect(() => {
    if (status === "success" || (status === "error" && !errors.course && !errors.code)) {
      result.current?.focus({ preventScroll: true });
      result.current?.scrollIntoView({ block: "center" });
    }
  }, [status, errors.course, errors.code]);

  function selectCourse(value: Course, navigate = false) {
    if (busy.current) return;
    setCourse(value); setErrors((previous) => ({ ...previous, course: false })); setStatus("idle");
    if (navigate) moveTo("application");
  }
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy.current) return;
    const nextErrors = { course: !isCourse(course), code: !isLabCode(labCode) };
    setErrors(nextErrors);
    if (nextErrors.course || nextErrors.code) {
      setErrorMessage(applicationMessages[400]);
      setStatus("error");
      (nextErrors.course ? firstCourse.current : codeInput.current)?.focus(); return;
    }
    busy.current = true; setStatus("pending");
    const controller = new AbortController();
    request.current = controller;
    const timeout = setTimeout(() => controller.abort(), 12000);
    try {
      const response = await fetch("/api/applications", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ course, lab_code: labCode }), signal: controller.signal,
      });
      const result = await response.json();
      if (!mounted.current) return;
      if (response.status === 201 && result?.message === applicationMessages[201]) {
        setStatus("success");
      } else {
        setErrorMessage(response.status === 201 ? applicationMessages[500]
          : applicationMessages[response.status as keyof typeof applicationMessages] ?? applicationMessages[500]);
        setStatus("error");
      }
    } catch {
      if (mounted.current) { setErrorMessage(applicationMessages[500]); setStatus("error"); }
    } finally {
      clearTimeout(timeout); busy.current = false; request.current = null;
    }
  }
  function reset() {
    setCourse(""); setLabCode(""); setErrors({ course: false, code: false }); setStatus("idle"); moveTo("top");
  }

  return <>
    <a className="skip-link" href="#main">본문으로 바로가기</a>
    <header className="site-header"><div className="container header-inner">
      <a className="brand" href="#top" onClick={(event) => { event.preventDefault(); moveTo("top"); }}><span className="brand-mark" aria-hidden="true">AI</span><span>양산 AI 실전연구소<span className="brand-caption">처음 배우는 오늘, 직접 만드는 내일</span></span></a>
      <nav aria-label="주요 메뉴"><SectionLink target="application">가상 신청하기</SectionLink></nav>
    </div></header>
    <main id="main" tabIndex={-1}>
      <section className="hero" aria-labelledby="top"><div className="container hero-grid">
        <div><p className="eyebrow">양산에서 시작하는 AI 첫걸음</p><h1 id="top" tabIndex={-1}>AI 처음이라도 괜찮습니다.<br /><span>양산에서 함께 시작하세요!</span></h1><p className="hero-description">어려운 용어보다 작은 실습부터.<br />내 생각을 정리하고, 나만의 화면을 만드는 첫 경험을 함께합니다.</p><SectionLink target="courses">AI 첫걸음 시작하기 <span aria-hidden="true">→</span></SectionLink><p className="hero-note">AI 완전 초보 성인을 위한 교육용 실습 페이지</p></div>
        <div className="hero-board" aria-label="학습 흐름: 질문에서 기획으로, 기획에서 화면으로"><div className="board-heading"><span className="board-dot" />MY FIRST AI PROJECT<span>01 — 03</span></div>
          <div className="board-step"><span>01</span><div><strong>물어보고</strong><p>내 질문으로 시작하기</p></div></div><div className="board-step"><span>02</span><div><strong>생각을 정리하고</strong><p>아이디어를 기획으로 바꾸기</p></div></div><div className="board-step active"><span>03</span><div><strong>직접 만들어 봅니다</strong><p>내 첫 번째 화면 완성하기</p></div></div><p className="board-footer">작은 시작이, 다음 가능성이 됩니다.</p>
        </div>
      </div></section>
      <section className="section" aria-labelledby="audience-title"><div className="container audience-grid">
        <div><p className="eyebrow">이런 분과 함께합니다</p><h2 id="audience-title">잘 몰라도,<br />시작할 수 있도록.</h2></div>
        <div><p className="section-intro">양산 지역에서 AI를 처음 접하는 성인을 위한 배움입니다. 익숙하지 않아도 한 단계씩 따라갈 수 있는 실습을 지향합니다.</p><ul className="audience-list"><li>AI가 궁금하지만 어디서 시작할지 막막한 분</li><li>내 아이디어를 글과 기획서로 정리하고 싶은 분</li><li>나만의 홈페이지를 직접 만들어 보고 싶은 분</li></ul><SectionLink target="courses" secondary>교육과정 살펴보기 <span aria-hidden="true">→</span></SectionLink></div>
      </div></section>
      <section className="section section-tint" aria-labelledby="courses"><div className="container">
        <p className="eyebrow">두 가지 시작, 나에게 맞는 과정</p><h2 id="courses" tabIndex={-1}>무엇부터 해보고 싶으세요?</h2><p className="section-intro">생각을 구체화하는 연습부터, 화면을 만드는 경험까지.</p>
        <div className="course-grid">
          <article className={`course-card${course === "ai-planning" ? " selected" : ""}`}><div className="card-top"><span className="course-number">COURSE 01</span><span className="tag">생각을 기획으로</span></div><h3>AI 기획반</h3><p>막연한 아이디어를<br />한 장의 기획으로 정리해 봅니다.</p><ul><li>ChatGPT 기초 익히기</li><li>질문하는 방법과 프롬프트</li><li>내 아이디어 구체화하기</li><li>기획서 작성 연습</li></ul><button className="button button-secondary" type="button" disabled={status === "pending"} aria-pressed={course === "ai-planning"} onClick={() => selectCourse("ai-planning", true)}>AI 기획반 선택 <span aria-hidden="true">→</span></button></article>
          <article className={`course-card${course === "web-making" ? " selected" : ""}`}><div className="card-top"><span className="course-number">COURSE 02</span><span className="tag">기획을 화면으로</span></div><h3>웹 제작반</h3><p>내가 그린 구상을<br />직접 움직이는 화면으로 만들어 봅니다.</p><ul><li>Codex와 함께 화면 만들기</li><li>GitHub로 작업 기록하기</li><li>Supabase 데이터 연결 이해하기</li><li>Vercel 테스트 배포 알아보기</li></ul><button className="button button-secondary" type="button" disabled={status === "pending"} aria-pressed={course === "web-making"} onClick={() => selectCourse("web-making", true)}>웹 제작반 선택 <span aria-hidden="true">→</span></button></article>
        </div>
      </div></section>
      <section className="section" aria-labelledby="outcomes-title"><div className="container"><p className="eyebrow">배운 것을 내 것으로</p><h2 id="outcomes-title">듣는 데서 끝나지 않는 배움.</h2><div className="outcome-grid"><div><span className="text-number">01 /</span><h3>내 질문 만들기</h3><p>필요한 답을 얻기 위한 질문과 프롬프트를 연습합니다.</p></div><div><span className="text-number">02 /</span><h3>내 기획 정리하기</h3><p>아이디어를 구체화하고 기획서로 표현하는 것을 목표로 합니다.</p></div><div><span className="text-number">03 /</span><h3>내 화면 만들기</h3><p>화면 제작과 가상 신청 흐름을 직접 실습해 봅니다.</p></div></div><SectionLink target="application">가상 신청하기 <span aria-hidden="true">→</span></SectionLink></div></section>
      <section className="section steps-section" aria-labelledby="steps-title"><div className="container"><p className="eyebrow">시작은 간단하게</p><h2 id="steps-title">한 단계씩, 직접 해보세요.</h2><ol className="steps"><li><span>01</span><strong>과정 살펴보기</strong><p>두 과정의 내용을 비교해요.</p></li><li><span>02</span><strong>과정 선택</strong><p>관심 있는 과정을 골라요.</p></li><li><span>03</span><strong>LAB 코드 입력</strong><p>실습 코드만 입력해요.</p></li><li><span>04</span><strong>가상 신청 확인</strong><p>신청 결과를 확인해요.</p></li></ol><SectionLink target="application" secondary>실습 시작하기 <span aria-hidden="true">→</span></SectionLink></div></section>
      <section className="section application-section" aria-labelledby="application"><div className="container application-grid">
        <div><p className="eyebrow">지금, 첫걸음 연습하기</p><h2 id="application" tabIndex={-1}>교육용<br />가상 신청</h2><p className="section-intro">배워보고 싶은 과정을 선택하고<br />실습 코드로 신청 흐름을 경험하세요.</p><p className="privacy-note">실제 개인정보를 입력하지 마세요.<br />교육용 가상 신청입니다.</p></div>
        <div className="form-card"><p className="application-notice"><strong>교육용 가상 신청입니다.</strong><br />저장이 확인된 뒤 신청 완료를 안내합니다.</p>
          <form id="application-form" noValidate onSubmit={submit} aria-busy={status === "pending"}><fieldset disabled={status === "pending"}>
            <legend>신청 정보 <span className="required-note">모든 항목 필수</span></legend>
            <fieldset className="course-options" aria-describedby={errors.course ? "course-error" : undefined}><legend>과정 선택</legend>{courses.map((item, index) => <label className={`radio-option${course === item.value ? " checked" : ""}`} key={item.value}><input ref={index === 0 ? firstCourse : undefined} type="radio" name="course" value={item.value} checked={course === item.value} onChange={() => selectCourse(item.value)} required /><span>{item.name}</span></label>)}</fieldset>
            {errors.course && <p className="field-error" id="course-error">과정을 선택해 주세요.</p>}
            <label className="code-label" htmlFor="lab-code">실습 코드</label><p className="field-hint" id="code-hint">LAB- 뒤에 숫자 3자리를 입력해 주세요. 예: LAB-001</p>
            <input ref={codeInput} className="code-input" id="lab-code" name="lab_code" type="text" value={labCode} placeholder="LAB-001" autoComplete="off" autoCapitalize="none" spellCheck={false} required aria-invalid={errors.code} aria-describedby={`code-hint${errors.code ? " code-error" : ""}`} onChange={(event) => { setLabCode(event.target.value); setErrors((previous) => ({ ...previous, code: false })); setStatus("idle"); }} />
            {errors.code && <p className="field-error" id="code-error">LAB- 뒤에 숫자 3자리를 입력해 주세요. 예: LAB-001</p>}
            <button className="button submit-button" type="submit">{status === "pending" ? "처리 중…" : "가상 신청 완료하기"}</button>
          </fieldset></form>
          <div id="result" ref={result} className={`result${status === "success" ? " result-success" : ""}`} tabIndex={-1} aria-label="가상 신청 결과"><div role="status" aria-live="polite" aria-atomic="true">
            {status === "idle" && <p>실습 코드만 사용합니다. 실제 모집 신청이 아닙니다.</p>}
            {status === "pending" && <p>처리 중입니다. 신청 결과를 확인하고 있습니다.</p>}
            {status === "success" && <><h3>가상 신청이 완료되었습니다.</h3><p>교육용 가상 신청이 저장되었습니다.</p><p>{courses.find((item) => item.value === course)?.name} · {labCode}</p></>}
          </div>{status === "error" && <p role="alert">{errorMessage}</p>}{status === "error" && <button className="text-button" type="submit" form="application-form">재시도</button>}{status === "success" && <button className="button button-secondary" type="button" onClick={reset}>처음으로 돌아가기</button>}</div>
          <noscript><p className="field-error">가상 신청에는 JavaScript가 필요합니다. 브라우저에서 JavaScript를 활성화해 주세요.</p></noscript>
        </div>
      </div></section>
    </main>
    <footer className="site-footer"><div className="container footer-inner"><strong>양산 AI 실전연구소</strong><p>교육용 가상 신청 페이지입니다.<br />실제 개인정보를 입력하지 마세요. 실제 모집·수강 확정과 무관합니다.</p><span>배우는 AI에서 만드는 AI로.</span></div></footer>
  </>;
}
