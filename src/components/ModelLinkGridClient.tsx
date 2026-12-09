"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { matchBikeModel, type SearchableBikeModel } from "@/lib/bike-model-search";
import { Bike, ChevronDown, ChevronRight, ChevronUp, Search, X } from "lucide-react";

interface ModelLinkGridClientProps {
  models: SearchableBikeModel[];
  currentSlug?: string;
}

const INITIAL_VISIBLE_COUNT = 15;

// 메인 화면 기본 노출용 전 브랜드 대표 인기 15기종 (스크롤 압박 최소화 + 균형 잡힌 대표 라인업)
const FEATURED_HOME_SLUGS = [
  "pcx125",
  "nmax125",
  "forza350",
  "xmax300",
  "supercub110",
  "tmax560",
  "rebel500",
  "vespa-gts",
  "yamaha-r3",
  "harley-fatboy",
  "harley-breakout",
  "bmw-r1250gs",
  "bmw-s1000rr",
  "kawasaki-z900rs",
  "suzuki-hayabusa",
];

const FEATURED_ORDER = new Map(FEATURED_HOME_SLUGS.map((slug, index) => [slug, index]));

const BRAND_TABS = [
  { key: "all", label: "전체" },
  { key: "혼다", label: "혼다" },
  { key: "야마하", label: "야마하" },
  { key: "스즈키", label: "스즈키" },
  { key: "가와사키", label: "가와사키" },
  { key: "BMW", label: "BMW" },
  { key: "할리데이비슨", label: "할리데이비슨" },
  { key: "로얄엔필드", label: "로얄엔필드" },
  { key: "베스파", label: "베스파" },
  { key: "국산", label: "DNA·KR(국산)" },
  { key: "etc", label: "기타인기브랜드" },
];

function matchesBrand(brand: string, key: string): boolean {
  if (key === "all") return true;
  if (key === "국산") {
    return (
      brand.includes("DNA") ||
      brand.includes("대림") ||
      brand.includes("KR") ||
      brand.includes("효성")
    );
  }
  if (key === "etc") {
    return (
      !["혼다", "야마하", "가와사키", "스즈키", "로얄엔필드"].includes(brand) &&
      !brand.includes("DNA") &&
      !brand.includes("KR") &&
      !brand.includes("BMW") &&
      !brand.includes("할리") &&
      !brand.includes("베스파")
    );
  }
  return brand.includes(key);
}

export default function ModelLinkGridClient({ models, currentSlug }: ModelLinkGridClientProps) {
  const [selectedBrand, setSelectedBrand] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [expanded, setExpanded] = useState<boolean>(false);

  const filteredModels = useMemo(() => {
    const matched = models.filter((m) => {
      if (!matchesBrand(m.brand, selectedBrand)) return false;
      if (!matchBikeModel(m, searchQuery)) return false;
      return true;
    });

    // 전체 기본 보기에서는 주요 브랜드 대표 인기 15기종을 최상단에 균형 배치
    if (selectedBrand === "all" && !searchQuery.trim()) {
      return [...matched].sort((a, b) => {
        const rankA = FEATURED_ORDER.get(a.slug) ?? 9999;
        const rankB = FEATURED_ORDER.get(b.slug) ?? 9999;
        return rankA - rankB;
      });
    }

    return matched;
  }, [models, selectedBrand, searchQuery]);

  const isSearching = Boolean(searchQuery.trim());
  const hiddenCount = !isSearching && !expanded
    ? Math.max(0, filteredModels.length - INITIAL_VISIBLE_COUNT)
    : 0;

  return (
    <div className="space-y-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 text-center sm:text-left">
        <h3 className="text-lg sm:text-xl font-bold text-white flex flex-wrap items-center justify-center sm:justify-start gap-2">
          <Bike className="w-5 h-5 text-brand-cyan shrink-0" />
          <span>자주 거래되는 인기 바이크 기종별 최고가 매입</span>
          <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-brand-cyan/10 text-brand-cyan border border-brand-cyan/30">
            총 {models.length}개 기종
          </span>
        </h3>

        <div className="flex items-center justify-center sm:justify-end gap-2">
          <div className="relative w-full sm:w-64">
            <Search className="w-3.5 h-3.5 text-brand-cyan absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="기종 검색 (예: PCX, 엔맥스, 포르자...)"
              className="w-full pl-8 pr-7 py-1.5 rounded-lg bg-surface border border-border focus:border-brand-cyan text-xs text-white placeholder:text-gray-500 outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
                aria-label="검색어 지우기"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
          <Link
            href="/models"
            className="text-xs font-semibold text-brand-cyan hover:underline flex items-center gap-0.5 shrink-0"
          >
            전체 검색
            <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* 브랜드별 필터 탭 */}
      <div className="flex flex-wrap items-center justify-center sm:justify-start gap-1.5 pb-1">
        {BRAND_TABS.map((tab) => {
          const count = models.filter((m) => matchesBrand(m.brand, tab.key)).length;
          const isActive = selectedBrand === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => {
                setSelectedBrand(tab.key);
                setExpanded(false);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                isActive
                  ? "bg-brand-cyan text-black shadow-md shadow-brand-cyan/20"
                  : "bg-surface border border-border text-gray-400 hover:text-white hover:border-brand-cyan/50"
              }`}
            >
              {tab.label} <span className="opacity-75 text-[11px]">({count})</span>
            </button>
          );
        })}
      </div>

      {/* 기종 카드 그리드 (PC·모바일 모두 기본 15개 간결 노출, SEO 내부링크는 DOM 유지) */}
      {filteredModels.length === 0 ? (
        <div className="p-6 rounded-xl bg-surface border border-border text-center text-xs text-gray-400 space-y-2">
          <div>&ldquo;{searchQuery}&rdquo; 조건과 일치하는 기종이 없습니다. (전 차종 당일 매입 가능)</div>
          <button
            type="button"
            onClick={() => {
              setSearchQuery("");
              setSelectedBrand("all");
              setExpanded(false);
            }}
            className="text-brand-cyan font-bold hover:underline"
          >
            인기 기종 목록으로 돌아가기
          </button>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
            {filteredModels.map((model, idx) => {
              const isCurrent = model.slug === currentSlug;
              const isCollapsed = !isSearching && !expanded && idx >= INITIAL_VISIBLE_COUNT;
              return (
                <Link
                  key={model.slug}
                  href={`/models/${model.slug}`}
                  prefetch={false}
                  className={`${isCollapsed ? "hidden" : "flex"} p-3.5 rounded-xl border transition-all flex-col justify-between group ${
                    isCurrent
                      ? "bg-brand-cyan/10 border-brand-cyan text-white shadow-lg shadow-brand-cyan/10"
                      : "bg-surface border border-border hover:border-brand-cyan hover:bg-card text-gray-300 hover:-translate-y-0.5"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between text-[10px] mb-1">
                      <span className="font-bold text-brand-cyan truncate max-w-[90px]">
                        {model.brand}
                      </span>
                      <span className="text-gray-500 font-medium">
                        {model.displacement}
                      </span>
                    </div>
                    <span className="text-xs sm:text-sm font-bold text-white group-hover:text-brand-cyan transition-colors block leading-tight">
                      {model.name}
                    </span>
                  </div>
                  <div className="mt-3 pt-2 border-t border-border/50 flex items-center justify-between text-[11px] text-gray-500">
                    <span className="truncate max-w-[85px]">{model.category}</span>
                    <span className="text-brand-cyan font-bold text-[10px] shrink-0">당일매입</span>
                  </div>
                </Link>
              );
            })}
          </div>

          {/* PC · 모바일 공통 펼치기/접기 + 기종 허브 바로가기 바 */}
          {!isSearching && filteredModels.length > INITIAL_VISIBLE_COUNT && (
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-2.5">
              <button
                type="button"
                onClick={() => setExpanded((prev) => !prev)}
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-surface border border-brand-cyan/40 hover:border-brand-cyan hover:bg-card text-brand-cyan font-bold text-xs flex items-center justify-center gap-1.5 transition-all active:scale-[0.98]"
              >
                {expanded ? (
                  <>
                    <span>인기 기종 {INITIAL_VISIBLE_COUNT}개만 간략히 보기</span>
                    <ChevronUp className="w-4 h-4" />
                  </>
                ) : (
                  <>
                    <span>
                      {selectedBrand === "all" ? `전체 ${filteredModels.length}개 기종` : `${selectedBrand} ${filteredModels.length}개 기종`} 펼쳐보기 (+{hiddenCount}개 더보기)
                    </span>
                    <ChevronDown className="w-4 h-4" />
                  </>
                )}
              </button>
              <Link
                href="/models"
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-card hover:bg-brand-cyan hover:text-black border border-border text-gray-200 font-bold text-xs flex items-center justify-center gap-1 transition-all"
              >
                <span>전 {models.length}종 브랜드·시세 허브 보기</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          )}
        </>
      )}
    </div>
  );
}
