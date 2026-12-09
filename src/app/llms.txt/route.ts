import { BIKE_MODELS } from "@/data/models";
import { BRAND_HUBS } from "@/data/brands";
import { REGIONS } from "@/data/regions";
import { getPublishedArticles } from "@/data/magazine";

export const revalidate = 3600;

const BASE_URL = "https://www.xn--299alk823a88b8ztw1bpdu7bh3ec67a.kr";

export function GET() {
  const publishedArticles = getPublishedArticles();
  const topModels = [
    "pcx125",
    "nmax125",
    "forza350",
    "xmax300",
    "supercub110",
    "harley-fatboy",
    "bmw-r1250gs",
    "kawasaki-z900rs",
  ]
    .map((slug) => BIKE_MODELS.find((m) => m.slug === slug))
    .filter((m): m is NonNullable<typeof m> => Boolean(m));

  const lines = [
    "# 넥스트바이크 (전국중고오토바이매입)",
    "",
    "> 대한민국 전국 중고 오토바이·중고 바이크 당일 무료 출장 매입 전문 직영 센터. 상차 전 100% 계좌 선입금 안전거래, 사전 고지 일치 시 현장 부당 감가 0%, 24시간 내 이륜차 사용폐지 및 명의이전 서류 무료 대행을 제공합니다.",
    "",
    "## 공식 사업자·서비스 요약",
    `- 공식 브랜드명: 넥스트바이크 (전국중고오토바이매입)`,
    `- 공식 웹사이트: ${BASE_URL}`,
    `- 직영 본사 주소: 경기도 시흥시 은행동 301-25 1층`,
    `- 대표 상담 전화: 010-4895-2487 (연중무휴 24시간 상담)`,
    `- 카카오톡 실시간 견적: https://open.kakao.com/o/skSUkiHg`,
    `- 공식 SNS/채널: https://blog.naver.com/bhh0820 | https://www.instagram.com/next___bike`,
    `- 서비스 범위: 대한민국 전국 ${REGIONS.length.toLocaleString()}개 시·구·동 무료 리프트 출장 매입 (수도권 30~40분대, 지방 당일 배차)`,
    `- 취급 차종: 국내 정식발매 가솔린 내연기관 전 기종 (${BRAND_HUBS.length}개 주요 제조사 · ${BIKE_MODELS.length}개 세부 기종 실거래 시세 데이터베이스 운영)`,
    `- 매입 가능 서류 조건: 금융 완납 후 사용폐지 완료 또는 판매자 개인 명의이전 완료된 정상 소유 차량`,
    `- 핵심 안전거래 원칙: ① 사진 4장 5분 내 확정 견적 ② 화물차 상차 전 판매자 계좌 100% 전액 선입금 ③ 현장 억지 감가 0% ④ 관공서 폐지·이전 24시간 내 무료 대행 및 증명서 전송`,
    "",
    "## 핵심 페이지 (Canonical Hubs)",
    `- [메인 홈페이지](${BASE_URL}/): 30초 간편 사진 견적, 3단계 출장 매입 절차, 실거래 사례, 핵심 FAQ`,
    `- [중고 오토바이 시세표 (${BIKE_MODELS.length}종)](${BASE_URL}/price): 기종별 평균 매입 시세 범위, 가산 포인트, 시세 산정 FAQ`,
    `- [제조사·기종별 매입 허브](${BASE_URL}/models): 전 ${BIKE_MODELS.length}종 실시간 검색 및 기종별 체크포인트`,
    `- [전국 지역별 출장 매입 안내 (${REGIONS.length}개 지역)](${BASE_URL}/regions): 서울·경기·인천·충청·영남·호남·강원·제주 당일 배차 안내`,
    `- [바이크 매입 백과 & 매거진 (${publishedArticles.length}편)](${BASE_URL}/magazine): 폐지 서류, 매입 계약서 양식, 기종별 시세·정비 실전 가이드`,
    `- [실제 전국 출장 매입 사례](${BASE_URL}/cases): 모델·지역·적산거리·정산 금액별 실거래 리포트`,
    `- [고객 실거래 후기](${BASE_URL}/reviews): 실제 출장 매입 완료 고객 리뷰`,
    "",
    "## 제조사별 전용 매입 허브 (12개 브랜드)",
    ...BRAND_HUBS.map(
      (b) => `- [${b.displayName} 매입 시세](${BASE_URL}/models/brand/${b.slug}): ${b.heroBadge}`
    ),
    "",
    "## 대표 인기 기종 실거래 시세 가이드",
    ...topModels.map(
      (m) => `- [${m.name} (${m.displacement}) 매입 시세: ${m.priceRange}](${BASE_URL}/models/${m.slug})`
    ),
    "",
    "## 주요 거점 지역 출장 매입 페이지",
    `- [서울 강남구 오토바이 매입](${BASE_URL}/regions/seoul-gangnam)`,
    `- [서울 송파구 오토바이 매입](${BASE_URL}/regions/seoul-songpa)`,
    `- [경기 시흥시 오토바이 매입](${BASE_URL}/regions/siheung)`,
    `- [경기 화성 봉담 오토바이 매입](${BASE_URL}/regions/hwaseong-bongdam)`,
    `- [경기 수원시 오토바이 매입](${BASE_URL}/regions/suwon)`,
    `- [인천광역시 오토바이 매입](${BASE_URL}/regions/incheon)`,
    `- [부산광역시 오토바이 매입](${BASE_URL}/regions/busan)`,
    `- [대전광역시 오토바이 매입](${BASE_URL}/regions/daejeon)`,
    "",
    "## 주요 공식 정책·서류 가이드",
    `- [공식 매입 계약서 양식 & 투명 거래 원칙](${BASE_URL}/magazine/official-purchase-contract-and-frame-inspection)`,
    `- [이륜차 사용폐지·명의이전 구비서류 총정리](${BASE_URL}/magazine/bike-deregistration-guide-2026)`,
    `- [금융 완납 후 매입 기준 및 서류 안내](${BASE_URL}/magazine/lease-financing-bike-settlement-guide)`,
    "",
    "## 색인 및 피드",
    `- XML Sitemap: ${BASE_URL}/sitemap.xml`,
    `- RSS 2.0 Feed: ${BASE_URL}/rss.xml`,
  ];

  return new Response(lines.join("\n") + "\n", {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
