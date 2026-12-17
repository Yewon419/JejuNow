"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { tapMedium } from "@/lib/haptics";

// 화면 폭을 꽉 채우는 마스코트 일러스트 패널 2장. 다음 온보딩 화면과 같은 그림을 써서 이어지게 한다.
// 첫 화면이라 외부 서버 의존 없이 public/ 번들로 서빙.
const TYPES = [
  {
    id: "spontaneous",
    eyebrow: "지금 떠나 볼까요?",
    title: "즉흥 여행자",
    desc: "지금 가까운 한적한 곳부터",
    href: "/onboarding/spontaneous",
    image: "/mascot/onboarding-spontaneous.webp",
    position: "object-[50%_85%] [@media(max-height:700px)]:object-[50%_65%]",
    mirrored: false,
  },
  {
    id: "planner",
    eyebrow: "여행을 계획 중이라면",
    title: "계획 여행자",
    desc: "날짜별 일정 혼잡도를 미리",
    href: "/onboarding/planner",
    image: "/mascot/onboarding-planner.webp",
    position: "object-[42%_80%] -scale-x-100",
    mirrored: true,
  },
] as const;

export function TravelerTypeSelect() {
  const router = useRouter();
  const [pending, setPending] = useState<string | null>(null);

  function choose(id: string, href: string) {
    tapMedium();
    setPending(id);
    try {
      localStorage.setItem("jejunow:travelerType", id);
    } catch {
      // 프라이빗 모드 등 저장 불가 시에도 진행
    }
    router.push(href);
  }

  return (
    <section className="mt-6 flex flex-1 flex-col" aria-label="여행자 타입 선택">
      {TYPES.map((t) => (
        <button
          key={t.id}
          type="button"
          onClick={() => choose(t.id, t.href)}
          aria-busy={pending === t.id}
          className="relative block min-h-40 w-full flex-1 cursor-pointer overflow-hidden text-left transition-opacity active:opacity-90"
        >
          <Image
            src={t.image}
            alt=""
            fill
            sizes="(max-width: 640px) 100vw, 576px"
            className={`object-cover ${t.position}`}
            priority
            unoptimized
          />
          <span className="absolute inset-x-0 top-0 h-3/5 bg-gradient-to-b from-black/50 to-transparent" aria-hidden />
          <span className={`absolute inset-x-0 top-0 px-6 pt-5 ${t.mirrored ? "text-right" : ""}`}>
            <span className="block text-xs font-medium text-white/85">{t.eyebrow}</span>
            <span
              className={`mt-1 flex items-center gap-2 text-2xl font-bold text-white ${t.mirrored ? "flex-row-reverse" : ""}`}
            >
              {t.title}
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2.2}
                className={`h-5 w-5 ${t.mirrored ? "-scale-x-100" : ""}`}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
              </svg>
            </span>
            <span className="mt-1 block text-sm text-white/90 [@media(max-height:700px)]:hidden">{t.desc}</span>
          </span>
        </button>
      ))}
    </section>
  );
}
