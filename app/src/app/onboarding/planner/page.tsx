import Image from "next/image";
import { OnboardingBack } from "@/components/OnboardingBack";
import { OnboardingPlanner } from "@/components/OnboardingPlanner";

export default function PlannerOnboardingPage() {
  return (
    <main className="mx-auto flex min-h-dvh overflow-hidden max-w-xl flex-col px-6 pb-[calc(2rem+env(safe-area-inset-bottom,0px))] pt-[calc(1rem+env(safe-area-inset-top,0px))]">
      <div className="relative z-10">
        <OnboardingBack />
      </div>
      <header className="relative z-10 mt-3">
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

      {/* 화면 폭을 꽉 채우는 장면 일러스트. 위쪽만 배경과 섞고, 아래는 버튼 위에서 끊는다 */}
      <div
        className="relative -mx-6 mb-4 mt-2 min-h-32 flex-1 sm:[mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]"
        aria-hidden
      >
        <Image src="/mascot/onboarding-planner.webp" alt="" fill priority unoptimized className="object-cover object-[42%_75%] -scale-x-100" />
        <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-bg to-transparent" />
      </div>

      <OnboardingPlanner />
    </main>
  );
}
