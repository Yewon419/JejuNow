import Image from "next/image";
import { OnboardingBack } from "@/components/OnboardingBack";
import { OnboardingPlanner } from "@/components/OnboardingPlanner";

export default function PlannerOnboardingPage() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-xl flex-col px-6 pb-[calc(2rem+env(safe-area-inset-bottom,0px))] pt-[calc(1rem+env(safe-area-inset-top,0px))]">
      <OnboardingBack />
      <header className="mt-3">
        <p className="text-sm font-bold tracking-widest text-primary">계획 여행자</p>
        <h1 className="mt-3 text-3xl font-bold leading-snug text-ink">
          언제
          <br />
          떠나세요?
        </h1>
        <p className="mt-3 text-base leading-relaxed text-dim">
          날짜를 고르면 그날 시간대별로 어디가 한적할지 맞춰서 보여드려요.
        </p>
      </header>

      {/* 빈 중간 영역을 채우는 장면 일러스트 — 남는 높이만큼만 차지한다 */}
      <div className="relative my-6 min-h-24 flex-1 overflow-hidden rounded-card shadow-card">
        <Image
          src="/mascot/onboarding-planner.webp"
          alt=""
          fill
          priority
          unoptimized
          className="object-cover object-[center_70%]"
        />
      </div>

      <OnboardingPlanner />
    </main>
  );
}
