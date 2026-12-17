import Image from "next/image";
import { OnboardingBack } from "@/components/OnboardingBack";
import { OnboardingSpontaneous } from "@/components/OnboardingSpontaneous";

export default function SpontaneousOnboardingPage() {
  return (
    <main className="mx-auto flex min-h-dvh overflow-hidden max-w-xl flex-col px-6 pb-[calc(2rem+env(safe-area-inset-bottom,0px))] pt-[calc(1rem+env(safe-area-inset-top,0px))]">
      <div className="relative z-10">
        <OnboardingBack />
      </div>
      <header className="relative z-10 mt-3">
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

      {/* 화면 폭을 꽉 채우는 장면 일러스트. 위쪽만 배경과 섞고, 아래는 버튼 위에서 끊는다 */}
      <div
        className="relative -mx-6 mb-4 mt-2 min-h-48 flex-1 sm:[mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]"
        aria-hidden
      >
        <Image src="/mascot/onboarding-spontaneous.webp" alt="" fill priority unoptimized className="object-cover object-[50%_60%]" />
        <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-bg to-transparent" />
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
