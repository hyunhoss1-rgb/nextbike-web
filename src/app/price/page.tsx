import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { BIKE_MODELS } from "@/data/models";
import { BRAND_HUBS } from "@/data/brands";
import JsonLd from "@/components/JsonLd";
import { Calculator, CheckCircle2, ChevronRight, BookOpen, ShieldCheck, HelpCircle } from "lucide-react";

const BASE_URL = "https://www.xn--299alk823a88b8ztw1bpdu7bh3ec67a.kr";

export const metadata: Metadata = {
  alternates: {
    canonical: `${BASE_URL}/price`,
  },
  title: "중고 오토바이 시세표 · 오토바이 중고 시세 | 2026 전 183종 실거래 매입가 비교",
  description:
    `2026년 최신 중고 오토바이 시세표! PCX125(130~290만)·NMAX·포르자350·XMAX·슈퍼커브·할리데이비슨·BMW·가와사키·스즈키 등 ${BIKE_MODELS.length}개 전 기종 실거래 매입가와 감가 기준을 비교하고 상차 전 100% 선입금 당일 견적을 확인하세요.`,
  openGraph: {
    title: "중고 오토바이 시세표 · 오토바이 중고 시세 | 2026 전 183종 실거래 매입가 비교",
    description:
      `2026년 최신 중고 오토바이 시세표! PCX125·NMAX·포르자350·할리·BMW 등 ${BIKE_MODELS.length}개 전 기종 실거래 매입가 비교 및 상차 전 100% 선입금 당일 출장매입.`,
    url: `${BASE_URL}/price`,
    siteName: "전국중고오토바이매입",
    locale: "ko_KR",
    type: "website",
    images: [
      {
        url: `${BASE_URL}/images/og-safe-pay.jpg`,
        width: 1376,
        height: 768,
        alt: "중고 오토바이 시세표 · 전액 100% 선입금 안전거래",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "중고 오토바이 시세표 · 오토바이 중고 시세 | 2026 전 183종 실거래 매입가 비교",
    description:
      `PCX125·NMAX·포르자350·할리데이비슨·BMW 등 ${BIKE_MODELS.length}개 전 기종 실거래 매입가 비교 및 당일 100% 선입금 출장매입.`,
    images: [`${BASE_URL}/images/og-safe-pay.jpg`],
  },
  keywords: [
    "중고오토바이시세표",
    "오토바이중고시세",
    "중고바이크시세",
    "오토바이팔기",
    "중고스쿠터매입",
    "배달용PCX매입",
    "할리데이비슨매입",
    "BMW오토바이매입",
    "가와사키오토바이매입",
    "대배기량바이크매입",
  ],
};

const PRICE_HUB_CARDS = [
  {
    title: "배달 · 출퇴근 중고 스쿠터 시세",
    desc: "혼다 PCX125 · 비전110 · 리드125, 야마하 NMAX125/155 · XMAX300, 포르자350, 베스파 GTS/프리마베라",
    sampleLinks: [
      { slug: "pcx125", label: "PCX125" },
      { slug: "nmax125", label: "NMAX125" },
      { slug: "forza350", label: "포르자350" },
      { slug: "xmax300", label: "XMAX300" },
    ],
  },
  {
    title: "할리데이비슨 · 아메리칸 크루저 시세",
    desc: "팻보이 114/117 · 브레이크아웃 · 로우라이더 S/ST · 로드글라이드 · 스트리트글라이드 · 팬아메리카 1250",
    sampleLinks: [
      { slug: "harley-fatboy", label: "팻보이" },
      { slug: "harley-lowrider-st", label: "로우라이더ST" },
      { slug: "harley-roadglide", label: "로드글라이드" },
      { slug: "harley-pan-america-1250", label: "팬아메리카1250" },
    ],
  },
  {
    title: "BMW 모토라드 · 대배기량 투어러 시세",
    desc: "R1300GS · R1250GS · R1250RT · F900GS · F850GS · K1600GTL · S1000RR · 혼다 골드윙/아프리카트윈",
    sampleLinks: [
      { slug: "bmw-r1250gs", label: "R1250GS" },
      { slug: "bmw-f900gs", label: "F900GS" },
      { slug: "bmw-s1000rr", label: "S1000RR" },
      { slug: "honda-goldwing", label: "골드윙1800" },
    ],
  },
  {
    title: "가와사키 · 스즈키 · 로얄엔필드 시세",
    desc: "닌자 ZX-4RR · Z900RS · 버시스650 · 하야부사 · GSX-8R · 브이스트롬800DE · 슈퍼메테오650 · 게릴라450",
    sampleLinks: [
      { slug: "kawasaki-zx4rr", label: "ZX-4RR" },
      { slug: "suzuki-gsx8r", label: "GSX-8R" },
      { slug: "royal-enfield-supermeteor650", label: "슈퍼메테오650" },
      { slug: "yamaha-r9", label: "YZF-R9" },
    ],
  },
];

const PRICE_PAGE_FAQS = [
  {
    question: "중고 오토바이 시세표의 매입 가격은 어떤 기준으로 산정되나요?",
    answer:
      "국내 정식발매 가솔린 내연기관 183개 기종의 최근 실거래 데이터와 연식, 적산 주행거리, 엔진·구동계 상태, 무사고 여부, 그리고 구조변경 완료 배기·알루미늄 탑박스·스마트키 2개 같은 정품 옵션 가치를 종합해 산정합니다.",
  },
  {
    question: "시세표 확인 후 실제 확정 매입가는 어떻게 바로 알 수 있나요?",
    answer:
      "전화(010-4895-2487), 카카오톡, 또는 홈페이지 30초 견적 폼으로 좌·우 측면과 계기판 사진 3~4장만 보내주시면 5분 이내에 현장 추가 감가 없는 확정 매입가를 안내해 드립니다.",
  },
  {
    question: "현장에서 시세를 깎거나 출장비를 청구하는 경우는 없나요?",
    answer:
      "사진과 사전 고지 내용(시동·외관·서류)이 실차와 일치하면 현장 부당 감가는 0%이며, 전국 출장비와 유압 리프트 상차비 모두 무료입니다. 합의된 금액은 화물차 상차 전에 차주님 계좌로 100% 전액 선입금합니다.",
  },
  {
    question: "배터리가 방전됐거나 슬립·사고 이력이 있는 오토바이도 시세 산정이 가능한가요?",
    answer:
      "네, 시동이 걸리지 않는 장기 방치 차량이나 카울 파손·슬립 차량도 직영 정비 원가 기준으로 정직하게 잔존 가치를 평가해 전용 리프트 특장차로 당일 현금 매입합니다.",
  },
  {
    question: "매입 가능한 차량과 서류 조건은 어떻게 되나요?",
    answer:
      "국내 정식발매 가솔린 내연기관 오토바이 중 금융 완납 후 사용폐지가 완료되었거나 판매자 개인 명의로 정상 이전 등록된 차량에 한해 당일 최고가로 매입하며, 미폐지 차량도 24시간 내 무료 구청 폐지 대행을 지원합니다.",
  },
];

export default function PricePage() {
  return (
    <div className="py-10 sm:py-16">
      <JsonLd
        type="main"
        canonicalUrl={`${BASE_URL}/price`}
        customFaq={PRICE_PAGE_FAQS}
        breadcrumbItems={[
          { name: "홈", item: BASE_URL },
          { name: "중고 오토바이 시세표", item: `${BASE_URL}/price` },
        ]}
        itemList={{
          name: "2026 제조사별 중고 오토바이 매입 시세 허브",
          items: BRAND_HUBS.map((b) => ({
            name: `${b.displayName} 매입 시세`,
            url: `${BASE_URL}/models/brand/${b.slug}`,
          })),
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-cyan/10 border border-brand-cyan/30 text-brand-cyan text-xs font-bold">
            <Calculator className="w-3.5 h-3.5" />
            실거래 데이터 기반 시세 가이드 ({BIKE_MODELS.length}종)
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            중고 오토바이 <span className="text-brand-cyan">시세표 및 매입 기준</span>
          </h1>
          <p data-speakable="true" className="text-sm sm:text-base text-gray-300 leading-relaxed">
            중고 스쿠터·배달용 PCX/NMAX부터 할리데이비슨, BMW 모토라드, 혼다, 야마하, 가와사키, 스즈키, 로얄엔필드까지 기종별 평균 매입 시세 범위와 가산·감가 기준을 투명하게 공개합니다.
          </p>
        </div>

        {/* 대표 안심거래 배너 (유일 <img> — 검색 썸네일 & 신뢰도 강화) */}
        <div className="relative overflow-hidden rounded-2xl border border-border/80 bg-gradient-to-r from-[#0c121a] via-[#101824] to-[#0c121a] p-4 sm:p-5 shadow-lg flex flex-col md:flex-row items-center gap-5">
          <div className="relative w-full md:w-[320px] aspect-[16/9] rounded-xl overflow-hidden shrink-0 border border-brand-yellow/30 shadow-md">
            <picture>
              <source
                type="image/webp"
                srcSet="/images/og-safe-pay-640.webp 640w, /images/og-safe-pay-960.webp 960w"
                sizes="(max-width: 768px) 100vw, 320px"
              />
              <img
                src="/images/og-safe-pay.jpg"
                alt="중고 오토바이 시세표 전액 100% 선입금 안전거래 · 당일 출장매입"
                width={1376}
                height={768}
                fetchPriority="high"
                loading="eager"
                decoding="async"
                className="w-full h-full object-cover"
              />
            </picture>
          </div>
          <div className="space-y-2.5 text-center md:text-left flex-1">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-yellow/10 border border-brand-yellow/30 text-brand-yellow text-xs font-bold">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>현장 부당 감가 ZERO · 상차 전 100% 선입금</span>
            </div>
            <p className="text-sm sm:text-base font-black text-white break-keep">
              아래 시세표 확인 후 <span className="text-brand-cyan">사진 3장만 보내시면 5분 내 확정 매입가</span>를 안내해 드립니다.
            </p>
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 pt-1">
              {BRAND_HUBS.slice(0, 8).map((b) => (
                <Link
                  key={b.slug}
                  href={`/models/brand/${b.slug}`}
                  prefetch={false}
                  className="px-2.5 py-1 rounded-lg bg-card hover:bg-brand-cyan hover:text-black border border-border text-[11px] font-bold text-gray-200 transition-colors"
                >
                  {b.shortName} 시세 →
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* 장르·브랜드별 주요 시세 허브 바로가기 */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {PRICE_HUB_CARDS.map((card) => (
            <div key={card.title} className="p-4 rounded-2xl bg-surface border border-border space-y-3">
              <div>
                <h2 className="text-sm font-extrabold text-white">{card.title}</h2>
                <p className="text-[11px] text-gray-400 mt-1 leading-relaxed">{card.desc}</p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {card.sampleLinks.map((m) => (
                  <Link
                    key={m.slug}
                    href={`/models/${m.slug}`}
                    prefetch={false}
                    className="px-2 py-1 rounded-md bg-card hover:bg-brand-cyan hover:text-black border border-border text-[11px] font-bold text-gray-200 transition-colors"
                  >
                    {m.label}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* 단일 반응형 전 기종 시세표 (모바일 카드형 + 데스크탑 테이블형 단일 DOM — HTML 크기 ~50% 절감) */}
        <section className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <h2 className="text-lg sm:text-xl font-extrabold text-white flex items-center gap-2">
              <span className="w-1.5 h-5 rounded-full bg-brand-cyan inline-block" />
              2026 전 {BIKE_MODELS.length}개 기종 실거래 매입 시세표
            </h2>
            <p className="text-xs text-gray-400">
              ※ 연식·주행거리·상태별 참고 범위 (상단은 최신연식·무사고 저주행 특A급 기준)
            </p>
          </div>
          <div className="md:overflow-x-auto md:rounded-2xl md:border md:border-border md:bg-surface md:shadow-xl">
            <table className="w-full text-left border-collapse text-xs sm:text-sm block md:table">
              <thead className="hidden md:table-header-group">
                <tr className="border-b border-border bg-card/80 text-gray-300 uppercase tracking-wider">
                  <th className="p-4 sm:p-5 font-bold">제조사/모델</th>
                  <th className="p-4 sm:p-5 font-bold">배기량/분류</th>
                  <th className="p-4 sm:p-5 font-bold">평균 매입 시세 범위</th>
                  <th className="p-4 sm:p-5 font-bold">시세 가산 포인트</th>
                  <th className="p-4 sm:p-5 font-bold text-center">견적 문의</th>
                </tr>
              </thead>
              <tbody className="block md:table-row-group space-y-3 md:space-y-0 md:divide-y md:divide-border/60 text-gray-300">
                {BIKE_MODELS.map((b) => (
                  <tr
                    key={b.slug}
                    className="block md:table-row p-4 md:p-0 rounded-xl md:rounded-none bg-surface md:bg-transparent border border-border md:border-0 shadow-md md:shadow-none hover:bg-card/40 transition-colors"
                  >
                    <td className="block md:table-cell md:p-4 sm:md:p-5">
                      <div className="text-[11px] text-brand-cyan font-bold">
                        {b.brand}
                        <span className="md:hidden"> · {b.category} ({b.displacement})</span>
                      </div>
                      <div className="font-extrabold text-white text-base md:text-sm sm:text-base mt-0.5 md:mt-0">
                        {b.name}
                      </div>
                    </td>
                    <td className="hidden md:table-cell p-4 sm:p-5 text-gray-400">
                      <div>{b.displacement}</div>
                      <div className="text-[11px]">{b.category}</div>
                    </td>
                    <td className="block md:table-cell mt-2 md:mt-0 md:p-4 sm:md:p-5 font-black md:font-bold text-brand-cyan text-sm sm:text-base">
                      <span className="md:hidden text-[10px] text-gray-400 font-semibold mr-2">평균 매입 시세</span>
                      {b.priceRange}
                    </td>
                    <td className="block md:table-cell mt-2 md:mt-0 md:p-4 sm:md:p-5 text-xs text-gray-400 md:max-w-xs bg-card/60 md:bg-transparent p-2.5 rounded-lg md:rounded-none border border-border/60 md:border-0">
                      {b.meritPoints[0] || "순정 카울 및 스마트키 완비 우대"}
                    </td>
                    <td className="block md:table-cell mt-3 md:mt-0 md:p-4 sm:md:p-5 text-center">
                      <Link
                        href={`/models/${b.slug}`}
                        prefetch={false}
                        className="w-full md:w-auto inline-flex items-center justify-center gap-1 px-3 py-2 md:py-1.5 rounded-lg bg-card hover:bg-brand-cyan hover:text-black border border-border text-xs font-bold text-gray-200 md:text-gray-300 transition-all"
                      >
                        <span>상세시세</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 시세 FAQ (AEO/GEO 질문형 답변 섹션 — FAQPage JSON-LD와 1:1 일치) */}
        <section className="space-y-4">
          <h2 className="text-lg sm:text-xl font-extrabold text-white flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-brand-cyan" />
            중고 오토바이 시세·매입 자주 묻는 질문 (FAQ)
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            {PRICE_PAGE_FAQS.map((faq) => (
              <div key={faq.question} className="p-5 rounded-2xl bg-surface border border-border space-y-2">
                <h3 className="text-sm font-extrabold text-white leading-snug">Q. {faq.question}</h3>
                <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="p-6 rounded-2xl bg-surface border border-border space-y-3 text-xs text-gray-400 leading-relaxed">
          <h2 className="text-sm font-bold text-white flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-brand-cyan" />
            중고 오토바이 시세 산정 방식 &amp; 구비서류 안내
          </h2>
          <p>
            중고 바이크 시세는 국내 주요 중고 매매 시장의 실거래가와 계절적 수요, 모델별 감가율을 종합하여 정직하게 산정합니다. 리스·할부 완납 후 사용폐지 또는 개인 명의이전 완료된 내연기관 차량을 당일 최고가로 매입합니다.
          </p>
          <p>
            전화(010-4895-2487) 또는 30초 온라인 견적 신청 시 사진을 함께 보내주시면 현장 감가 없는 확실한 최종 예상가를 안내받으실 수 있습니다.
          </p>
          <div className="pt-2 flex flex-wrap gap-3 text-xs font-bold">
            <Link href="/models" className="inline-flex items-center gap-1 text-brand-cyan hover:underline">
              <span>브랜드별 {BIKE_MODELS.length}종 매입 허브 →</span>
            </Link>
            <Link href="/magazine/bike-deregistration-guide-2026" className="inline-flex items-center gap-1 text-brand-cyan hover:underline">
              <BookOpen className="w-3.5 h-3.5" />
              <span>오토바이 명의이전·폐지 서류 총정리 →</span>
            </Link>
            <Link href="/magazine/lease-financing-bike-settlement-guide" className="inline-flex items-center gap-1 text-brand-cyan hover:underline">
              <span>리스 완납·할부 정리 기준 →</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
