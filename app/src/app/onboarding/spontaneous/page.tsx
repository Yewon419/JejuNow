import Image from "next/image";
import { OnboardingBack } from "@/components/OnboardingBack";
import { OnboardingSpontaneous } from "@/components/OnboardingSpontaneous";

export default function SpontaneousOnboardingPage() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-xl flex-col px-6 pb-[calc(2rem+env(safe-area-inset-bottom,0px))] pt-[calc(1rem+env(safe-area-inset-top,0px))]">
      <OnboardingBack />
      <header className="mt-3">
        <p className="text-sm font-bold tracking-widest text-primary">즉흥 여행자</p>
        <h1 className="mt-3 text-3xl font-bold leading-snug text-ink">
          지금 계신 곳
          <br />
          근처부터 볼까요?
        </h1>
        <p className="mt-3 text-base leading-relaxed text-dim">
          위치를 알려주시면 가까우면서 한적한 곳을 먼저 보여드려요.
        </p>
      </header>

      {/* 빈 중간 영역을 채우는 장면 일러스트 — 남는 높이만큼만 차지한다 */}
      <div className="relative my-6 min-h-40 flex-1 overflow-hidden rounded-card shadow-card">
        <Image
          src="/mascot/onboarding-spontaneous.webp"
          alt=""
          fill
          priority
          unoptimized
          className="object-cover object-bottom"
        />
      </div>

      <p className="mb-4 text-center text-xs leading-relaxed text-dim/80">
        위치는 추천에만 쓰고 기기 밖으로 보내지 않아요.
        <br />
        허용하지 않아도 모든 기능을 쓸 수 있어요.
      </p>
      <OnboardingSpontaneous />
    </main>
  );
}
