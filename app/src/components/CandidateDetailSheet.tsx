"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { Candidate } from "@/lib/autoplan";
import { catLabel, spotDisplayName } from "@/lib/constants";
import { tapLight } from "@/lib/haptics";
import { fetchSpotDetailClient, type SpotDetailExtra } from "@/lib/supabaseClient";
import { LevelBadge } from "./LevelBadge";
import { SpotLiveDetail } from "./SpotLiveDetail";

const EMPTY: SpotDetailExtra = { content_id: null, overview: null, tel: null, homepage: null };

/** 자동 일정 2지선다 중 후보 상세 — 진행 상태를 잃지 않게 페이지 이동 대신 시트로 띄운다 */
export function CandidateDetailSheet({
  cand,
  onPick,
  onClose,
}: {
  cand: Candidate;
  onPick: () => void;
  onClose: () => void;
}) {
  const spot = cand.spot;
  const [extra, setExtra] = useState<SpotDetailExtra | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetchSpotDetailClient(spot.spot_id)
      .then((row) => {
        if (!cancelled) setExtra(row ?? EMPTY);
      })
      .catch(() => {
        if (!cancelled) setExtra(EMPTY);
      });
    return () => {
      cancelled = true;
    };
  }, [spot.spot_id]);

  function close() {
    tapLight();
    onClose();
  }

  return (
    <div
      className="fixed inset-0 z-[60] flex items-end justify-center bg-black/60"
      role="dialog"
      aria-modal="true"
      aria-label={`${spotDisplayName(spot.name)} 상세`}
      onClick={close}
    >
      <div
        className="flex max-h-[88dvh] w-full max-w-md flex-col rounded-t-3xl border-t border-line bg-surface md:max-w-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 pb-2 pt-4">
          <h2 className="min-w-0 truncate text-lg font-bold text-ink">{spotDisplayName(spot.name)}</h2>
          <button
            type="button"
            onClick={close}
            aria-label="닫기"
            className="shrink-0 cursor-pointer rounded-full p-1.5 text-dim hover:text-ink"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-5 w-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="min-h-0 flex-1 space-y-5 overflow-y-auto px-5 pb-4">
          <div className="relative h-48 w-full overflow-hidden rounded-2xl bg-card">
            {spot.image_url ? (
              <Image
                src={spot.image_url}
                alt=""
                fill
                sizes="(max-width: 640px) 100vw, 576px"
                className="object-cover photo-warm"
                unoptimized={spot.image_url.endsWith(".bmp")}
              />
            ) : (
              <div className="h-full w-full bg-gradient-to-br from-primary to-cta" aria-hidden />
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <LevelBadge level={cand.congestion.level} imputed={cand.congestion.is_imputed} />
            <p className="text-sm text-dim">
              {cand.hour}시 도착 예상 · {catLabel(spot.cat2)} · {cand.travelKm}km · 약 {cand.travelMin}분
            </p>
          </div>

          {extra ? (
            <SpotLiveDetail
              contentId={extra.content_id}
              hours={spot.opening_hours}
              addr={spot.addr}
              initial={{ overview: extra.overview, tel: extra.tel, homepage: extra.homepage }}
            />
          ) : (
            <div className="space-y-3" aria-hidden>
              <div className="h-24 animate-pulse rounded-card bg-card" />
              <div className="h-32 animate-pulse rounded-card bg-card" />
            </div>
          )}
        </div>

        <div
          className="border-t border-line px-5 pt-3"
          style={{ paddingBottom: "calc(0.75rem + env(safe-area-inset-bottom))" }}
        >
          <button
            type="button"
            onClick={onPick}
            className="w-full cursor-pointer rounded-card bg-cta px-5 py-3.5 text-base font-bold text-on-cta transition-transform active:scale-[0.99]"
          >
            이 장소로 할게요
          </button>
        </div>
      </div>
    </div>
  );
}
