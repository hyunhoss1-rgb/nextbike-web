import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { BIKE_MODELS, getModelBySlug, getRelatedModels } from "@/data/models";
import { getBrandByModelBrand } from "@/data/brands";
import { getPublishedArticles } from "@/data/magazine";
import { getTable60Regions } from "@/data/regions";
import {
  buildUniqueModelContent,
  getModelDispatchRegions,
} from "@/lib/model-unique-content";
import EstimateForm from "@/components/EstimateForm";
import RegionTableGrid from "@/components/RegionTableGrid";
import FaqSection from "@/components/FaqSection";
import JsonLd from "@/components/JsonLd";
import {
  Bike,
  Phone,
  MessageCircle,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  ChevronRight,
  Home,
  ShieldCheck,
} from "lucide-react";

interface Props {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return BIKE_MODELS.map((bike) => ({
    slug: bike.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const model = getModelBySlug(slug);
  if (!model) return {};

  const title = `${model.name} 매입 | 중고 시세 최고가 당일 현금 매입`;
  const description = `${model.name} 중고 오토바이 출장 매입 전문. ${model.summary} 배기량 ${model.displacement}, 연식·적산거리 무관 최고가 감정 및 상차 전 100% 선입금 당일 즉시 송금.`;
  const canonical = `https://www.xn--299alk823a88b8ztw1bpdu7bh3ec67a.kr/models/${model.slug}`;

  return {
    title,
    description,
    keywords: [
      `${model.name} 매입`,
      `${model.name} 중고매입`,
      `${model.name} 시세`,
      `${model.name} 가격`,
      `${model.name} 판매`,
      `${model.brand} 매입`,
      "당일선입금",
      "오토바이선입금",
    ],
    alternates: {
      canonical,
    },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: "전국중고오토바이매입",
      locale: "ko_KR",
      type: "website",
      images: [
        {
          url: "https://www.xn--299alk823a88b8ztw1bpdu7bh3ec67a.kr/images/og-safe-pay.jpg",
          width: 1376,
          height: 768,
          alt: `${model.name} 중고 오토바이 매입 | 전액 100% 선입금 안전거래`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["https://www.xn--299alk823a88b8ztw1bpdu7bh3ec67a.kr/images/og-safe-pay.jpg"],
    },
  };
}

export default async function ModelDetailPage({ params }: Props) {
  const { slug } = await params;
  const model = getModelBySlug(slug);
  if (!model) {
    notFound();
  }

  const relatedModels = getRelatedModels(model.slug, 6);
  const brandHub = getBrandByModelBrand(model.brand);
  const modelTokens = model.name
    .toLowerCase()
    .split(/\s+/)
    .filter((t) => t.length >= 2);
  const relatedArticles = getPublishedArticles()
    .filter((a) => {
      const hay = `${a.title} ${a.tags.join(" ")}`.toLowerCase();
      return (
        modelTokens.some((t) => hay.includes(t)) ||
        (brandHub && brandHub.articleMatchTerms.some((t) => hay.includes(t.toLowerCase())))
      );
    })
    .slice(0, 3);
  const canonicalUrl = `https://www.xn--299alk823a88b8ztw1bpdu7bh3ec67a.kr/models/${model.slug}`;
  const unique = buildUniqueModelContent(model);
  const dispatchRegions = getModelDispatchRegions(model, getTable60Regions(), 12);

  return (
    <div className="py-6 sm:py-10 space-y-16">
      <JsonLd
        type="model"
        modelName={model.name}
        modelBrand={model.brand}
        modelDescription={model.summary}
        modelPriceRange={model.priceRange}
        canonicalUrl={canonicalUrl}
        customFaq={unique.faqs}
      />

      {/* ================= 1. 상단 브레드크럼 & 모델 히어로 ================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 브레드크럼 */}
        <nav className="flex items-center gap-1.5 text-xs text-gray-400 mb-6">
          <Link href="/" className="hover:text-white flex items-center gap-1">
            <Home className="w-3.5 h-3.5" />
            <span>홈</span>
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-gray-600" />
          <Link href="/models" className="hover:text-white">
            기종별 오토바이매입
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-gray-600" />
          <span className="text-brand-cyan font-bold">{model.name} 오토바이매입</span>
        </nav>

        <div className="grid lg:grid-cols-12 gap-10 items-start">
          {/* 좌측 모델 정보 & 감정 포인트 */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-cyan/10 border border-brand-cyan/30 text-brand-cyan text-xs font-bold">
              <Bike className="w-4 h-4" />
              <span>{model.brand} · {model.category} ({model.displacement})</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight break-keep">
              <span className="block">{model.name} <span className="text-brand-cyan">최고가 매입</span></span>
              <span className="text-xl sm:text-3xl text-gray-200 font-bold block mt-1">
                실시간 전국 중고 시세 100% 반영
              </span>
            </h1>

            <p className="text-sm sm:text-base text-gray-300 leading-relaxed max-w-2xl mx-auto lg:mx-0">
              {model.description}
            </p>

            {/* 실거래 시세 범위 안내 */}
            <div className="p-4 rounded-xl bg-brand-cyan/10 border border-brand-cyan/40 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
              <div>
                <span className="text-xs text-gray-300 block font-bold">실거래 평균 매입 시세 범위</span>
                <span className="text-xl sm:text-2xl font-black text-brand-cyan">{model.priceRange}</span>
              </div>
              <span className="text-xs text-gray-400">※ 연식·주행거리·상태별 참고 범위 (상단은 최신연식·무사고 저주행 기준)</span>
            </div>

            {/* 감가/점검 기준 & 가산점 기준 카드 */}
            <div className="grid sm:grid-cols-2 gap-4 pt-2 text-left">
              {/* 점검 체크리스트 */}
              <div className="p-5 rounded-xl bg-surface border border-border space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold text-gray-300">
                  <AlertTriangle className="w-4 h-4 text-brand-yellow" />
                  <span>실차 확인 핵심 점검 사항</span>
                </div>
                <ul className="space-y-2 text-xs text-gray-400">
                  {model.checkPoints.map((cp, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-gray-600">•</span>
                      <span>{cp}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* 추가 가산점 요인 */}
              <div className="p-5 rounded-xl bg-surface border border-brand-cyan/30 space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold text-brand-cyan">
                  <Sparkles className="w-4 h-4 text-brand-cyan" />
                  <span>시세 가산 및 우대 요인</span>
                </div>
                <ul className="space-y-2 text-xs text-gray-300">
                  {model.meritPoints.map((mp, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-brand-cyan shrink-0 mt-0.5" />
                      <span>{mp}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* 빠른 액션 버튼 */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3 w-full">
              <a
                href="tel:01048952487"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-brand-cyan text-black font-extrabold text-sm whitespace-nowrap shrink-0 shadow-lg shadow-brand-cyan/25 active:scale-95"
              >
                <Phone className="w-4 h-4 shrink-0" />
                <span className="whitespace-nowrap">{model.name} 전화 시세 문의</span>
              </a>
              <a
                href="https://open.kakao.com/o/skSUkiHg"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-brand-yellow text-[#191600] font-black text-sm whitespace-nowrap shrink-0 active:scale-95"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span className="whitespace-nowrap">카카오톡 1:1 상담</span>
              </a>
            </div>
          </div>

          {/* 우측 30초 견적 폼 (모델명 자동 주입) */}
          <div className="lg:col-span-5">
            <EstimateForm initialModel={model.name} />
          </div>
        </div>
      </section>

      {/* ================= 1.5. 100% 선입금 안심 안전거래 보증 배너 (검색 대표 썸네일 유일 <img>) ================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl border border-border/80 bg-gradient-to-r from-[#0c121a] via-[#101824] to-[#0c121a] p-4 sm:p-6 shadow-xl flex flex-col md:flex-row items-center gap-6">
          <div className="relative w-full md:w-[360px] aspect-[16/9] rounded-xl overflow-hidden shrink-0 border border-brand-yellow/30 shadow-lg">
            <picture>
              <source
                type="image/webp"
                srcSet="/images/og-safe-pay-640.webp 640w, /images/og-safe-pay-960.webp 960w"
                sizes="(max-width: 768px) 100vw, 360px"
              />
              <img
                src="/images/og-safe-pay.jpg"
                alt={`${model.name} 중고 오토바이 매입 전액 100% 선입금 안전거래 · 당일 출장매입`}
                width={1376}
                height={768}
                fetchPriority="high"
                loading="eager"
                decoding="async"
                className="w-full h-full object-cover"
              />
            </picture>
          </div>
          <div className="space-y-3 text-center md:text-left flex-1">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-yellow/10 border border-brand-yellow/30 text-brand-yellow text-xs font-bold">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>100% 안심 안전거래 보증제</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight break-keep">
              {unique.bannerHeadline}
            </h2>
            <p className="text-xs sm:text-sm text-gray-300 leading-relaxed break-keep">
              {unique.bannerBody}
            </p>
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-xs font-bold text-gray-300 pt-1">
              <span className="flex items-center gap-1.5 text-brand-cyan">✓ {model.brand} 전문 실차 감정</span>
              <span className="flex items-center gap-1.5 text-brand-cyan">✓ 상차 전 100% 계좌 송금</span>
              <span className="flex items-center gap-1.5 text-brand-cyan">✓ 전국 당일 무료 출장</span>
            </div>
          </div>
        </div>
      </section>

      {/* ================= 1.8. 모델별 컨디션 시세 구간 & 브랜드·카테고리 심층 감정 분석 ================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="rounded-2xl bg-[#0f141a] border border-border/80 p-6 sm:p-8 space-y-6">
          <div className="border-b border-border/70 pb-4 space-y-1.5">
            <span className="text-xs font-bold text-brand-cyan uppercase tracking-wider">
              {model.brand} · {model.category} ({model.displacement}) 전문 감정 분석
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
              {unique.valuationHeadline}
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            {unique.conditionTiers.map((tier, idx) => (
              <div
                key={idx}
                className="p-5 rounded-xl bg-surface border border-border space-y-2 flex flex-col justify-between"
              >
                <div className="space-y-1.5">
                  <span className="inline-block text-[11px] font-bold text-brand-cyan bg-brand-cyan/10 px-2.5 py-0.5 rounded-full">
                    {tier.badge}
                  </span>
                  <h3 className="text-sm font-extrabold text-white">{tier.grade}</h3>
                  <div className="text-lg font-black text-brand-yellow">{tier.rangeText}</div>
                </div>
                <p className="text-xs text-gray-400 leading-relaxed pt-2 border-t border-border/50">
                  {tier.criteria}
                </p>
              </div>
            ))}
          </div>

          <div className="space-y-3 text-xs sm:text-sm text-gray-300 leading-[1.85] pt-2">
            {unique.valuationParagraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>
        </div>
      </section>

      {/* ================= 1.9. 동일 브랜드·동급 기종 실제 매입 사례 ================= */}
      {unique.matchedCases.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 text-center sm:text-left">
            <div>
              <span className="text-xs font-bold text-brand-cyan uppercase tracking-wider block mb-1">
                {model.brand} · {model.category} 실거래 참고
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-white">
                {model.name} 및 {model.brand} 관련 매입 사례
              </h2>
            </div>
            <Link href="/cases" className="text-xs font-bold text-brand-cyan hover:underline">
              전체 매입 사례 보기 →
            </Link>
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            {unique.matchedCases.map((c) => (
              <div
                key={c.slug}
                className="p-5 rounded-xl bg-surface border border-border space-y-2.5 flex flex-col justify-between"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-bold text-brand-cyan">{c.region}</span>
                    <span className="text-gray-400">{c.year} · {c.mileage}</span>
                  </div>
                  <h3 className="text-sm font-extrabold text-white">
                    {c.brand} {c.model}
                  </h3>
                  <p className="text-xs text-gray-400 leading-relaxed">{c.description}</p>
                </div>
                <div className="pt-2 border-t border-border/60 flex items-center justify-between text-xs">
                  <span className="text-gray-400 truncate max-w-[60%]">{c.statusText}</span>
                  <span className="font-black text-brand-yellow shrink-0">{c.priceRange}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ================= 2. 함께 많이 찾는 인기 기종 매입 시세 ================= */}
      {relatedModels.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-border/60 pt-12 space-y-6">
          <div className="text-center sm:text-left">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-cyan/10 border border-brand-cyan/30 text-brand-cyan text-xs font-bold mb-2">
              <Bike className="w-3.5 h-3.5" />
              <span>동급 및 인기 기종 시세 비교</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-white">
              함께 많이 찾는 <span className="text-brand-cyan">인기 바이크 매입 시세</span>
            </h2>
            <p className="text-xs sm:text-sm text-gray-400 mt-1">
              {model.name} 외에도 다양한 동급 스쿠터 및 제조사별 인기 모델의 실거래 시세를 확인하실 수 있습니다.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {relatedModels.map((m) => (
              <Link
                key={m.slug}
                href={`/models/${m.slug}`}
                prefetch={false}
                className="p-3.5 rounded-xl bg-surface border border-border hover:border-brand-cyan hover:bg-card transition-all group flex flex-col justify-between"
              >
                <div>
                  <span className="text-[10px] font-bold text-brand-cyan block">
                    {m.brand}
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-white group-hover:text-brand-cyan mt-0.5 block truncate">
                    {m.name}
                  </span>
                  <span className="text-[11px] text-gray-400 mt-1 block font-medium">
                    {m.priceRange}
                  </span>
                </div>
                <div className="mt-3 pt-2 border-t border-border/60 flex items-center justify-between text-[10px] text-gray-400">
                  <span>{m.category}</span>
                  <span className="text-brand-cyan font-bold flex items-center gap-0.5">
                    시세확인 <ChevronRight className="w-3 h-3" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* ================= 3. 주요 권역 직영 출장 거점 (슬림 구성) ================= */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-border/60 pt-12">
        <RegionTableGrid
          customRegions={dispatchRegions}
          hideSearch
          badgeText={`${model.name} 전국 출장 지원`}
          title={
            <>
              {model.name} 전국 <span className="text-brand-cyan">주요 거점 당일 출장 매입</span>
            </>
          }
          subtitle={`${model.brand} ${model.name} 처분 시 서울·경기·인천 및 전국 주요 광역시 어디든 출장비 0원으로 방문합니다.`}
        />
      </section>

      {/* ================= 3-1. 브랜드 허브 · 시세표 · 매입 서류 안내 링크 ================= */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-border/60 pt-10">
        <div className="p-5 sm:p-6 rounded-2xl bg-surface border border-border flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="text-xs font-bold text-brand-cyan block">
              {model.brand} 전체 매입 및 행정 안내
            </span>
            <p className="text-xs sm:text-sm text-gray-300">
              리스·할부 완납 후 사용폐지 또는 개인 명의이전이 완료된 내연기관 차량을 당일 최고가로 매입합니다. (※ 전기오토바이 제외)
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <Link
              href={brandHub ? `/models/brand/${brandHub.slug}` : "/models"}
              className="px-3.5 py-2 rounded-lg bg-card hover:bg-brand-cyan hover:text-black border border-border text-xs font-bold text-gray-200 transition-colors"
            >
              {model.brand} 전 기종 매입 허브 →
            </Link>
            <Link
              href="/price"
              className="px-3.5 py-2 rounded-lg bg-card hover:bg-brand-cyan hover:text-black border border-border text-xs font-bold text-gray-200 transition-colors"
            >
              중고 오토바이 시세표 →
            </Link>
            <Link
              href="/magazine/bike-deregistration-guide-2026"
              className="px-3.5 py-2 rounded-lg bg-card hover:bg-brand-cyan hover:text-black border border-border text-xs font-bold text-gray-200 transition-colors"
            >
              명의이전·폐지 서류 →
            </Link>
          </div>
        </div>

        {relatedArticles.length > 0 && (
          <div className="mt-5 grid sm:grid-cols-3 gap-3">
            {relatedArticles.map((article) => (
              <Link
                key={article.slug}
                href={`/magazine/${article.slug}`}
                prefetch={false}
                className="p-4 rounded-xl bg-surface/80 border border-border hover:border-brand-cyan transition-colors group space-y-1.5"
              >
                <span className="text-[10px] font-bold text-brand-cyan block">
                  {article.category}
                </span>
                <span className="text-xs font-bold text-white group-hover:text-brand-cyan line-clamp-2 block leading-snug">
                  {article.title}
                </span>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* ================= 4. 모델 전용 FAQ ================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-border/60 pt-12">
        <FaqSection
          items={unique.faqs}
          badgeText={`${model.name} FAQ`}
          title={`${model.name} 중고 매입 자주 묻는 질문`}
          subtitle={`${model.name}(${model.displacement}) 시세 기준, 방치차 출장, 튜닝 가산 및 서류 처리 안내`}
        />
      </section>
    </div>
  );
}
