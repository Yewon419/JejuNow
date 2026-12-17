import Image from "next/image";
import { OnboardingBack } from "@/components/OnboardingBack";
import { OnboardingPlanner } from "@/components/OnboardingPlanner";

export default function PlannerOnboardingPage() {
  return (
    <div className="relative min-h-dvh overflow-hidden bg-bg">
      {/* 화면 전체를 채우는 장면 일러스트. 위는 글씨용 스크림, 아래는 버튼 영역으로 페이드 */}
      <div className="absolute inset-x-0 top-0 mx-auto h-[72%] max-w-xl sm:[mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]" aria-hidden>
        <Image
          src="/mascot/onboarding-planner.webp"
          alt=""
          fill
          priority
          unoptimized
          className="object-cover object-[42%_60%]"
        />
        <div className="absolute inset-x-0 bottom-0 h-[18%] bg-gradient-to-t from-bg to-transparent" />
      </div>
      {/* 헤더 글씨 아래까지는 배경을 가려 읽히게 하고, 그 아래부터 장면이 드러난다 */}
      <div className="absolute inset-x-0 top-0 h-[calc(env(safe-area-inset-top,0px)+21rem)] bg-gradient-to-b from-bg from-70% to-transparent" aria-hidden />
    <main className="relative mx-auto flex min-h-dvh max-w-xl flex-col px-6 pb-[calc(2rem+env(safe-area-inset-bottom,0px))] pt-[calc(1rem+env(safe-area-inset-top,0px))]">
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

      <div className="min-h-40 flex-1" aria-hidden />

      <OnboardingPlanner />
    </main>
    </div>
  );
}
