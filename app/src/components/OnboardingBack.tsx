"use client";

import { useRouter } from "next/navigation";

// 온보딩 2단계 → 1단계 복귀. 1단계에서 고른 여행자 타입이 이미 저장돼 있어
// 그대로 돌아가면 OnboardingGate가 목적지로 다시 보낸다 — 선택을 지우고 돌아간다.
export function OnboardingBack() {
  const router = useRouter();

  function back() {
    try {
      localStorage.removeItem("jejunow:travelerType");
    } catch {
      // 저장 불가 환경 — 지울 것도 없다
    }
    router.replace("/");
  }

  return (
    <button
      type="button"
      onClick={back}
      aria-label="여행자 타입 다시 고르기"
      className="-ml-2 cursor-pointer rounded-full p-2 text-dim transition-colors hover:text-ink"
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-5 w-5" aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
      </svg>
    </button>
  );
}
