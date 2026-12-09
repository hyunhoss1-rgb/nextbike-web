import type { Metadata } from "next";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "오토바이매입 · 중고오토바이매입 | 전국 중고바이크 당일 출장매입",
  description:
    "전국 오토바이매입·중고오토바이매입·중고바이크 당일 출장매입 전문! 상차 전 100% 당일 선입금 안전거래, 현장 부당 감가 없이 약속된 금액 즉시 전액 입금. 스쿠터·방치차·사고차 전 차종 최고가 시세 30초 간편 견적.",
  alternates: {
    canonical: "https://www.xn--299alk823a88b8ztw1bpdu7bh3ec67a.kr",
  },
};

import React from "react";
import Link from "next/link";
import EstimateForm from "@/components/EstimateForm";
import RegionTableGrid from "@/components/RegionTableGrid";
import ModelLinkGrid from "@/components/ModelLinkGrid";
import FaqSection from "@/components/FaqSection";
import JsonLd from "@/components/JsonLd";
import ScrollReveal, { StatCounter } from "@/components/ScrollReveal";
import { getDailyPurchaseCases } from "@/data/cases";
import { CUSTOMER_REVIEWS } from "@/data/reviews";
import { getRecentArticles } from "@/data/magazine";
import {
  Phone,
  MessageCircle,
  ShieldCheck,
  Zap,
  CheckCircle2,
  Clock,
  ArrowRight,
  Truck,
  FileCheck,
  CreditCard,
  Wrench,
  Award,
  MapPin,
  Banknote,
  Wallet,
  ShieldAlert,
  Recycle,
  FilePenLine,
  ChevronRight,
  Camera,
  ClipboardList,
  Search,
  HandCoins,
  Star,
  Sparkles,
  BookOpen,
} from "lucide-react";

export default function HomePage() {
  const dailyCases = getDailyPurchaseCases(12);
  const recentArticles = getRecentArticles(3);

  return (
    <>
      <JsonLd
        type="main"
        howTo={{
          name: "중고 오토바이 당일 출장 매입 및 상차 전 100% 선입금 절차",
          description:
            "사진 4장 간편 견적부터 전국 무료 리프트 출장, 상차 전 100% 계좌 선입금, 24시간 내 사용폐지·명의이전 무료 대행까지 3단계로 완료됩니다.",
          steps: [
            {
              name: "사진 4장 전송 및 5분 내 확정 견적",
              text: "전화(010-4895-2487), 카카오톡, 또는 30초 온라인 견적 폼으로 오토바이 좌·우 측면과 계기판 사진을 보내주시면 5분 이내에 현장 감가 없는 확정 매입가를 안내합니다.",
            },
            {
              name: "전국 무료 출장 방문 및 실차 확인",
              text: "수도권 30~40분대, 전국 당일 협의 시간에 맞춰 전용 유압 리프트 특장차가 무료로 방문해 시동 및 외관을 투명하게 확인합니다.",
            },
            {
              name: "상차 전 100% 전액 선입금 및 서류 무료 대행",
              text: "바이크를 화물차에 싣기 전 차주 본인 계좌로 합의 금액 100%를 먼저 송금하고 모바일 매입 계약 확인서를 교부하며, 24시간 내 사용폐지·명의이전을 무료로 완료합니다.",
            },
          ],
        }}
      />

      {/* ================= 1. 히어로 섹션 ================= */}
      <section className="relative overflow-hidden pt-6 pb-16 sm:pb-24 border-b border-border/60">
        {/* 백그라운드 바이크 이미지 & 시네마틱 오버레이 (CSS 배경 처리 — 텍스트 없는 장식 이미지가 썸네일로 오인 수집되는 현상 차단) */}
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          <div
            aria-hidden="true"
            className="bg-hero-bike absolute inset-0 bg-cover bg-[75%_center] md:bg-center opacity-30 md:opacity-35 mix-blend-screen scale-105"
          />
          {/* 가독성 보장을 위한 다중 다크 그라데이션 */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a0d10] via-[#0a0d10]/95 md:via-[#0a0d10]/80 to-[#0a0d10]/70 lg:to-[#0a0d10]/40" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a0d10]/80 via-transparent to-[#0a0d10]" />
        </div>

        {/* 네온 사이안 앰비언트 글로우 */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-brand-cyan/15 blur-[130px] rounded-full pointer-events-none animate-pulse-glow" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* 좌측 헤드라인 & 소개 */}
            <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
              <div>
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-cyan/10 border border-brand-cyan/30 text-brand-cyan text-xs sm:text-sm font-bold shadow-sm backdrop-blur-sm">
                  <span className="w-2 h-2 rounded-full bg-brand-cyan animate-pulse" />
                  24시간 실시간 접수 · 수도권 30분대 · 전국 당일 무상 출장
                </div>
              </div>

              <div>
                <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.18] break-keep">
                  <span className="block text-2xl sm:text-4xl lg:text-5xl text-gray-200 font-extrabold mb-1">
                    오토바이매입 · 중고바이크매입
                  </span>{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-cyan via-teal-300 to-blue-400">
                    상차 전 100% 당일 선입금 안전거래
                  </span>
                </h1>
              </div>

              <div>
                <p data-speakable="true" className="text-sm sm:text-lg text-gray-300 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                  중고오토바이 및 바이크 매입 시 전화로 높게 부르고 현장에서 깎아내리는 불투명한 거래는 그만. 고객님 계좌에 1원 한 장 빠짐없이 전액 입금된 것을 직접 확인하신 뒤에만 바이크를 싣습니다.
                </p>
              </div>

              <div>
                <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm text-gray-200 max-w-lg mx-auto lg:mx-0">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-brand-cyan shrink-0" />
                    <span>상차 전 100% 계좌 입금 확인</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-brand-cyan shrink-0" />
                    <span>사전 합의 견적 부당 감가 0%</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-brand-cyan shrink-0" />
                    <span>유압 리프트 트럭 무료 배차</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-brand-cyan shrink-0" />
                    <span>24시간 내 구청 이전 서류 완료</span>
                  </div>
                </div>
              </div>

              <div>
                <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3 w-full max-w-md mx-auto lg:mx-0">
                  <a
                    href="tel:01048952487"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl bg-surface/90 border border-brand-cyan/60 hover:border-brand-cyan text-brand-cyan hover:bg-brand-cyan hover:text-black font-extrabold text-sm transition-all shadow-lg hover:shadow-brand-cyan/20 active:scale-95"
                  >
                    <Phone className="w-5 h-5" />
                    전화 상담 010-4895-2487
                  </a>
                  <a
                    href="https://open.kakao.com/o/skSUkiHg"
                    target="_blank"
                    rel="noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-brand-yellow text-[#191600] font-black text-sm hover:brightness-105 transition-all shadow-lg shadow-yellow-500/10 active:scale-95 animate-shimmer"
                  >
                    <MessageCircle className="w-5 h-5" />
                    카카오톡 1:1 상담
                  </a>
                </div>
              </div>
            </div>

            {/* 우측 30초 견적 폼 */}
            <div className="lg:col-span-6">
              <div>
                <EstimateForm />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= 1.5. 100% 선입금 안심 안전거래 보증 배너 (메인 대표 썸네일 유일 <img>) ================= */}
      <section className="py-10 sm:py-12 border-b border-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
                  alt="전국 중고오토바이 매입 전액 100% 선입금 안전거래 · 당일 출장매입"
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
                전국 중고오토바이·바이크 매입, <span className="text-brand-yellow">상차 전 100% 선입금</span>으로 안전하게
              </h2>
              <p className="text-xs sm:text-sm text-gray-300 leading-relaxed break-keep">
                바이크를 용달차에 묶어놓고 말을 바꾸거나 가격을 깎는 악덕 감가 상술은 절대 없습니다. 전국 전지역 전문 기사 방문 시, 실차 확인 즉시 고객님 계좌로 <strong>100% 전액 송금을 먼저 완료</strong>한 후 안전하게 상차를 진행합니다.
              </p>
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-xs font-bold text-gray-300 pt-1">
                <span className="flex items-center gap-1.5 text-brand-cyan">✓ 현장 부당 감가 0건 보증</span>
                <span className="flex items-center gap-1.5 text-brand-cyan">✓ 바이크 상차 전 전액 송금</span>
                <span className="flex items-center gap-1.5 text-brand-cyan">✓ 전국 전지역 당일 무료 출장</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= 2. 전국 출장 매입 사례 ================= */}
      <section className="py-12 md:py-16 border-b border-border/60 bg-surface/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal animation="fade-up">
            <div className="flex flex-col sm:flex-row items-center sm:items-end justify-between gap-4 mb-8 text-center sm:text-left">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-cyan/10 border border-brand-cyan/30 text-brand-cyan text-xs font-bold mb-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan animate-pulse" />
                  차종별 출장 매입 사례
                </div>
                <h2 className="text-2xl sm:text-3xl font-black text-white">
                  전국 <span className="text-brand-cyan">출장 매입 사례</span>
                </h2>
              </div>
              <Link
                href="/cases"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-brand-cyan hover:underline"
              >
                매입 사례 전체보기 <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </ScrollReveal>

          {/* 수평 스크롤 스냅 갤러리 */}
          <div className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory">
            {dailyCases.map((item, idx) => (
              <ScrollReveal
                key={item.slug}
                animation="fade-up"
                delay={idx * 100}
                className="snap-start shrink-0 w-[280px] sm:w-[320px]"
              >
                <Link
                  href="/cases"
                  className="h-full p-5 rounded-2xl bg-surface border border-border hover:border-brand-cyan transition-all hover:-translate-y-1.5 flex flex-col justify-between group shadow-lg"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs font-bold mb-2">
                      <span className="flex items-center gap-1 text-brand-cyan truncate max-w-[170px]">
                        <MapPin className="w-3.5 h-3.5 shrink-0" />
                        {item.region}
                      </span>
                      <span className="px-2 py-0.5 rounded bg-brand-cyan/10 text-[10px] text-brand-cyan font-bold border border-brand-cyan/30 shrink-0">
                        {item.displayDate || "매입 사례"}
                      </span>
                    </div>
                    <div className="text-base font-bold text-white leading-snug group-hover:text-brand-cyan transition-colors">
                      {item.year} {item.model}
                    </div>
                    <div className="mt-1 text-xs text-gray-400 flex items-center justify-between">
                      <span>적산 {item.mileage}</span>
                      {item.date && (
                        <span className="text-[11px] text-gray-500">{item.date}</span>
                      )}
                    </div>
                    <p className="mt-2.5 text-xs text-gray-300 line-clamp-2 bg-card/60 p-2 rounded-lg border border-border/40 leading-relaxed">
                      {item.statusText}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-border/60 text-xs font-bold text-gray-300 flex items-center justify-between">
                    <span className="text-gray-400">사례 안내 금액</span>
                    <span className="text-brand-cyan font-black text-sm">{item.priceRange}</span>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
          <p className="mt-3 text-[11px] text-gray-500">
            ※ 차종별 매입 사례이며, 차량의 정비 상태 및 옵션 장착 여부에 따라 실제 견적이 달라질 수 있습니다.
          </p>
        </div>
      </section>

      {/* ================= 3-1. 방치차 · 사고차 · 시동불능 특화 매입 솔루션 ================= */}
      <section className="py-16 sm:py-20 border-b border-border/60 bg-[#0f141a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal animation="fade-up">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-cyan/10 border border-brand-cyan/30 text-brand-cyan text-xs font-bold mb-3">
                <ShieldAlert className="w-3.5 h-3.5" />
                특수 매입 솔루션
              </div>
              <h2 className="text-xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight break-keep leading-snug">
                <span className="block">시동불능 · 사고차 · 방치 바이크도</span>
                <span className="text-brand-cyan">전문 감정으로 정직하게</span> 매입합니다
              </h2>
              <p className="mt-3 text-xs sm:text-sm text-gray-400">
                일반 매매상에서 기피하거나 헐값 취급하는 차량도 전용 리프트 차량으로 안전하게 인수합니다.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-6">
            <ScrollReveal animation="fade-up" delay={100}>
              <div className="p-6 sm:p-8 rounded-2xl bg-surface border border-border hover:border-brand-cyan/60 transition-all space-y-4 h-full shadow-lg hover:-translate-y-1 text-center sm:text-left">
                <div className="w-12 h-12 rounded-xl bg-brand-cyan/10 border border-brand-cyan/30 flex items-center justify-center text-brand-cyan mx-auto sm:mx-0">
                  <Recycle className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white">장기 방치 & 시동 불능 차량</h3>
                <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
                  6개월~수년간 아파트 지하주차장, 빌라 골목, 상가 야외에 세워두어 배터리가 방전되었거나 시동이 걸리지 않는 바이크도 전문 유압 리프트 트럭으로 안전하게 무상 인수합니다.
                </p>
                <div className="pt-2 flex items-center justify-center sm:justify-start gap-2 text-xs font-bold text-brand-cyan">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>시동 불가 상태도 최고 잔존가 반영</span>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal animation="fade-up" delay={200}>
              <div className="p-6 sm:p-8 rounded-2xl bg-surface border border-border hover:border-brand-cyan/60 transition-all space-y-4 h-full shadow-lg hover:-translate-y-1 text-center sm:text-left">
                <div className="w-12 h-12 rounded-xl bg-brand-cyan/10 border border-brand-cyan/30 flex items-center justify-center text-brand-cyan mx-auto sm:mx-0">
                  <ShieldAlert className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white">슬립 · 제꿍 & 사고 이력 차량</h3>
                <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
                  외장 카울 스크래치, 전도 손상, 프레임 유격, 보험 처리 후 자차 수리를 하지 않은 바이크도 부품 재생 가치를 기술적으로 세분화하여 정당한 실거래 견적을 제시합니다.
                </p>
                <div className="pt-2 flex items-center justify-center sm:justify-start gap-2 text-xs font-bold text-brand-cyan">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>헐값 후려치기 없는 부품 단위 정밀 감정</span>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal animation="fade-up" delay={300}>
              <div className="p-6 sm:p-8 rounded-2xl bg-surface border border-border hover:border-brand-cyan/60 transition-all space-y-4 h-full shadow-lg hover:-translate-y-1 text-center sm:text-left">
                <div className="w-12 h-12 rounded-xl bg-brand-cyan/10 border border-brand-cyan/30 flex items-center justify-center text-brand-cyan mx-auto sm:mx-0">
                  <FilePenLine className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white">서류 분실 & 폐차 말소 원스톱 대행</h3>
                <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
                  이륜차 사용폐지증명서나 사용신고필증을 분실하셨어도 걱정하지 마세요. 신분증 확인을 통한 재발급 절차 안내 및 관할 구청 폐차·말소 등록 수수료를 100% 무료 대행합니다.
                </p>
                <div className="pt-2 flex items-center justify-center sm:justify-start gap-2 text-xs font-bold text-brand-cyan">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>관공서 행정 대행료 전액 0원 지원</span>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ================= 3-2. 넥스트바이크 5대 안심 매입 원칙 ================= */}
      <section className="py-16 sm:py-24 border-b border-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal animation="fade-up">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-cyan/10 border border-brand-cyan/30 text-brand-cyan text-xs font-bold mb-3">
                <Award className="w-3.5 h-3.5" />
                넥스트바이크 5대 안심 원칙
              </div>
              <h2 className="text-xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight break-keep leading-snug">
                <span className="block">더 이상 악성 매입 상술에 당하지 마세요</span>
                <span className="text-brand-cyan">상차 전 100% 입금 & 정직한 5대 약속</span>
              </h2>
              <p className="mt-3 text-xs sm:text-sm text-gray-400">
                전화로 부른 최고가와 현장 가격이 다른 불투명한 거래는 그만. 계좌 입금 확인 후 바이크를 싣는 투명한 절차를 약속합니다.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {[
              {
                num: "01",
                title: "상차 전 100% 전액 송금",
                desc: "차량을 트럭에 싣기 전 계좌 입금 내역을 고객님이 먼저 확인하신 뒤 다음 절차를 진행합니다.",
              },
              {
                num: "02",
                title: "현장 감가 ZERO 약속",
                desc: "사전 상담 시 사진과 설명으로 합의된 상태와 일치하면 현장에서 추가 감가를 절대 요구하지 않습니다.",
              },
              {
                num: "03",
                title: "수도권 30분 전국 무료 배차",
                desc: "시흥 본점을 거점으로 수도권 30분대, 전국 어디든 추가 출장비 없이 약속 시간에 정확히 도착합니다.",
              },
              {
                num: "04",
                title: "정비 엔지니어 실차 감정",
                desc: "단순 딜러가 아닌 자체 정비 기술진이 고가 머플러, 탑박스, 소모품 관리 상태를 정당하게 가산합니다.",
              },
              {
                num: "05",
                title: "24시간 내 행정 이전 완결",
                desc: "정식 매매계약서 작성 후 24시간 내 관할 구청 명의이전 및 서류 처리를 깔끔하게 완료합니다.",
              },
            ].map((item, idx) => (
              <ScrollReveal
                key={item.num}
                animation="fade-up"
                delay={idx * 100}
              >
                <div className="p-5 rounded-2xl bg-surface border border-border hover:border-brand-cyan/60 transition-all space-y-2.5 h-full hover:-translate-y-1 text-center sm:text-left">
                  <span className="text-2xl font-black text-brand-cyan/40 block text-center sm:text-left">{item.num}</span>
                  <h3 className="text-sm font-bold text-white">{item.title}</h3>
                  <p className="text-xs text-gray-400 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================= 3-3. 실제 매입 고객 리얼 후기 ================= */}
      <section className="py-16 sm:py-20 border-b border-border/60 bg-surface/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal animation="fade-up">
            <div className="flex flex-col sm:flex-row items-center sm:items-end justify-between gap-4 mb-10 text-center sm:text-left">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-cyan/10 border border-brand-cyan/30 text-brand-cyan text-xs font-bold mb-2">
                  <Sparkles className="w-3.5 h-3.5" />
                  고객 만족도 99.8%
                </div>
                <h2 className="text-2xl sm:text-3xl font-black text-white">
                  넥스트바이크를 선택하신 <span className="text-brand-cyan">라이더의 실제 후기</span>
                </h2>
              </div>
              <div className="flex flex-wrap items-center justify-center sm:justify-end gap-3 text-sm font-bold text-brand-yellow">
                <div className="flex items-center gap-1">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-brand-yellow text-brand-yellow" />
                    ))}
                  </div>
                  <span className="ml-1 text-white font-extrabold">5.0</span>
                  <span className="text-xs text-gray-400 font-normal">/ 5.0 (누적 매입 2,800+건)</span>
                </div>
                <Link
                  href="/reviews"
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-card hover:bg-brand-cyan hover:text-black border border-border text-xs font-bold text-gray-200 transition-colors"
                >
                  <span>후기 전체 {CUSTOMER_REVIEWS.length}건</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-5">
            {CUSTOMER_REVIEWS.slice(0, 3).map((review, idx) => (
              <ScrollReveal
                key={review.id}
                animation="fade-up"
                delay={idx * 150}
              >
                <div className="p-6 rounded-2xl bg-surface border border-border hover:border-brand-cyan/60 transition-all flex flex-col justify-between space-y-4 shadow-md h-full hover:-translate-y-1">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1">
                        {[...Array(review.rating)].map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 fill-brand-yellow text-brand-yellow" />
                        ))}
                      </div>
                      <span className="text-[11px] text-gray-500">{review.date}</span>
                    </div>
                    <h3 className="text-sm font-bold text-white leading-snug">
                      "{review.title}"
                    </h3>
                    <p className="text-xs text-gray-400 leading-relaxed line-clamp-4">
                      {review.content}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-border/60 flex items-center justify-between text-xs">
                    <div>
                      <span className="font-bold text-gray-200">{review.author}</span>
                      <span className="text-[11px] text-gray-500 block">{review.region}</span>
                    </div>
                    <span className="px-2.5 py-1 rounded bg-brand-cyan/10 border border-brand-cyan/30 text-[10px] font-bold text-brand-cyan">
                      {review.model}
                    </span>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================= 3-1. 넥스트바이크 프리미엄 매거진 & 매입 팁 ================= */}
      <section className="py-16 sm:py-20 border-b border-border/60 bg-surface/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
            <ScrollReveal animation="fade-up">
              <div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-cyan/10 border border-brand-cyan/30 text-brand-cyan text-xs font-bold mb-2">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>넥스트바이크 에디토리얼 매거진</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-black text-white">
                  바이크 매입 백과 &amp; <span className="text-brand-cyan">라이더 실전 가이드</span>
                </h2>
                <p className="text-xs sm:text-sm text-gray-400 mt-1">
                  서류 폐지 요령부터 현장 감가 방어, 중고 시세 전망까지 정비팀이 매일 새로운 팁을 연재합니다.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal animation="fade-up" delay={100}>
              <Link
                href="/magazine"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-brand-cyan/40 text-brand-cyan hover:bg-brand-cyan hover:text-black font-bold text-xs sm:text-sm transition-all shrink-0"
              >
                <span>매거진 전체 칼럼 보기</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </ScrollReveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {recentArticles.map((article, idx) => (
              <ScrollReveal key={article.slug} animation="fade-up" delay={idx * 100}>
                <Link
                  href={`/magazine/${article.slug}`}
                  className="p-6 rounded-2xl bg-surface border border-border hover:border-brand-cyan hover:bg-card transition-all group flex flex-col justify-between shadow-md h-full"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold text-brand-cyan px-2.5 py-0.5 rounded-full bg-brand-cyan/10 border border-brand-cyan/30">
                        {article.category}
                      </span>
                      <span className="text-[11px] text-gray-400 flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {article.readingTime}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-white group-hover:text-brand-cyan transition-colors line-clamp-2 leading-snug">
                      {article.title}
                    </h3>
                    <p className="text-xs text-gray-400 line-clamp-3 leading-relaxed">
                      {article.excerpt}
                    </p>
                  </div>
                  <div className="pt-4 mt-4 border-t border-border/60 flex items-center justify-between text-xs">
                    <span className="text-[11px] text-gray-500">{article.publishDate}</span>
                    <span className="font-bold text-brand-cyan flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                      칼럼 읽기 <ChevronRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================= 4. 매입 가능 차종 뱃지 클라우드 ================= */}
      <section className="py-10 sm:py-12 border-b border-border/60 bg-surface/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <ScrollReveal animation="fade-up">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-cyan/10 border border-brand-cyan/30 text-brand-cyan text-xs font-bold">
              매입 가능 전 차종
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-white mt-2">
              다양한 <span className="text-brand-cyan">국산·수입 오토바이</span> 상담 가능
            </h2>
          </ScrollReveal>

          <ScrollReveal animation="zoom-in" delay={150}>
            <div className="flex flex-wrap justify-center gap-2.5 max-w-5xl mx-auto">
              {[
                { slug: "pcx125", label: "혼다 PCX125 (배달·출퇴근)" },
                { slug: "nmax125", label: "야마하 NMAX125" },
                { slug: "forza350", label: "혼다 포르자350" },
                { slug: "xmax300", label: "야마하 XMAX300" },
                { slug: "harley-fatboy", label: "할리데이비슨 팻보이" },
                { slug: "harley-pan-america-1250", label: "할리 팬아메리카1250" },
                { slug: "harley-lowrider-st", label: "할리 로우라이더ST" },
                { slug: "harley-fortyeight", label: "할리데이비슨 포티에잇" },
                { slug: "bmw-r1250gs", label: "BMW R1250GS" },
                { slug: "bmw-r1300gs", label: "BMW R1300GS" },
                { slug: "bmw-f900gs", label: "BMW F900GS" },
                { slug: "bmw-s1000rr", label: "BMW S1000RR" },
                { slug: "tmax560", label: "야마하 TMAX560" },
                { slug: "yamaha-r9", label: "야마하 YZF-R9" },
                { slug: "supercub110", label: "혼다 슈퍼커브110" },
                { slug: "huntercub", label: "혼다 CT125 헌터커브" },
                { slug: "honda-cbr600rr", label: "혼다 CBR600RR" },
                { slug: "x-adv750", label: "혼다 X-ADV750" },
                { slug: "suzuki-hayabusa", label: "스즈키 하야부사" },
                { slug: "suzuki-gsx8r", label: "스즈키 GSX-8R" },
                { slug: "kawasaki-z900rs", label: "가와사키 Z900RS" },
                { slug: "kawasaki-zx4rr", label: "가와사키 닌자 ZX-4RR" },
                { slug: "vespa-gts", label: "베스파 GTS300" },
                { slug: "royal-enfield-supermeteor650", label: "로얄엔필드 슈퍼메테오650" },
                { slug: "ducati-diavel", label: "두카티 디아벨 V4" },
                { slug: "uhr125", label: "DNA모터스 UHR125" },
              ].map((item) => (
                <Link
                  key={item.slug}
                  href={`/models/${item.slug}`}
                  prefetch={false}
                  className="px-3.5 py-2 rounded-xl bg-surface border border-border hover:border-brand-cyan hover:text-brand-cyan text-xs sm:text-sm font-bold text-gray-200 transition-all shadow-sm hover:scale-105 active:scale-95"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/models"
                className="px-3.5 py-2 rounded-xl border border-dashed border-brand-cyan/40 hover:bg-brand-cyan hover:text-black text-xs sm:text-sm font-bold text-brand-cyan transition-colors"
              >
                할리·BMW·가와사키·스즈키 전 183종 보기 →
              </Link>
            </div>
          </ScrollReveal>
          <p className="text-xs text-gray-400">
            중고 스쿠터·배달용 PCX/NMAX부터 대배기량·아메리칸 바이크까지 국내 정식발매 내연기관 전 기종 상시 매입 (※ 전기오토바이·리스 승계 제외) ·{" "}
            <Link href="/price" className="text-brand-cyan font-bold hover:underline">
              중고 오토바이 시세표
            </Link>{" "}
            ·{" "}
            <Link href="/regions" className="text-brand-cyan font-bold hover:underline">
              전국 출장 지역 안내
            </Link>
          </p>
        </div>
      </section>

      {/* ================= 5. 인기 기종별 매입 바로가기 ================= */}
      <section className="py-10 sm:py-14 border-b border-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal animation="fade-up">
            <ModelLinkGrid />
          </ScrollReveal>
        </div>
      </section>

      {/* ================= 6. 원스톱 4-Step 다이렉트 매입 시스템 ================= */}
      <section id="process" className="py-16 sm:py-24 border-b border-border/60 bg-surface/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal animation="fade-up">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-cyan/10 border border-brand-cyan/30 text-brand-cyan text-xs font-bold mb-3">
                원스톱 다이렉트 프로세스
              </div>
              <h2 className="text-xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight break-keep leading-snug">
                <span className="block">복잡한 절차 없는</span>
                <span className="text-brand-cyan">간편 4단계 매입 시스템</span>
              </h2>
              <p className="mt-3 text-xs sm:text-sm text-gray-400">
                라이더의 소중한 시간을 아끼는 간편 4단계로, 당일 상담부터 구청 서류 이전까지 깔끔하게 완료합니다.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                num: "01",
                icon: Camera,
                title: "모바일 사진 전송",
                desc: "바이크 사진 3장(전·후면, 계기판)과 기본 상태를 전송하시면 정비팀이 5분 내 최고 견적을 산출합니다.",
              },
              {
                num: "02",
                icon: Truck,
                title: "전문 리프트 차량 배차",
                desc: "고객님이 원하시는 자택 앞, 직장 주차장으로 유압 리프트 전용 트럭이 출장비 0원으로 방문합니다.",
              },
              {
                num: "03",
                icon: Search,
                title: "5분 실차 점검 (감가 0%)",
                desc: "자체 정비 엔지니어가 현장 5분 내 상태를 점검하며, 사전 약정된 상태와 일치 시 감가 없이 확정합니다.",
              },
              {
                num: "04",
                icon: FileCheck,
                title: "상차 전 전액입금 & 계약확인서",
                desc: "100% 계좌 입금 확인 후 상차를 진행하며, 모바일 매입 계약 확인서 교부 및 24시간 내 구청 서류 이전을 완료합니다.",
              },
            ].map((step, idx) => {
              const IconComponent = step.icon;
              return (
                <ScrollReveal
                  key={step.num}
                  animation="fade-up"
                  delay={idx * 120}
                >
                  <div className="p-6 rounded-2xl bg-surface border border-border hover:border-brand-cyan/60 transition-all h-full hover:-translate-y-1 shadow-md text-center sm:text-left">
                    <div className="flex items-center justify-center sm:justify-between mb-4 gap-3">
                      <span className="text-3xl font-black text-brand-cyan/40">{step.num}</span>
                      <IconComponent className="w-6 h-6 text-brand-cyan" />
                    </div>
                    <h3 className="text-base font-bold text-white mb-2">{step.title}</h3>
                    <p className="text-xs text-gray-400 leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= 7. 넥스트바이크 4대 고객 안심 지표 (카운터 애니메이션) ================= */}
      <section className="py-14 border-b border-border/60 bg-surface/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 text-center">
            <ScrollReveal animation="zoom-in" delay={100}>
              <div className="p-5 sm:p-6 rounded-xl bg-surface/60 border border-border/60 shadow-lg hover:border-brand-cyan/40 transition-all">
                <div className="text-3xl sm:text-5xl font-black text-brand-cyan">
                  <StatCounter end={0} suffix="원" />
                </div>
                <div className="text-xs sm:text-sm font-bold text-white mt-2">출장 및 행정 대행비</div>
                <div className="text-[11px] sm:text-xs text-gray-400 mt-0.5">전국 무료 출장 & 구청 대행 0원</div>
              </div>
            </ScrollReveal>

            <ScrollReveal animation="zoom-in" delay={200}>
              <div className="p-5 sm:p-6 rounded-xl bg-surface/60 border border-border/60 shadow-lg hover:border-brand-cyan/40 transition-all">
                <div className="text-3xl sm:text-5xl font-black text-brand-cyan">
                  <StatCounter end={0} suffix="%" />
                </div>
                <div className="text-xs sm:text-sm font-bold text-white mt-2">현장 억지 감가율</div>
                <div className="text-[11px] sm:text-xs text-gray-400 mt-0.5">사전 협의 견적 100% 보증</div>
              </div>
            </ScrollReveal>

            <ScrollReveal animation="zoom-in" delay={300}>
              <div className="p-5 sm:p-6 rounded-xl bg-surface/60 border border-border/60 shadow-lg hover:border-brand-cyan/40 transition-all">
                <div className="text-3xl sm:text-5xl font-black text-brand-cyan">
                  <StatCounter end={100} suffix="%" />
                </div>
                <div className="text-xs sm:text-sm font-bold text-white mt-2">상차 전 현장 즉시 송금</div>
                <div className="text-[11px] sm:text-xs text-gray-400 mt-0.5">입금 확인 후 바이크 상차</div>
              </div>
            </ScrollReveal>

            <ScrollReveal animation="zoom-in" delay={400}>
              <div className="p-5 sm:p-6 rounded-xl bg-surface/60 border border-border/60 shadow-lg hover:border-brand-cyan/40 transition-all">
                <div className="text-3xl sm:text-5xl font-black text-brand-cyan">
                  <StatCounter end={24} suffix="H" />
                </div>
                <div className="text-xs sm:text-sm font-bold text-white mt-2">구청 서류 이전 종결</div>
                <div className="text-[11px] sm:text-xs text-gray-400 mt-0.5">익일 행정 처리 전산 사진 전송</div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ================= 8. 전국 지역별 출장 매입 안내 (8열 테이블 그리드) ================= */}
      <section className="py-16 sm:py-24 border-b border-border/60">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal animation="fade-up">
            <RegionTableGrid />
          </ScrollReveal>
        </div>
      </section>

      {/* ================= 9. 프리미엄 바이크 백그라운드 CTA 배너 (신규 추가) ================= */}
      <section className="relative overflow-hidden py-16 sm:py-24 border-b border-border/60">
        {/* 바이크 배경 이미지 (CSS 배경 처리) */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div
            aria-hidden="true"
            className="bg-cta-bike absolute inset-0 bg-cover bg-center opacity-25 mix-blend-screen scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a0d10] via-[#0a0d10]/90 to-[#0a0d10]/80" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0d10] via-transparent to-[#0a0d10]" />
        </div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-6">
          <ScrollReveal animation="fade-down">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-cyan/10 border border-brand-cyan/30 text-brand-cyan text-xs sm:text-sm font-bold">
              <Sparkles className="w-4 h-4" />
              전국 어디서나 30초면 최고가 확인
            </div>
          </ScrollReveal>

          <ScrollReveal animation="fade-up" delay={150}>
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-snug break-keep">
              <span className="block">잠자고 있는 바이크,</span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-cyan via-teal-300 to-blue-400">
                지금 최고가로 현금화
              </span>하세요!
            </h2>
          </ScrollReveal>

          <ScrollReveal animation="fade-up" delay={250}>
            <p className="text-sm sm:text-base text-gray-300 max-w-2xl mx-auto leading-relaxed">
              전화로 높게 부르고 현장에서 깎는 악성 상술에 지치셨나요? 넥스트바이크는 상차 전 고객님 계좌로 100% 전액 입금을 직접 확인하신 뒤에만 바이크를 안전하게 싣습니다.
            </p>
          </ScrollReveal>

          <ScrollReveal animation="fade-up" delay={350}>
            <div className="pt-2 flex flex-col md:flex-row items-stretch md:items-center justify-center gap-3 w-full max-w-4xl mx-auto">
              <a
                href="tel:01048952487"
                className="w-full md:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-brand-cyan text-black font-black text-sm md:text-base whitespace-nowrap hover:bg-brand-cyanHover transition-all shadow-xl shadow-brand-cyan/25 active:scale-95"
              >
                <Phone className="w-5 h-5 shrink-0" />
                <span>전화 바로 상담 (010-4895-2487)</span>
              </a>
              <a
                href="https://open.kakao.com/o/skSUkiHg"
                target="_blank"
                rel="noreferrer"
                className="w-full md:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-brand-yellow text-[#191600] font-black text-sm md:text-base whitespace-nowrap hover:brightness-105 transition-all shadow-xl shadow-yellow-500/10 active:scale-95 animate-shimmer"
              >
                <MessageCircle className="w-5 h-5 shrink-0" />
                <span>카톡 1:1 사진 견적 문의</span>
              </a>
              <a
                href="#estimate"
                className="w-full md:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-surface/80 border border-border hover:border-brand-cyan text-white font-bold text-sm md:text-base whitespace-nowrap transition-all active:scale-95"
              >
                <ClipboardList className="w-5 h-5 text-brand-cyan shrink-0" />
                <span>30초 온라인 간편 견적</span>
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ================= 10. FAQ ================= */}
      <section className="py-16 sm:py-24 bg-surface/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal animation="fade-up">
            <FaqSection />
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
