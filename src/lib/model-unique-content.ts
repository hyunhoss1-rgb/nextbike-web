import type { BikeModel } from "@/data/models";
import type { PurchaseCase } from "@/data/cases";
import { RAW_PURCHASE_CASES } from "@/data/cases";
import type { FaqItem } from "@/data/faqs";
import type { Region } from "@/data/regions";
import { hashString, josa } from "./region-unique-content";

export interface ConditionPriceTier {
  grade: string;
  badge: string;
  rangeText: string;
  criteria: string;
}

export interface UniqueModelBundle {
  valuationHeadline: string;
  valuationParagraphs: string[];
  conditionTiers: ConditionPriceTier[];
  bannerHeadline: string;
  bannerBody: string;
  matchedCases: PurchaseCase[];
  faqs: FaqItem[];
}

function parsePriceBounds(priceRange: string): [number, number] | null {
  const nums = priceRange
    .replace(/,/g, "")
    .match(/\d+/g)
    ?.map((n) => parseInt(n, 10))
    .filter((n) => Number.isFinite(n) && n > 0);
  if (!nums || nums.length < 2) return null;
  const low = Math.min(nums[0], nums[1]);
  const high = Math.max(nums[0], nums[1]);
  return [low, high];
}

function formatManWon(val: number): string {
  const rounded = Math.max(10, Math.round(val / 5) * 5);
  return `${rounded.toLocaleString("ko-KR")}만`;
}

function buildConditionTiers(model: BikeModel): ConditionPriceTier[] {
  const bounds = parsePriceBounds(model.priceRange);
  const topMerit = model.meritPoints[0] || "순정 외관 및 정품 옵션 완비";
  const topCheck = model.checkPoints[0] || "엔진·구동계 정상 컨디션";

  if (!bounds) {
    return [
      {
        grade: "특A급 · 무사고 저주행",
        badge: "시세 최상단 우대",
        rangeText: model.priceRange,
        criteria: `${topMerit}, 무꿍·무슬립 실내 보관 및 정기 정비 이력 보유 차량`,
      },
      {
        grade: "일반 양호 · 실사용 차량",
        badge: "표준 실거래 시세",
        rangeText: "실차 검수 후 즉시 산정",
        criteria: `${topCheck} 정상 작동, 연식 대비 자연스러운 생활 스크래치 수준`,
      },
      {
        grade: "방치·고주행·외관 파손",
        badge: "현 상태 당일 인수",
        rangeText: "부품·재생 가치 반영 최고가",
        criteria: "배터리 방전·시동 불능·카울 손상 차량도 리프트 무상 출장 후 즉시 정산",
      },
    ];
  }

  const [low, high] = bounds;
  const span = Math.max(20, high - low);
  const topMin = low + span * 0.65;
  const midMin = low + span * 0.25;
  const midMax = low + span * 0.7;
  const lowMin = Math.max(20, low * 0.72);
  const lowMax = low + span * 0.28;

  return [
    {
      grade: "특A급 · 무사고 저주행",
      badge: "최고가 프리미엄",
      rangeText: `${formatManWon(topMin)} ~ ${formatManWon(high)} 원`,
      criteria: `${topMerit} · 무꿍/무슬립 실내 보관 및 예비키·정비 이력 완비 기준`,
    },
    {
      grade: "일반 양호 · 출퇴근/투어",
      badge: "평균 실거래 구간",
      rangeText: `${formatManWon(midMin)} ~ ${formatManWon(midMax)} 원`,
      criteria: `${topCheck} 정상 작동 · 연식 대비 자연스러운 사용감 및 소모품 양호 기준`,
    },
    {
      grade: "방치·고주행·슬립 차량",
      badge: "수리 없이 현 상태 매입",
      rangeText: `${formatManWon(lowMin)} ~ ${formatManWon(lowMax)} 원`,
      criteria: "장기 미운행·배터리 방전·외관 흠집이 있어도 수리비 지출 없이 당일 현금화",
    },
  ];
}

function getBrandInsight(model: BikeModel): string {
  const b = model.brand;
  const h = hashString(`${model.slug}:brand`);
  const topCheck = model.checkPoints[0] || "엔진·구동계 컨디션";
  const topMerit = model.meritPoints[0] || "순정 외관 및 정품 파츠";

  if (b.includes("혼다")) {
    const variants = [
      `혼다 ${model.name} 계열은 부품 수급이 원활하고 엔진 내구성이 검증되어 중고 시장 회전 속도가 가장 빠른 브랜드입니다. ${topMerit} 여부와 정식 센터 오일 교환 기록이 확인되면 일반 시세 대비 추가 가산 폭이 크게 형성됩니다.`,
      `혼다 정식 출고 ${josa(model.name, "은/는")} 연식이 지나도 잔존 가치가 단단하게 유지되는 대표 모델입니다. 실차 확인 시 ${topCheck} 상태를 우선 점검하며, 스마트키 예비 보유 및 실내 보관 이력이 있으면 시세 최상단으로 우대합니다.`,
      `국내 중고 거래량이 가장 풍부한 혼다 라인업 중에서도 ${josa(model.name, "은/는")} 연중 매입 문의가 꾸준합니다. ${model.summary}라는 특성상 외관 도장 보존과 소모품 잔여 수명에 따라 당일 최고 견적을 즉시 산출합니다.`,
    ];
    return variants[h % variants.length];
  }
  if (b.includes("야마하")) {
    const variants = [
      `야마하 ${josa(model.name, "은/는")} 엔진 회전 질감과 경쾌한 핸들링으로 고정 팬층이 두터워 계절을 가리지 않고 매입 수요가 탄탄합니다. 아크라포빅·올린즈 등 선호 파츠의 구조변경 서류가 동봉되어 있으면 시세 상단으로 우선 책정됩니다.`,
      `야마하 특유의 스포티한 주행 성향을 지닌 ${josa(model.name, "은/는")} ${topCheck} 관리 상태에 따라 감정가가 크게 갈립니다. ${topMerit} 등 차주님의 관리 포인트를 현장에서 투명하게 인정해 제값을 지급합니다.`,
    ];
    return variants[h % variants.length];
  }
  if (b.includes("BMW")) {
    const variants = [
      `BMW 모토라드 ${josa(model.name, "은/는")} 전자식 서스펜션(ESA), 퀵시프터, 정품 3박스(알루미늄·바리오) 등 출고 트림과 정품 액세서리 구성에 따라 시세 편차가 수백만 원까지 벌어집니다. 전용 진단기 기준 경고등 유무와 정식 서비스센터 정기점검 이력을 정밀 반영합니다.`,
      `BMW ${josa(model.name, "은/는")} 정식 코리아 출고 이력과 옵션 패키지 구성이 핵심 평가 기준입니다. ${topCheck} 점검과 함께 ${topMerit} 가치를 일반 딜러가보다 높게 반영해 현장 일시불 송금으로 매입합니다.`,
    ];
    return variants[h % variants.length];
  }
  if (b.includes("할리")) {
    const variants = [
      `할리데이비슨 ${josa(model.name, "은/는")} 단순 연식보다 배기음·크롬 보존 상태·정품 커스텀 파츠(반스앤하인즈, 새들백, 엔진가드, 스테이지 튜닝)의 완성도가 가격을 좌우합니다. 구변 완료 배기 시스템과 순정 파츠 보관 시 딜러 일반가보다 높은 매입 조건을 제시합니다.`,
      `아메리칸 크루저의 상징인 ${josa(model.name, "은/는")} 주행거리보다 크롬 산화 여부와 ${topCheck} 상태가 시세를 결정합니다. ${topMerit} 등 정품 파츠 투자 가치를 놓치지 않고 최고가로 감정합니다.`,
    ];
    return variants[h % variants.length];
  }
  if (b.includes("두카티")) {
    return `두카티 ${josa(model.name, "은/는")} 데스모드로믹 밸브 점검(데스모 서비스) 이력과 테르미뇨니·아크라포빅 등 정품 배기 세팅 여부가 매입가의 핵심 기준입니다. 실내 보관 무슬립 차량과 정식 코리아 출고 이력 보유 시 프리미엄 시세를 보장합니다.`;
  }
  if (b.includes("베스파")) {
    return `베스파 ${josa(model.name, "은/는")} 모노코크 스틸 바디 특성상 카울 교체가 아닌 판금·도색이 필요하므로 차체 측면 찌그러짐과 하부 녹 여부가 중요합니다. 정품 롱스크린, 크롬 프론트·리어 캐리어, 인기 컬러(화이트·베이지·그린 등) 보존 시 높은 가산점을 드립니다.`;
  }
  if (b.includes("트라이엄프") || b.includes("로얄엔필드")) {
    return `${b} ${josa(model.name, "은/는")} 클래식 감성과 외관 디테일이 곧 가치인 기종입니다. 연료탱크 도장면 스크래치, 크롬 파츠 산화 여부, 가죽 새들백·바엔드 미러 같은 클래식 커스텀 완성도를 전문적으로 평가해 제값을 산정합니다.`;
  }
  if (b.includes("스즈키") || b.includes("가와사키")) {
    return `${b} ${josa(model.name, "은/는")} 엔진 내구성과 퍼포먼스 가성비로 마니아층 수요가 꾸준합니다. 차대 직진성, 프론트 포크 누유, 체인·스프로킷 마모도, 순정 카울 유지 여부를 중심으로 빠르고 투명하게 실차를 감정합니다.`;
  }
  return `${b} ${josa(model.name, "은/는")} 국내 실사용 라이더들의 수요와 부품 유통 시세를 실시간 반영해 감정을 진행합니다. ${topCheck} 점검과 함께 ${topMerit} 등 차주님이 관리하신 옵션을 놓치지 않고 시세에 반영합니다.`;
}

function getCategoryInsight(model: BikeModel): string {
  const cat = model.category;
  const dispNum = parseInt(model.displacement.replace(/[^0-9]/g, ""), 10) || 125;
  const h = hashString(`${model.slug}:cat`);
  const secondCheck = model.checkPoints[1] || model.checkPoints[0] || "외관 및 소모품 상태";
  const secondMerit = model.meritPoints[1] || model.meritPoints[0] || "실용 옵션 장착";

  if (cat.includes("스쿠터") || cat.includes("언더본") || dispNum <= 160) {
    const variants = [
      `${model.category}(${model.displacement}) 특성상 도심 통근 및 근거리 주행 비중이 높아 ${secondCheck}와 브레이크 패드·타이어 편마모가 주요 확인 항목입니다. 탑박스·윈드스크린·열선 그립 등 실용 세팅은 별도 탈거 없이 통째로 우대 매입합니다.`,
      `${model.displacement}급 ${josa(model.category, "은/는")} 출퇴근·취미·세컨 바이크로 수요층이 넓어 상태에 따른 시세 회전이 매우 빠릅니다. 특히 ${secondMerit} 조건을 갖춘 무사고 차량은 당일 현장 최고가로 우선 정산해 드립니다.`,
      `소형 ${model.category}(${model.displacement}) 매각 시에는 배터리 방전이나 장기 미운행으로 시동이 걸리지 않더라도 수리비를 먼저 쓰실 필요가 없습니다. ${secondCheck} 위주로 정직하게 검수한 뒤 전용 리프트 트럭으로 무상 인수합니다.`,
    ];
    return variants[h % variants.length];
  }
  if (cat.includes("맥시") || (dispNum > 160 && dispNum <= 400)) {
    const variants = [
      `${model.displacement}급 ${josa(model.category, "은/는")} 출퇴근과 중장거리 투어를 겸하는 오너가 많아 고속 주행 안정성과 구동계·서스펜션 관리 상태가 시세를 가릅니다. ${secondMerit} 옵션이 잘 유지되어 있으면 시세 상단으로 매입합니다.`,
      `쿼터·미들급 ${model.category}(${model.displacement})는 계절 전환기마다 매입가 변동이 큽니다. ${secondCheck} 점검과 정기 메인터넌스 이력을 투명하게 반영해 가장 유리한 실거래 단가로 당일 송금합니다.`,
    ];
    return variants[h % variants.length];
  }
  if (cat.includes("어드벤처") || cat.includes("투어") || cat.includes("듀얼")) {
    return `장거리 어드벤처·투어링(${model.displacement}) 기종은 임도·투어 주행에 대비한 엔진가드, 스키드플레이트, 알루미늄 탑박스·사이드케이스, 안개등 등 투어링 풀세팅 가치가 큽니다. 주행거리가 다소 높더라도 정기 메인터넌스 이력이 확실하면 좋은 시세를 받으실 수 있습니다.`;
  }
  if (cat.includes("크루저") || cat.includes("아메리칸") || cat.includes("클래식")) {
    return `${model.category}(${model.displacement}) 모델은 외관 크롬·도장 컨디션과 배기 사운드, 합법 구조변경 여부가 중고 시세의 핵심입니다. 차고·지하주차장 실내 보관으로 녹 없이 깔끔하게 유지된 차량과 순정 부품을 함께 보관 중인 차량을 특별 우대합니다.`;
  }
  return `고성능 ${model.category}(${model.displacement}) 바이크는 프레임 직진성, 프론트 포크 오일 누유, 클러치 슬립 여부, 전자장비 경고등 유무를 정비 엔지니어가 정밀 점검합니다. 카울 순정 상태와 합법 튜닝 파츠의 완성도를 투명하게 인정해 최고가로 당일 정산합니다.`;
}

function buildModelFaqs(model: BikeModel): FaqItem[] {
  const checkStr = model.checkPoints.slice(0, 2).join(", ");
  const meritStr = model.meritPoints.slice(0, 2).join(", ");
  const disp = model.displacement;
  const h1 = hashString(`${model.slug}:faq1`);
  const h2 = hashString(`${model.slug}:faq2`);
  const h3 = hashString(`${model.slug}:faq3`);
  const h4 = hashString(`${model.slug}:faq4`);

  const q1Pool: FaqItem[] = [
    {
      question: `${model.name} 현재 중고 매입 시세는 대략 어느 정도 형성되어 있나요?`,
      answer: `${model.name}(${disp})의 최근 실거래 평균 매입 범위는 ${model.priceRange} 수준입니다. 연식과 주행거리, 무사고 여부, 그리고 ${meritStr} 같은 옵션 장착 상태에 따라 정확한 최고 예상가를 5분 내 무료로 안내해 드립니다.`,
    },
    {
      question: `${model.name} 실차 감정 시 가장 중요하게 보는 체크포인트와 가산 요인은 무엇인가요?`,
      answer: `현장에서는 주로 ${checkStr} 등 핵심 주행 컨디션을 투명하게 점검합니다. 반대로 ${meritStr} 등이 갖춰져 있으면 일반 시세보다 높은 우대 매입가로 가산 평가해 드립니다.`,
    },
    {
      question: `${model.brand} ${model.name} 연식이 오래됐거나 주행거리가 많아도 시세가 나오나요?`,
      answer: `네, ${model.name} 실거래 범위(${model.priceRange})를 기준으로 고주행·구형 연식 차량도 ${checkStr} 상태에 맞춰 정직한 매입가를 책정합니다. 폐차 전 무료 견적을 먼저 비교해 보세요.`,
    },
  ];

  const q2Pool: FaqItem[] = [
    {
      question: `시동이 안 걸리거나 장기 방치된 ${model.name}도 전국 무료 출장 매입이 되나요?`,
      answer: `네, 가능합니다. 배터리 방전·엔진 미점화·카울 슬립 흔적이 있는 ${model.name} 차량도 미리 수리하실 필요 없이 그대로 문의하시면 전국 어디든 유압 리프트 특장차가 출장비 0원으로 방문해 당일 매입합니다.`,
    },
    {
      question: `지하주차장에 몇 달 세워둔 ${model.name} 배터리가 방전됐는데 출장비가 드나요?`,
      answer: `출장비나 견인비는 일절 받지 않습니다. ${model.name} 시동이 꺼져 있거나 타이어 바람이 빠진 상태라도 직영 유압 리프트 차량이 직접 방문해 안전하게 무상 상차 후 현장에서 즉시 정산합니다.`,
    },
    {
      question: `제꿍이나 슬립으로 카울에 흠집이 있는 ${model.name}도 당일 정리할 수 있나요?`,
      answer: `물론입니다. 외관 스크래치나 파손 이력이 있는 ${model.name}도 사전에 사진으로 알려주시면 프레임·엔진 컨디션에 맞춰 투명하게 최고가를 산출해 당일 방문 매입합니다.`,
    },
  ];

  const q3Pool: FaqItem[] = [
    {
      question: `${model.name} 튜닝 파츠나 구조변경 머플러가 장착되어 있어도 감가 없이 매입되나요?`,
      answer: `적법하게 구조변경이 완료된 머플러나 정품 탑박스·블랙박스·열선 등 선호도가 높은 옵션은 오히려 시세 가산 요인입니다. 순정 파츠를 함께 보관하고 계시다면 더욱 유리한 조건으로 매입해 드립니다.`,
    },
    {
      question: `${model.name}에 장착한 탑박스·거치대·튜닝 부품을 떼지 않고 팔아도 되나요?`,
      answer: `네, ${meritStr} 등 실용·선호 파츠가 장착된 상태 그대로 판매하시면 부품 탈거 공임을 아끼면서 매입 시세에 추가 가산까지 받으실 수 있습니다.`,
    },
  ];

  const q4Pool: FaqItem[] = [
    {
      question: `${model.name} 매입 대금 입금 시점과 폐지·명의이전 서류 처리는 어떻게 진행되나요?`,
      answer: `실차 확인 후 합의된 금액은 ${model.name} 차량을 트럭에 싣기 전에 고객님 계좌로 100% 전액 먼저 송금합니다. 번호판 폐지가 완료된 경우 폐지증명서·신분증 사본·양도증명서만 준비하시면 되며, 미폐지 차량도 24~48시간 내 관할 구청 폐지·이전을 무료 대행합니다. (할부·리스 완납 차량 한함)`,
    },
    {
      question: `${model.name} 현장 거래 시 잔금을 나중에 주거나 가격을 깎지는 않나요?`,
      answer: `사전 고지된 차량 상태와 일치하면 현장에서 부당 감가를 하지 않습니다. 바이크 상차 전에 차주님 통장으로 100% 전액 일시불 송금과 모바일 계약 확인서 발송을 먼저 완료한 뒤 인수합니다.`,
    },
  ];

  return [
    q1Pool[h1 % q1Pool.length],
    q2Pool[h2 % q2Pool.length],
    q3Pool[h3 % q3Pool.length],
    q4Pool[h4 % q4Pool.length],
  ];
}

export function getModelRelatedCases(model: BikeModel, limit = 3): PurchaseCase[] {
  const seed = hashString(model.slug);
  const nameTokens = model.name
    .toLowerCase()
    .replace(/[^a-z0-9가-힣\s]/g, " ")
    .split(/\s+/)
    .filter((t) => t.length >= 2);

  const scored = RAW_PURCHASE_CASES.map((c, idx) => {
    let score = 0;
    const cModel = c.model.toLowerCase();
    const cBrand = c.brand.toLowerCase();
    if (nameTokens.some((t) => cModel.includes(t) && t !== model.brand.toLowerCase())) {
      score += 120;
    }
    if (cBrand === model.brand.toLowerCase()) {
      score += 50;
    }
    if (c.category && model.category.includes(c.category)) {
      score += 25;
    }
    const tie = ((seed + idx * 19) % 89) / 100;
    return { item: c, score: score + tie };
  });

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, limit).map((s) => s.item);
}

/**
 * 모델 페이지 하단 출장 권역 12개 추출 (전국 60개 복붙 대신 슬림 거점 + 전체 허브 링크)
 */
export function getModelDispatchRegions(
  model: BikeModel,
  table60: Region[],
  limit = 12
): Region[] {
  const seed = hashString(model.slug);
  const coreSlugs = ["seoul", "incheon", "suwon", "busan", "daegu", "daejeon", "gwangju", "ulsan"];
  const result: Region[] = [];
  const seen = new Set<string>();

  // 핵심 4개 광역 거점 (모델 해시로 시작점 분산)
  for (let i = 0; i < 4; i++) {
    const slug = coreSlugs[(seed + i) % coreSlugs.length];
    const found = table60.find((r) => r.slug === slug);
    if (found && !seen.has(found.slug)) {
      seen.add(found.slug);
      result.push(found);
    }
  }

  // 나머지 8개는 전국 거점에서 모델별 고유 오프셋으로 분산 추출
  const rest = table60.filter((r) => !seen.has(r.slug));
  const step = 3;
  let cursor = seed % Math.max(rest.length, 1);
  while (result.length < limit && rest.length > 0 && seen.size < table60.length) {
    const item = rest[cursor % rest.length];
    if (!seen.has(item.slug)) {
      seen.add(item.slug);
      result.push(item);
    }
    cursor += step;
  }

  return result;
}

export function buildUniqueModelContent(model: BikeModel): UniqueModelBundle {
  const conditionTiers = buildConditionTiers(model);
  const matchedCases = getModelRelatedCases(model, 3);

  const valuationHeadlines = [
    `${model.name} 실차 감정 기준 및 중고 시세 형성 분석`,
    `${model.name}(${model.displacement}) 컨디션별 예상 매입가 & 우대 전략`,
    `${model.brand} ${model.name} 최고가 매각을 위한 핵심 체크 가이드`,
    `${model.name} 중고 거래 시 감가 없이 제값 받는 실전 포인트`,
  ];

  const bannerHeadlines = [
    `${model.name} 중고 매입, 상차 전 100% 선입금 확인 후 인수`,
    `${model.name} 전국 무료 출장 — 현장 감가 없이 전액 즉시 송금`,
    `약속된 ${model.name} 매입 시세 그대로, 통장 입금 먼저 확인하세요`,
  ];

  const bannerBodies = [
    `사전 사진 견적과 상태가 일치하면 현장에서 가격을 깎지 않습니다. 전국 어디든 방문해 ${model.name} 실차 확인 직후 고객님 계좌로 100% 전액 송금을 먼저 완료한 뒤 상차합니다.`,
    `${model.brand} ${model.name} 처분 시 흔한 현장 말바꾸기와 입금 지연을 원천 차단합니다. 바이크를 화물차에 싣기 전 통장 전액 입금과 모바일 계약서 발송을 먼저 끝내드립니다.`,
    `집 앞이나 직장 주차장에서 15분 만에 끝나는 투명한 ${model.name} 직영 매입! 출장비·상차비 0원은 물론 관할 구청 폐지·이전 서류까지 무료로 대행합니다.`,
  ];

  return {
    valuationHeadline: valuationHeadlines[hashString(`${model.slug}:vh`) % valuationHeadlines.length],
    valuationParagraphs: [getBrandInsight(model), getCategoryInsight(model)],
    conditionTiers,
    bannerHeadline: bannerHeadlines[hashString(`${model.slug}:bh`) % bannerHeadlines.length],
    bannerBody: bannerBodies[hashString(`${model.slug}:bb`) % bannerBodies.length],
    matchedCases,
    faqs: buildModelFaqs(model),
  };
}
