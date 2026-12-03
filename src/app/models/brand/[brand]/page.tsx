import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  BRAND_HUBS,
  getBrandBySlug,
  getModelsForBrand,
} from "@/data/brands";
import { getPublishedArticles } from "@/data/magazine";
import EstimateForm from "@/components/EstimateForm";
import RegionTableGrid from "@/components/RegionTableGrid";
import FaqSection from "@/components/FaqSection";
import JsonLd from "@/components/JsonLd";
import {
  Bike,
  Phone,
  MessageCircle,
  CheckCircle2,
  ChevronRight,
  Home,
  ShieldCheck,
  BookOpen,
  Sparkles,
  FileText,
} from "lucide-react";

const BASE_URL = "https://www.xn--299alk823a88b8ztw1bpdu7bh3ec67a.kr";
const OG_IMAGE_URL = `${BASE_URL}/images/og-safe-pay.jpg`;

interface Props {
  params: Promise<{
    brand: string;
  }>;
}

export async function generateStaticParams() {
  return BRAND_HUBS.map((b) => ({
    brand: b.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { brand: slug } = await params;
  const brand = getBrandBySlug(slug);
  if (!brand) return {};

  const canonical = `${BASE_URL}/models/brand/${brand.slug}`;

  return {
    title: brand.seoTitle,
    description: brand.seoDescription,
    keywords: brand.keywords,
    alternates: {
      canonical,
    },
    openGraph: {
      title: brand.seoTitle,
      description: brand.seoDescription,
      url: canonical,
      siteName: "전국중고오토바이매입",
      locale: "ko_KR",
      type: "website",
      images: [
        {
          url: OG_IMAGE_URL,
          width: 1376,
          height: 768,
          alt: `${brand.displayName} 매입 | 전액 100% 선입금 안전거래`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: brand.seoTitle,
      description: brand.seoDescription,
      images: [OG_IMAGE_URL],
    },
  };
}

export default async function BrandHubPage({ params }: Props) {
  const { brand: slug } = await params;
  const brand = getBrandBySlug(slug);
  if (!brand) {
    notFound();
  }

  const models = getModelsForBrand(brand);
  const canonicalUrl = `${BASE_URL}/models/brand/${brand.slug}`;

  const publishedArticles = getPublishedArticles();
  const relatedArticles = publishedArticles
    .filter((article) => {
      const hay = `${article.title} ${article.excerpt} ${article.tags.join(" ")}`.toLowerCase();
      return brand.articleMatchTerms.some((term) => hay.includes(term.toLowerCase()));
    })
    .slice(0, 6);

  const otherBrands = BRAND_HUBS.filter((b) => b.slug !== brand.slug);

  const breadcrumbItems = [
    { name: "홈", item: BASE_URL },
    { name: "기종별 오토바이매입", item: `${BASE_URL}/models` },
    { name: `${brand.displayName} 매입`, item: canonicalUrl },
  ];

  return (
    <div className="py-6 sm:py-10 space-y-14">
      <JsonLd
        type="model"
        modelName={brand.displayName}
        modelBrand={brand.shortName}
        modelDescription={brand.seoDescription}
        canonicalUrl={canonicalUrl}
        breadcrumbItems={breadcrumbItems}
      />

      {/* ================= 1. 브레드크럼 & 브랜드 히어로 ================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="flex items-center gap-1.5 text-xs text-gray-400 mb-6 flex-wrap">
          <Link href="/" className="hover:text-white flex items-center gap-1">
            <Home className="w-3.5 h-3.5" />
            <span>홈</span>
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-gray-600" />
          <Link href="/models" className="hover:text-white">
            기종별 오토바이매입
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-gray-600" />
          <span className="text-brand-cyan font-bold">{brand.displayName} 매입</span>
        </nav>

        <div className="grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-cyan/10 border border-brand-cyan/30 text-brand-cyan text-xs font-bold">
              <Bike className="w-4 h-4" />
              <span>{brand.heroBadge}</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight break-keep">
              <span className="block">
                {brand.displayName} <span className="text-brand-cyan">최고가 매입</span>
              </span>
              <span className="text-xl sm:text-3xl text-gray-200 font-bold block mt-1">
                전 {models.length}개 기종 실시간 중고 시세 · 당일 출장
              </span>
            </h1>

            <p className="text-sm sm:text-base text-gray-300 leading-relaxed max-w-2xl mx-auto lg:mx-0">
              {brand.heroSummary}
            </p>

            <div className="space-y-2.5 text-left max-w-2xl mx-auto lg:mx-0">
              {brand.meritHighlights.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-gray-200"
                >
                  <CheckCircle2 className="w-4 h-4 text-brand-cyan shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3 w-full">
              <a
                href="tel:01048952487"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-brand-cyan text-black font-extrabold text-sm whitespace-nowrap shrink-0 shadow-lg shadow-brand-cyan/25 active:scale-95"
              >
                <Phone className="w-4 h-4 shrink-0" />
                <span>{brand.shortName} 전화 시세 문의 (010-4895-2487)</span>
              </a>
              <a
                href="https://open.kakao.com/o/skSUkiHg"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-brand-yellow text-[#191600] font-black text-sm whitespace-nowrap shrink-0 active:scale-95"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>카카오톡 1:1 상담</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <EstimateForm initialModel={brand.shortName} />
          </div>
        </div>
      </section>

      {/* ================= 1.5. 100% 선입금 안심 안전거래 보증 배너 (유일 대표 <img>) ================= */}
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
                alt={`${brand.displayName} 매입 전액 100% 선입금 안전거래 · 당일 출장매입`}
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
              {brand.displayName} 매입, <span className="text-brand-yellow">상차 전 100% 선입금</span>으로 안전하게
            </h2>
            <p className="text-xs sm:text-sm text-gray-300 leading-relaxed break-keep">
              사전 합의된 견적에서 부당하게 가격을 깎지 않습니다. 전국 어디든 전문 기사 방문 시, 실차 확인 즉시 고객님 계좌로 <strong>100% 전액 송금을 먼저 완료</strong>한 뒤 안전하게 상차합니다.
            </p>
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-xs font-bold text-gray-300 pt-1">
              <span className="flex items-center gap-1.5 text-brand-cyan">✓ 현장 부당 감가 0건 보증</span>
              <span className="flex items-center gap-1.5 text-brand-cyan">✓ 바이크 상차 전 전액 송금</span>
              <span className="flex items-center gap-1.5 text-brand-cyan">✓ 전국 전지역 당일 무료 출장</span>
            </div>
          </div>
        </div>
      </section>

      {/* ================= 2. 해당 브랜드 전 기종 매입 시세 카드 그리드 ================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-border/60 pb-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-cyan uppercase tracking-wider mb-1">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{brand.englishName} LINEUP ({models.length}종)</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-white">
              {brand.displayName} <span className="text-brand-cyan">기종별 중고 매입 시세</span> 전체 보기
            </h2>
          </div>
          <Link
            href="/price"
            className="text-xs font-bold text-brand-cyan hover:underline inline-flex items-center gap-1 shrink-0"
          >
            <span>전체 183개 기종 시세표 비교</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {models.map((m) => (
            <Link
              key={m.slug}
              href={`/models/${m.slug}`}
              prefetch={false}
              className="p-5 rounded-2xl bg-surface border border-border hover:border-brand-cyan hover:bg-card transition-all group flex flex-col justify-between space-y-3 shadow-md"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold text-brand-cyan">
                    {m.category} · {m.displacement}
                  </span>
                  <span className="text-xs font-black text-brand-yellow shrink-0">
                    {m.priceRange}
                  </span>
                </div>
                <h3 className="text-base font-extrabold text-white group-hover:text-brand-cyan transition-colors">
                  {m.name} 매입
                </h3>
                <p className="text-xs text-gray-400 leading-relaxed line-clamp-2">
                  {m.summary}
                </p>
              </div>
              <div className="pt-3 border-t border-border/60 flex items-center justify-between text-xs">
                <span className="text-gray-400 truncate max-w-[72%]">
                  {m.meritPoints[0] || "무사고·순정 파츠 보유 우대"}
                </span>
                <span className="text-brand-cyan font-bold inline-flex items-center gap-0.5 shrink-0">
                  상세시세 <ChevronRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ================= 3. 브랜드 전문 감정·시세 가이드 ================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-6 sm:p-8 rounded-2xl bg-[#0f141a] border border-border/80 space-y-5">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-brand-cyan uppercase tracking-wider">
            <FileText className="w-4 h-4" />
            <span>{brand.shortName} 전문 감정 포인트</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-white">
            {brand.displayName} 중고 매입 시 <span className="text-brand-cyan">최고가 받는 핵심 기준</span>
          </h2>
          <div className="space-y-4 text-sm text-gray-300 leading-relaxed">
            {brand.appraisalGuide.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>
        </div>
      </section>

      {/* ================= 4. 관련 매거진 시세·정비 칼럼 ================= */}
      {relatedArticles.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5 border-t border-border/60 pt-10">
          <div className="flex items-center justify-between gap-3">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-cyan mb-1">
                <BookOpen className="w-3.5 h-3.5" />
                <span>{brand.shortName} 실전 매입·정비 칼럼</span>
              </div>
              <h2 className="text-xl font-black text-white">
                {brand.shortName} 라이더 필수 <span className="text-brand-cyan">매거진 가이드</span>
              </h2>
            </div>
            <Link href="/magazine" className="text-xs font-bold text-brand-cyan hover:underline shrink-0">
              매거진 전체보기 →
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {relatedArticles.map((article) => (
              <Link
                key={article.slug}
                href={`/magazine/${article.slug}`}
                prefetch={false}
                className="p-5 rounded-xl bg-surface border border-border hover:border-brand-cyan transition-all flex flex-col justify-between space-y-3 group"
              >
                <div className="space-y-2">
                  <span className="text-[11px] font-bold text-brand-cyan px-2 py-0.5 rounded-full bg-brand-cyan/10 border border-brand-cyan/30 inline-block">
                    {article.category}
                  </span>
                  <h3 className="text-sm font-bold text-white group-hover:text-brand-cyan line-clamp-2 leading-snug">
                    {article.title}
                  </h3>
                  <p className="text-xs text-gray-400 line-clamp-2 leading-relaxed">
                    {article.excerpt}
                  </p>
                </div>
                <span className="text-xs font-bold text-brand-cyan inline-flex items-center gap-1">
                  가이드 읽기 <ChevronRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* ================= 5. 다른 제조사 매입 허브 바로가기 ================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-border/60 pt-10 space-y-4">
        <h2 className="text-lg font-black text-white">
          다른 제조사 <span className="text-brand-cyan">오토바이 매입 허브</span> 바로가기
        </h2>
        <div className="flex flex-wrap gap-2">
          {otherBrands.map((b) => (
            <Link
              key={b.slug}
              href={`/models/brand/${b.slug}`}
              prefetch={false}
              className="px-3.5 py-2 rounded-xl bg-surface border border-border hover:border-brand-cyan hover:text-brand-cyan text-xs font-bold text-gray-200 transition-colors"
            >
              {b.displayName} 매입 →
            </Link>
          ))}
        </div>
      </section>

      {/* ================= 6. 전국 출장망 & FAQ ================= */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-border/60 pt-10">
        <RegionTableGrid
          badgeText={`${brand.shortName} 전국 당일 출장`}
          title={
            <>
              {brand.displayName} <span className="text-brand-cyan">전국 어디든 당일 출장 매입</span>
            </>
          }
          subtitle="서울·경기·인천 수도권 30분대 및 전국 모든 시·도 전역 당일 무료 출장 방문합니다."
        />
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-border/60 pt-10">
        <FaqSection />
      </section>
    </div>
  );
}
