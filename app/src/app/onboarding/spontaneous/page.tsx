import Image from "next/image";
import { OnboardingBack } from "@/components/OnboardingBack";
import { OnboardingSpontaneous } from "@/components/OnboardingSpontaneous";

export default function SpontaneousOnboardingPage() {
  return (
    <div className="relative min-h-dvh overflow-hidden bg-bg">
      {/* 화면 전체를 채우는 장면 일러스트. 위는 글씨용 스크림, 아래는 버튼 영역으로 페이드 */}
      <div className="absolute inset-x-0 top-0 mx-auto h-[85%] max-w-xl sm:[mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]" aria-hidden>
        <Image
          src="/mascot/onboarding-spontaneous.webp"
          alt=""
          fill
          priority
          unoptimized
          className="object-cover object-[50%_60%]"
        />
        <div className="absolute inset-x-0 bottom-0 h-[18%] bg-gradient-to-t from-bg to-transparent" />
      </div>
      {/* 헤더 글씨 아래까지는 배경을 가려 읽히게 하고, 그 아래부터 장면이 드러난다 */}
      <div className="absolute inset-x-0 top-0 h-[calc(env(safe-area-inset-top,0px)+21rem)] bg-gradient-to-b from-bg from-70% to-transparent" aria-hidden />
    <main className="relative mx-auto flex min-h-dvh max-w-xl flex-col px-6 pb-[calc(2rem+env(safe-area-inset-bottom,0px))] pt-[calc(1rem+env(safe-area-inset-top,0px))]">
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

      <div className="min-h-40 flex-1" aria-hidden />

      <p className="mb-4 text-center text-xs leading-relaxed text-dim/80">
        위치는 추천에만 쓰고 기기 밖으로 보내지 않아요.
        <br />
        허용하지 않아도 모든 기능을 쓸 수 있어요.
      </p>
      <OnboardingSpontaneous />
    </main>
    </div>
  );
}
