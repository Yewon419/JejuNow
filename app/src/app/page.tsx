import Image from "next/image";
import { OnboardingGate } from "@/components/OnboardingGate";
import { TravelerTypeSelect } from "@/components/TravelerTypeSelect";

export default function OnboardingPage() {
  return (
    <OnboardingGate>
    <main className="mx-auto flex min-h-dvh max-w-xl flex-col pb-[env(safe-area-inset-bottom,0px)] pt-[calc(3.5rem+env(safe-area-inset-top,0px))] [@media(max-height:700px)]:pt-[calc(1.5rem+env(safe-area-inset-top,0px))]">
      <header className="px-6">
        <div className="flex items-center gap-2.5">
          <Image src="/mascot/hello.webp" alt="" width={56} height={56} priority unoptimized className="h-14 w-auto" />
          <p className="text-sm font-bold tracking-widest text-primary">제주나우</p>
        </div>
        <h1 className="mt-3 text-3xl font-bold leading-snug text-ink">
          어떤
          <br />
          여행자세요?
        </h1>
        <p className="mt-3 text-base leading-relaxed text-dim [@media(max-height:700px)]:hidden">
          여행 스타일을 고르면 지금 한적한 제주를 맞춤으로 안내할게요.
        </p>
      </header>

      <TravelerTypeSelect />

      {/* 계산 방식 설명은 설정 > 자주 묻는 질문으로 옮겼다 (첫 화면에 전문용어를 두지 않는다) */}
      <p className="py-4 text-center text-xs text-dim/80">혼잡도는 예측값이에요</p>
    </main>
    </OnboardingGate>
  );
}
