"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  HORIZON_END,
  HORIZON_START,
  formatKstDate,
  kstTodayStr,
  todayInHorizon,
} from "@/lib/constants";
import { notifySuccess } from "@/lib/haptics";
import { loadScheduleStore, makePlan, saveScheduleStore } from "@/lib/scheduleStore";

// 계획 여행자 2단계 — 여행 날짜를 먼저 받아 일정 화면에 채워 넘긴다.

/** 빠른 선택 칩: 오늘·내일·이번 주말(돌아오는 토요일, 오늘이 토·일이면 다음 주 토요일) */
function quickDates(): { label: string; date: string }[] {
  const [y, m, d] = kstTodayStr().split("-").map(Number);
  const at = (offset: number) => new Date(Date.UTC(y, m - 1, d + offset)).toISOString().slice(0, 10);
  const dow = new Date(Date.UTC(y, m - 1, d)).getUTCDay();
  const toSat = dow === 6 || dow === 0 ? (6 - dow + 7) % 7 || 7 : 6 - dow;
  return [
    { label: "오늘", date: at(0) },
    { label: "내일", date: at(1) },
    { label: "이번 주말", date: at(toSat) },
  ];
}

export function OnboardingPlanner() {
  const router = useRouter();
  const [date, setDate] = useState(todayInHorizon());

  function go(withDate: boolean) {
    if (withDate) {
      notifySuccess();
      const store = loadScheduleStore();
      // 이 날짜의 시안이 이미 있으면 현재로 전환, 없으면 새로 만든다
      const existing = store.plans.find((p) => p.date === date);
      if (existing) {
        saveScheduleStore({ ...store, currentId: existing.id });
      } else {
        const plan = makePlan(`${formatKstDate(date)} 코스`, date);
        saveScheduleStore({ plans: [...store.plans, plan], currentId: plan.id });
      }
    }
    router.replace("/schedule");
  }

  const quick = quickDates().filter((q) => q.date >= HORIZON_START && q.date <= HORIZON_END);

  return (
    <div className="space-y-3">
      <div className="flex gap-2" role="group" aria-label="빠른 날짜 선택">
        {quick.map((q) => (
          <button
            key={q.label}
            type="button"
            onClick={() => setDate(q.date)}
            aria-pressed={date === q.date}
            className={`cursor-pointer rounded-lg border px-3.5 py-2 text-sm font-semibold transition-colors ${
              date === q.date
                ? "border-primary bg-primary/10 text-primary"
                : "border-line bg-card text-dim hover:text-ink"
            }`}
          >
            {q.label}
          </button>
        ))}
      </div>
      <label className="block">
        <span className="sr-only">여행 날짜</span>
        <input
          type="date"
          value={date}
          min={HORIZON_START}
          max={HORIZON_END}
          onChange={(e) => setDate(e.target.value)}
          className="w-full rounded-lg border border-line bg-card px-4 py-3 text-base text-ink shadow-card"
        />
      </label>

      <button
        type="button"
        onClick={() => go(true)}
        className="w-full cursor-pointer rounded-card bg-cta px-5 py-4 text-base font-bold text-on-cta transition-transform active:scale-[0.99]"
      >
        이 날짜로 일정 짜기
      </button>
      <button
        type="button"
        onClick={() => go(false)}
        className="w-full cursor-pointer rounded-card px-5 py-3 text-sm font-medium text-dim hover:text-ink"
      >
        나중에 정할게요
      </button>
    </div>
  );
}
