#!/usr/bin/env node
/**
 * Automated Daily Magazine Generator for NextBike (v2 — Strict Zero-Duplicate)
 * - Generates high-quality, policy-compliant Korean SEO articles into src/data/magazineAuto.ts
 * - Covers 183 official KR ICE models + 12 brands + 24 regions + 20 practical guides (239 unique topics)
 * - Strictly prevents duplicate slugs, duplicate titles, or repeating already-published topics
 * - Strictly blocks forbidden brands/policies (SYM, KYMCO, Zontes, EV bikes, seized/flooded bikes, lease succession)
 */

import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, "../..");
const SRC_DATA = path.join(ROOT, "src", "data");
const AUTO_FILE = path.join(SRC_DATA, "magazineAuto.ts");

const FORBIDDEN_PATTERN =
  /압류|침수|\bsym\b|킴코|kymco|존테스|zontes|조이맥스|크루심|다운타운|전기\s*오토바이|전기\s*스쿠터|전기\s*바이크|리스\s*승계|할부\s*승계|대납\s*매입/i;

function getKstTodayString(base = new Date()) {
  return new Date(base.getTime() + 9 * 60 * 60 * 1000).toISOString().slice(0, 10);
}

function addDays(dateStr, days) {
  const [y, m, d] = dateStr.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + days));
  return dt.toISOString().slice(0, 10);
}

function normalizeTitle(title) {
  return String(title || "")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}

function extractBaseKeyFromSlug(slug) {
  if (!slug) return null;
  let m = slug.match(/^auto-brand-(.+?)-\d{6,8}(?:-\d+)?$/);
  if (m) return `brand:${m[1]}`;
  m = slug.match(/^auto-region-(.+?)-\d{6,8}(?:-\d+)?$/);
  if (m) return `region:${m[1]}`;
  m = slug.match(/^auto-guide-(.+?)-\d{6,8}(?:-\d+)?$/);
  if (m) return `policy:${m[1]}`;
  m = slug.match(/^auto-(.+?)-buying-guide-\d{4,8}(?:-\d+)?$/);
  if (m) return `model:${m[1]}`;
  return null;
}

function loadExistingInventory() {
  const files = [
    "magazine.ts",
    "magazineOctober.ts",
    "magazineBattery.ts",
    "magazineNovember.ts",
    "magazineAuto.ts",
  ];
  const existingSlugs = new Set();
  const existingDates = new Set();
  const existingTitles = new Set();
  const usedBaseKeys = new Set();

  for (const f of files) {
    const p = path.join(SRC_DATA, f);
    if (!fs.existsSync(p)) continue;
    const text = fs.readFileSync(p, "utf8");
    for (const m of text.matchAll(/["']?slug["']?\s*:\s*"([^"]+)"/g)) {
      existingSlugs.add(m[1]);
      const baseKey = extractBaseKeyFromSlug(m[1]);
      if (baseKey) usedBaseKeys.add(baseKey);
    }
    for (const m of text.matchAll(/["']?publishDate["']?\s*:\s*"(\d{4}-\d{2}-\d{2})"/g)) {
      existingDates.add(m[1]);
    }
    // Collect top-level article titles (4-space or 2-space indent, excluding nested callout titles)
    for (const m of text.matchAll(/^ {2,4}["']?title["']?\s*:\s*"([^"]+)"/gm)) {
      existingTitles.add(normalizeTitle(m[1]));
    }
  }

  let autoArticles = [];
  if (fs.existsSync(AUTO_FILE)) {
    const autoText = fs.readFileSync(AUTO_FILE, "utf8");
    const match = autoText.match(/export const MAGAZINE_ARTICLES_AUTO: MagazineArticle\[\] = (\[[\s\S]*\]);/);
    if (match) {
      autoArticles = JSON.parse(match[1]);
      for (const a of autoArticles) {
        if (a.title) existingTitles.add(normalizeTitle(a.title));
        const baseKey = extractBaseKeyFromSlug(a.slug);
        if (baseKey) usedBaseKeys.add(baseKey);
      }
    }
  }

  return { existingSlugs, existingDates, existingTitles, usedBaseKeys, autoArticles };
}

function loadBikeModels() {
  const text = fs.readFileSync(path.join(SRC_DATA, "models.ts"), "utf8");
  const match = text.match(/export const BIKE_MODELS: BikeModel\[\] = (\[[\s\S]*?\n\]);/);
  if (!match) throw new Error("Failed to parse BIKE_MODELS from src/data/models.ts");
  return vm.runInNewContext(match[1]);
}

function getSeasonLabel(dateStr) {
  const month = Number(dateStr.slice(5, 7));
  if (month >= 3 && month <= 5) return "봄 시즌 라이딩 성수기";
  if (month >= 6 && month <= 8) return "여름철 장마·투어 시즌";
  if (month >= 9 && month <= 11) return "가을·초겨울 시즌오프";
  return "겨울철 비수기 및 방전 집중기";
}

// 24 unique regional coverage topics (each published at most once)
const REGION_TOPICS = [
  {
    key: "seoul-metro",
    regionLabel: "서울 전 자치구(강남·송파·마포·영등포·서초)",
    slugPart: "seoul-direct-lift-pickup",
    summary: "지하주차장 방전 스쿠터부터 대형 수입 바이크까지 서울 전역 40분 내 무상 리프트 방문",
  },
  {
    key: "gyeonggi-south",
    regionLabel: "경기 남부권(수원·성남·분당·용인·화성·평택)",
    slugPart: "gyeonggi-south-bike-buying",
    summary: "판교·광교·동탄 대단지 아파트 및 상가 주차장 당일 무료 출장 감정",
  },
  {
    key: "incheon-siheung",
    regionLabel: "인천·시흥·안산·부천·김포 서부권",
    slugPart: "incheon-west-coast-buying",
    summary: "시흥 본사 직영 거점 20~30분 즉시 출동 및 해안가 산화 차량 공정 감정",
  },
  {
    key: "chungcheong-daejeon",
    regionLabel: "충청도(충북·충남·대전·세종·천안·청주·아산)",
    slugPart: "chungcheong-daejeon-sejong-buying",
    summary: "충청권 고속도로 직결 배차망을 통한 당일 방문 및 상차 전 100% 선입금",
  },
  {
    key: "yeongnam-busan",
    regionLabel: "영남권(부산·대구·울산·창원·포항·구미·김해)",
    slugPart: "yeongnam-busan-daegu-buying",
    summary: "부산 해안·대구 공단·창원 전역 당일 특장 리프트 트럭 무료 방문 매입",
  },
  {
    key: "honam-gangwon",
    regionLabel: "호남·강원권(광주·전주·순천·여수·원주·춘천·강릉)",
    slugPart: "honam-gangwon-nationwide-buying",
    summary: "지방권 출장비 0원 약속 및 당일 원스톱 명의이전·사용폐지 무료 대행",
  },
  {
    key: "seoul-southeast",
    regionLabel: "서울 동남권(강남·서초·송파·강동구)",
    slugPart: "seoul-gangnam-seocho-songpa-buying",
    summary: "강남·잠실·문정·천호 오피스텔 및 아파트 지하주차장 30분대 특장차 방문",
  },
  {
    key: "seoul-southwest",
    regionLabel: "서울 서남권(마포·영등포·강서·양천·구로·관악·동작구)",
    slugPart: "seoul-mapo-yeongdeungpo-gangseo-buying",
    summary: "여의도·합정·마곡·신림·사당 밀집 주거지 출퇴근·배달 스쿠터 및 수입 바이크 당일 현금 매입",
  },
  {
    key: "seoul-northeast",
    regionLabel: "서울 동북권(노원·도봉·강북·성북·중랑·동대문구)",
    slugPart: "seoul-nowon-dobong-gangbuk-seongbuk-buying",
    summary: "상계·창동·미아·장안동 대단지 및 골목 주차장 1톤 저상 리프트 무료 출장",
  },
  {
    key: "seoul-central",
    regionLabel: "서울 도심권(종로·중구·용산·성동·광진·서대문·은평구)",
    slugPart: "seoul-jongno-yongsan-seongdong-gwangjin-buying",
    summary: "성수·이태원·건대·신촌·연신내 클래식 스쿠터·투어러·상업용 바이크 즉시 방문 감정",
  },
  {
    key: "gyeonggi-northwest",
    regionLabel: "경기 북서부(고양·일산·파주·김포·부천)",
    slugPart: "gyeonggi-north-goyang-ilsan-paju-buying",
    summary: "일산 라페스타·운정·풍무·구래·상동 신도시 단지 무료 방문 및 당일 완결",
  },
  {
    key: "gyeonggi-northeast",
    regionLabel: "경기 동북부(의정부·남양주·구리·하남·양주·포천)",
    slugPart: "gyeonggi-northeast-uijeongbu-namyangju-guri-buying",
    summary: "다산·미사·별내·옥정 신도시 및 외곽 투어 거점 출장비 0원 직영 배차",
  },
  {
    key: "gyeonggi-suwon-hwaseong",
    regionLabel: "수원·용인·화성(동탄·봉담·향남·병점·영통·인계)",
    slugPart: "gyeonggi-suwon-yongin-hwaseong-dongtan-buying",
    summary: "수원·용인 수지·기흥·화성 전역 30~40분대 신속 출동 및 상차 전 전액 송금",
  },
  {
    key: "gyeonggi-seongnam-anyang",
    regionLabel: "성남·분당·판교·안양·군포·과천·의왕·광명",
    slugPart: "gyeonggi-seongnam-bundang-anyang-gunpo-buying",
    summary: "판교 테크노밸리·서현·야탑·평촌·산본 직장인 출퇴근 바이크 점심·퇴근 시간대 맞춤 방문",
  },
  {
    key: "gyeonggi-pyeongtaek-icheon",
    regionLabel: "평택·고덕·안중·오산·안성·이천·여주·광주",
    slugPart: "gyeonggi-pyeongtaek-osan-anseong-icheon-buying",
    summary: "경기 남동부 산업단지·신도시 거주 라이더 전용 당일 무상 리프트 출장 매입",
  },
  {
    key: "incheon-detail",
    regionLabel: "인천 전 지역(송도·청라·검단·부평·구월·논현·영종)",
    slugPart: "incheon-songdo-cheongna-bupyeong-guwol-buying",
    summary: "시흥 직영 센터 인접 최단거리 배차망으로 인천 전역 20~30분대 현장 감정",
  },
  {
    key: "chungnam-detail",
    regionLabel: "충남 핵심 거점(천안 두정·불당·아산·당진·서산·홍성)",
    slugPart: "chungnam-cheonan-asan-dangjin-seosan-buying",
    summary: "천안·아산 생활권 및 충남 서해안 전 지역 경부·서해안 고속도로 직결 당일 배차",
  },
  {
    key: "chungbuk-detail",
    regionLabel: "충북·대전·세종(청주·충주·제천·유성·둔산·나성)",
    slugPart: "chungbuk-cheongju-daejeon-sejong-buying",
    summary: "대전·세종·청주 도심 및 대학가·산단 오토바이 출장비 0원 최고가 매입",
  },
  {
    key: "busan-detail",
    regionLabel: "부산 전 자치구(해운대·서면·동래·사상·강서·남구·기장)",
    slugPart: "busan-haeundae-seomyeon-sasang-buying",
    summary: "부산 전역 대형 투어러·스쿠터 당일 무료 방문 및 해풍 부식 차량 공정 평가",
  },
  {
    key: "daegu-gyeongbuk",
    regionLabel: "대구·경북(수성·달서·구미·포항·경산·경주·안동)",
    slugPart: "daegu-gyeongbuk-gumi-pohang-gyeongju-buying",
    summary: "대구 전역 및 포항 양덕·구미 공단·경산 대학가 당일 리프트 특장차 방문",
  },
  {
    key: "gyeongnam-detail",
    regionLabel: "경남권(창원·마산·진해·김해·양산·진주·거제·통영)",
    slugPart: "gyeongnam-changwon-gimhae-yangsan-jinju-buying",
    summary: "경남 주요 도시 및 외곽 주거지 출장비 없이 당일 현금 정산·서류 무료 대행",
  },
  {
    key: "ulsan-detail",
    regionLabel: "울산 전 지역(남구·중구·북구·동구·울주군)",
    slugPart: "ulsan-namgu-bukgu-ulju-buying",
    summary: "울산 산업단지 출퇴근 바이크 및 대배기량 레저 바이크 당일 직영 출장 매입",
  },
  {
    key: "honam-detail",
    regionLabel: "광주·전북·전남(상무·수완·전주·익산·군산·순천·여수·목포)",
    slugPart: "gwangju-jeonbuk-jeonnam-buying",
    summary: "호남권 전역 추가 운송비 없는 무료 배차와 상차 전 100% 선입금 안전거래",
  },
  {
    key: "gangwon-jeju",
    regionLabel: "강원·제주권(원주·춘천·강릉·속초·동해·제주)",
    slugPart: "gangwon-wonju-chuncheon-gangneung-buying",
    summary: "강원 영서·영동 투어 거점 및 원거리 지역도 투명 확정 견적으로 당일 매입",
  },
];

// 12 unique official KR ICE brand guides (each published at most once)
const BRAND_GUIDE_TOPICS = [
  {
    key: "harley-lineup",
    brandName: "할리데이비슨",
    slugPart: "harley-davidson-full-lineup-guide",
    modelsSummary: "팻보이 114/117, 브레이크아웃, 로우라이더 S/ST, 로드글라이드, 스트리트글라이드, 팬아메리카 1250, 스포스터 S/나이트스터, CVO",
    point: "지킬앤하이드·반스앤하인즈 등 구조변경 완료 배기와 정품 투어팩·크롬/블랙 파츠 가치를 전액 합산",
  },
  {
    key: "bmw-motorrad",
    brandName: "BMW 모토라드",
    slugPart: "bmw-motorrad-tourer-sports-guide",
    modelsSummary: "R1300GS·R1250GS 어드벤처, R1250RT, F900GS/R/XR, S1000RR/R/XR, M1000RR, K1600GTL, R18, R12 nineT, C400GT",
    point: "정품 알루미늄 3박스·바리오 케이스·전자 서스펜션(ESA)·아크라포빅 순정/구변 파츠 및 정기 점검 이력 우대",
  },
  {
    key: "honda-kr",
    brandName: "혼다 코리아",
    slugPart: "honda-scooter-tourer-guide",
    modelsSummary: "PCX125, 포르자350/750, ADV350, X-ADV, 슈퍼커브 110/C125, CT125 헌터커브, 레블 500/1100, CBR650R/600RR, CB750 호넷, 트랜잘프750",
    point: "E-클러치·DCT 자동변속 모델과 배달·통근 저적산 차량, 순정 스마트키 2개 완비 매물 최고가 반영",
  },
  {
    key: "yamaha-ysk",
    brandName: "야마하",
    slugPart: "yamaha-nmax-xmax-r-series-guide",
    modelsSummary: "NMAX125/155, XMAX300, TMAX560, YZF-R3/R7/R9, MT-03/07/09, XSR900 GP, 테네레700, 트레이서9 GT+",
    point: "CP2/CP3 엔진 특유의 관리 상태와 테크맥스·SP 트림 올린즈/브렘보 사양 프리미엄 전액 인정",
  },
  {
    key: "kawasaki-kr",
    brandName: "가와사키",
    slugPart: "kawasaki-ninja-z-versys-guide",
    modelsSummary: "닌자 ZX-4RR, ZX-6R, ZX-10R, 닌자400/500/650/1000SX, Z900RS, Z H2, 버시스 650/1000 SE, 발칸 S 650",
    point: "KRT 에디션·Z900RS 레트로 인기 컬러 및 KQS 퀵시프터·순정 패니어 투어링 세팅 가산",
  },
  {
    key: "suzuki-re",
    brandName: "스즈키 · 로얄엔필드",
    slugPart: "suzuki-royalenfield-buying-guide",
    modelsSummary: "스즈키 하야부사, GSX-8R/8S, GSX-R1000R/125, 브이스트롬 800DE/650/250SX, SV650, 로얄엔필드 슈퍼메테오650, 샷건650, 베어650, 히말라얀450, 게릴라450, 클래식350",
    point: "내구성이 검증된 V트윈·직렬 4기통·클래식 단기통까지 순정 보존 상태와 소모품 잔존가 정직 감정",
  },
  {
    key: "ducati-kr",
    brandName: "두카티",
    slugPart: "ducati-panigale-multistrada-guide",
    modelsSummary: "파니갈레 V2/V4, 스트리트파이터 V2/V4, 멀티스트라다 V4/V4S, 디아벨 V4, 몬스터, 하이퍼모타드, 스크램블러 아이콘",
    point: "데스모 서비스(밸브 클리어런스) 점검 이력, 떼르미뇨니·아크라포빅 구변 배기, 두카티 퍼포먼스 카본 파츠 우대",
  },
  {
    key: "triumph-kr",
    brandName: "트라이엄프",
    slugPart: "triumph-bonneville-tiger-guide",
    modelsSummary: "본네빌 T100/T120, 본네빌 바버, 스피드트윈 900/1200, 스크램블러 1200, 타이거 900/1200, 스트리트 트리플 765 RS, 트라이던트 660, 로켓3",
    point: "모던 클래식 크롬·탱크 도장 보존 상태와 트라이엄프 순정 가죽 새들백·바엔드 미러 등 액세서리 전액 평가",
  },
  {
    key: "vespa-piaggio",
    brandName: "베스파 · 피아지오",
    slugPart: "vespa-primavera-gts-guide",
    modelsSummary: "베스파 프리마베라 125, 스프린트 125/S, GTS 300 슈퍼스포츠/슈퍼테크, GTV 300, LX 125, 피아지오 메들리 125, 비버리 400",
    point: "모노코크 스틸 바디 무사고·무도색 상태와 순정 롱스크린·크롬 범퍼·정품 탑박스 패키지 가산",
  },
  {
    key: "ktm-husqvarna",
    brandName: "KTM · 허스크바나",
    slugPart: "ktm-husqvarna-duke-adventure-guide",
    modelsSummary: "KTM 390 듀크, 790/890 듀크, 1290/1390 슈퍼듀크 R, 390/890 어드벤처, RC390, 허스크바나 스바르트필렌 401/801, 비트필렌 401",
    point: "테크팩(퀵시프터+·트랙모드) 활성화 여부, 파워파츠 시트/가드류, WP 서스펜션 누유 없는 정상 컨디션 우대",
  },
  {
    key: "aprilia-motoguzzi",
    brandName: "아프릴리아 · 모토구찌",
    slugPart: "aprilia-motoguzzi-italian-guide",
    modelsSummary: "아프릴리아 RS660, 투오노 660, RSV4, 투아렉 660, SR GT 125/200, 모토구찌 V7 스톤, V85 TT, V100 만델로",
    point: "이탈리안 스포츠·클래식 특화 전자장비(APRC) 정상 작동 여부와 순정 카울 보존 상태 정밀 감정",
  },
  {
    key: "krmotors-dna",
    brandName: "KR모터스 · DNA모터스",
    slugPart: "krmotors-dna-domestic-guide",
    modelsSummary: "KR모터스 아퀼라 125S/300S, 미라쥬 250, DD110, DNA모터스 UHR125, Q3, 씨티베스트 115, VX125",
    point: "국산 가솔린 내연기관 커뮤터·아메리칸 크루저 전 기종 실거래 데이터 기반 당일 현금 매입",
  },
];

// 20 unique practical/policy/maintenance SEO guides (each published at most once)
const POLICY_DOC_TOPICS = [
  {
    key: "personal-transfer-lease-payoff",
    slugPart: "payoff-and-personal-transfer-checklist",
    title: "리스·할부 완납 차량 및 개인 명의이전 완료 오토바이 매입 필수 서류 총정리",
    subtitle: "잔여 금융 완납 후 깔끔한 소유권 정리와 상차 전 100% 선입금 매각 절차",
    excerpt: "금융사 할부나 리스가 걸려 있던 바이크를 처분할 때 완납 및 저당 해지 후 구청 사용폐지 또는 개인 명의이전을 완료한 상태에서 안전하게 당일 매입받는 서류 체크리스트를 안내합니다.",
    category: "서류·행정",
    tags: ["오토바이매입", "리스완납오토바이", "개인명의이전", "이륜차폐지서류", "당일선입금"],
    heading1: "1. 매입 가능 서류 상태: 완납 후 폐지 또는 개인 명의이전 완료",
    body1: [
      "넥스트바이크는 투명하고 합법적인 권리 관계 보장을 위해 리스·할부 등 금융 잔여금이 모두 상환되어 관할 관공서에서 사용폐지가 완료되었거나, 판매자 개인 명의로 정상 이전 등록된 차량만을 매입합니다.",
      "금융사 완납 증명 또는 저당권 말소가 끝난 상태에서 사용폐지증명서 원본(또는 미폐지 시 신분증·사용신고필증·위임 절차 안내)을 갖추시면 현장에서 지체 없이 매입 계약 확인서를 체결합니다.",
    ],
    heading2: "2. 상차 전 100% 실시간 계좌 송금 & 24시간 내 행정 종결",
    body2: [
      "실차 검수 후 합의된 매입 대금은 화물차 상차 전에 판매자 본인 계좌로 100% 전액 먼저 이체합니다.",
      "구청에 직접 갈 시간이 없으신 경우에도 당일 무료 행정 대행으로 번호판 반납 및 폐지·이전 완료 사진을 영업일 기준 24시간 내 전송해 드립니다.",
    ],
  },
  {
    key: "tuning-appraisal-defense",
    slugPart: "legal-exhaust-tuning-appraisal-defense",
    title: "구조변경 완료 사제 머플러·알루미늄 탑박스·블랙박스 장착 바이크 제값 받는 감정 기준",
    subtitle: "순정 부품 보관 여부에 따른 가산 평가와 부당 감가 예방법",
    excerpt: "아크라포빅·요시무라 등 합법 구조변경이 끝난 머플러와 투어링 3박스, 열선그립, 안개등을 장착한 오토바이를 매각할 때 옵션 가치를 최대한 인정받는 노하우를 정리합니다.",
    category: "매입 꿀팁",
    tags: ["오토바이튜닝가산", "구변머플러매입", "중고바이크시세", "탑박스옵션", "부당감가제로"],
    heading1: "1. 구조변경(구변) 서류가 살아있는 인증 머플러 가산점",
    body1: [
      "소음 측정과 도면 심사를 통과해 구조변경 이력이 전산 등록된 아크라포빅·요시무라·SC프로젝트·지킬앤하이드 등 정품 배기는 중고 매물 선호도를 크게 높입니다.",
      "구변 미완료 배기나 순정 머플러를 함께 보관 중이신 경우에도 사전에 알려주시면 원상복구 비용이나 부품 가치를 정직하게 산정해 드립니다.",
    ],
    heading2: "2. 투어링·출퇴근 실용 파츠 탈거 없이 일괄 정산",
    body2: [
      "알루미늄 3박스, 정품 롱윈드스크린, 2채널 블랙박스, 휴대폰 무선충전 거치대 등은 차주님이 따로 떼어 파실 필요 없이 실차 상태에서 잔존가치를 더해 일괄 매입가로 반영합니다.",
    ],
  },
  {
    key: "no-key-or-dead-battery-pickup",
    slugPart: "discharged-battery-underground-lift-pickup",
    title: "지하주차장 장기 방치·배터리 방전·시동 불능 오토바이 수리 없이 그대로 매각하는 법",
    subtitle: "견인비·출장비 0원 유압 리프트 특장차 방문 및 현장 원스톱 인양",
    excerpt: "수개월간 운행하지 않아 배터리가 방전되거나 타이어 공기가 빠진 오토바이를 센터에 돈 들여 고치지 않고 있는 그대로 당일 최고가 현금화하는 방법을 안내합니다.",
    category: "정비·관리",
    tags: ["방치오토바이매입", "배터리방전처분", "시동불능바이크", "무료리프트출장", "당일선입금"],
    heading1: "1. 매각 직전 수리 비용보다 '현 상태 매입'이 유리한 이유",
    body1: [
      "방치된 오토바이를 사설 정비소로 견인해 배터리 교환, 연료라인 세척, 오일 교체를 진행하면 기본 수십만 원의 소매 수리비가 발생합니다.",
      "넥스트바이크는 자체 정비 인프라를 통해 도매 원가로 경정비를 처리하므로, 수리 없이 현재 상태 그대로 내놓으시는 편이 고객님 실수령액 면에서 훨씬 유리합니다.",
    ],
    heading2: "2. 지하 3~4층도 안전하게 진입하는 저상 유압 리프트 트럭",
    body2: [
      "아파트 지하주차장 높이 제한에 맞춰 진입하는 전용 리프트 트럭과 이동식 에어 컴프레서를 상시 구비하여, 시동이 걸리지 않아도 차주님과 함께 힘들이지 않고 10분 내 안전 상차를 완료합니다.",
    ],
  },
  {
    key: "winter-offseason-price-defense",
    slugPart: "winter-offseason-price-defense-strategy",
    title: "겨울철 비수기 오토바이 시세 하락 전 최고가 매각 타이밍과 연식 변경 대비 전략",
    subtitle: "연말·연초 연식 감가와 배터리 방전 손실을 동시에 막는 실전 정리 가이드",
    excerpt: "겨울철 운행이 줄어드는 시기에 오토바이를 세워두면 보험료·연식 하락·배터리 방전이 한꺼번에 겹칩니다. 비수기에도 시세 손실을 최소화해 최고가로 처분하는 기준을 정리합니다.",
    category: "중고 시세",
    tags: ["겨울철오토바이매입", "중고오토바이시세", "연식감가방어", "시즌오프처분", "당일선입금"],
    heading1: "1. 겨울철 방치 시 발생하는 3가지 숨은 비용",
    body1: [
      "기온이 영하로 내려가는 12월~2월에 야외나 지하주차장에 장기간 세워두면 배터리 완전 방전, 타이어 경화, 연료 수분 유입이 빠르게 진행됩니다.",
      "여기에 해가 바뀌면서 발생하는 연식 감가와 매달 나가는 이륜차 책임보험료까지 합산하면, 다음 시즌 기변 예정이라면 방치 전 시세가 살아있을 때 정리하는 것이 유리합니다.",
    ],
    heading2: "2. 비수기에도 직영 도매 수출·재유통망으로 시세 방어",
    body2: [
      "일반 소매 매장은 겨울철 재고 부담 때문에 매입가를 크게 낮추지만, 넥스트바이크는 사계절 회전되는 전국 직영 유통망을 보유해 겨울철에도 투명한 실거래 기준으로 최고가를 제시합니다.",
    ],
  },
  {
    key: "direct-sale-vs-dealer-buyout",
    slugPart: "direct-sale-vs-dealer-buyout-comparison",
    title: "중고 오토바이 개인 직거래 vs 직영 출장 매입 — 시간·안전·실수령액 현실 비교",
    subtitle: "당근·번개장터 직거래 시 잦은 찔러보기·시승 사고·사후 환불 분쟁 예방법",
    excerpt: "개인 직거래로 몇십만 원 더 받으려다 시승 중 전도 사고나 명의이전 지연, 판매 후 수리비 요구 분쟁을 겪는 사례가 많습니다. 상황별 가장 현명한 매각 선택 기준을 비교합니다.",
    category: "매입 꿀팁",
    tags: ["오토바이직거래주의", "중고오토바이팔기", "직영출장매입", "명의이전분쟁예방", "당일선입금"],
    heading1: "1. 개인 직거래에서 자주 발생하는 3대 리스크",
    body1: [
      "직거래 시 구매 희망자의 시승 중 슬립 사고, 잔금 미지급 및 서류 폐지 지연, 인수 후 며칠 뒤 소모품 트집으로 환불을 요구하는 분쟁이 빈번하게 발생합니다.",
      "또한 시세가 계속 내려가는 동안 2~4주 이상 약속 파기와 네고 문자에 시달리다 결국 더 낮은 금액에 넘기게 되는 경우도 많습니다.",
    ],
    heading2: "2. 직영 출장 매입이 유리한 경우와 투명 계약 원칙",
    body2: [
      "넥스트바이크는 사진 4장 확정 견적 후 당일 방문·상차 전 100% 계좌 선입금·모바일 매입 계약 확인서 교부로 사후 분쟁 걱정 없이 하루 만에 모든 거래를 깔끔하게 종결합니다.",
    ],
  },
  {
    key: "accident-slip-fair-appraisal",
    slugPart: "accident-slip-bike-fair-appraisal-guide",
    title: "카울 깨짐·제자리 꿍·슬립 사고 오토바이 부당 감가 없이 정직하게 매입받는 기준",
    subtitle: "수리비 과다 청구 방지 및 잔존 부품·엔진 가치 공정 산정 원칙",
    excerpt: "단순 제자리 전도(제꿍)나 주행 중 슬립으로 카울 스크래치·레버 휨이 발생한 바이크를 수리하지 않고도 정직한 도매 부품가 기준으로 제값 받고 정리하는 방법을 안내합니다.",
    category: "매입 꿀팁",
    tags: ["사고오토바이매입", "슬립바이크처분", "카울파손매입", "부당감가제로", "당일출장매입"],
    heading1: "1. 제자리 꿍·경미 슬립 vs 중대 차대 손상의 명확한 구분",
    body1: [
      "카울 기스, 브레이크 레버 휨, 사이드미러 파손, 머플러 커버 스크래치 등 외장 손상은 직영 정비 원가 기준으로 최소 실비만 합리적으로 반영합니다.",
      "사전에 파손 부위 사진만 정확히 공유해 주시면 현장에서 불필요한 공포 마케팅이나 과도한 감가 없이 약속된 금액 그대로 정산합니다.",
    ],
    heading2: "2. 사고 직후 정비소 보관 차량도 현장 방문 인수",
    body2: [
      "센터나 공업사에 입고된 상태에서 수리 견적이 과다하게 나와 처분을 결정하신 경우에도, 해당 정비소로 직접 리프트 트럭이 방문해 깔끔하게 인수·정산해 드립니다.",
    ],
  },
  {
    key: "high-mileage-delivery-scooter",
    slugPart: "high-mileage-delivery-scooter-valuation",
    title: "배달·출퇴근 고적산 PCX·NMAX·슈퍼커브 3만~8만km 실거래 매입 평가 기준",
    subtitle: "주행거리가 많아도 엔진·구동계 컨디션이 좋으면 최고가 인정받는 포인트",
    excerpt: "배달 대행이나 장거리 출퇴근으로 적산거리가 3만km, 5만km를 넘긴 혼다 PCX125·야마하 NMAX125·슈퍼커브110의 실제 매입 기준과 우대 옵션을 투명하게 공개합니다.",
    category: "중고 시세",
    tags: ["배달오토바이매입", "고적산스쿠터매입", "PCX125매입", "NMAX125매입", "슈퍼커브매입"],
    heading1: "1. 고적산 스쿠터에서 주행거리보다 중요한 3가지 핵심 요소",
    body1: [
      "배달·통근용 125cc 스쿠터는 단순 계기판 숫자보다 엔진 헤드 잡음 여부, 흰 연기(오일 소모) 유무, 구동계 벨트·무브볼 관리 상태가 시세를 좌우합니다.",
      "정기적으로 엔진오일을 교환하며 관리한 차량이라면 5만km 이상 고적산이라도 활발한 실수요 덕분에 당일 현금 매입이 가능합니다.",
    ],
    heading2: "2. 배달 세팅(자석 거치대·배달통·열선·방한 토시) 일괄 인수",
    body2: [
      "알루미늄 배달통, 슬라이드 짐대, 열선그립, 2채널 블랙박스 등은 따로 떼실 필요 없이 부착된 상태 그대로 현장 인수하며, 상태가 양호한 파츠는 매입가에 추가 반영합니다.",
    ],
  },
  {
    key: "family-proxy-military-disposal",
    slugPart: "family-proxy-military-bike-disposal",
    title: "군입대·유학·장기출장 시 가족(부모님) 대리 오토바이 처분 위임 서류 완벽 가이드",
    subtitle: "차주 부재 시에도 적법하고 안전하게 방치 바이크를 정리하는 절차",
    excerpt: "아들이 군대에 가거나 해외 체류 중이어서 주차장에 세워둔 오토바이를 부모님이나 배우자가 대신 처분해야 할 때 필요한 위임 서류와 비대면 확인 절차를 정리합니다.",
    category: "서류·행정",
    tags: ["군대오토바이처분", "아들오토바이처분", "가족대리매입", "이륜차위임장", "방치차정리"],
    heading1: "1. 차주 본인 부재 시 필요한 가족 대리 매각 서류",
    body1: [
      "소유주 본인과 통화 또는 문자로 매각 의사 확인이 가능하며, 관할 구청 사용폐지 대행 시 필요한 소유주 신분증 사본·위임장·가족관계 확인 서류 안내를 1:1로 도와드립니다.",
      "복잡한 구청 서류 절차를 부모님께서 직접 뛰실 필요 없이 현장에서 알기 쉽게 안내하고 행정 대행까지 무료로 마무리합니다.",
    ],
    heading2: "2. 매각 대금은 소유주 본인 또는 사전 합의 계좌로 안전 송금",
    body2: [
      "차량을 싣기 전 차주 본인(또는 위임 동의된 가족 계좌)으로 전액 입금을 먼저 완료하며, 폐지 완료 증명서 사진까지 문자로 전송해 드려 안심하고 맡기실 수 있습니다.",
    ],
  },
  {
    key: "lost-registration-certificate",
    slugPart: "lost-registration-certificate-disposal-guide",
    title: "이륜차 사용신고필증(등록증) 분실했을 때 재발급 및 당일 폐지·매입 해결 방법",
    subtitle: "서류를 잃어버려도 정부24·관공서 확인으로 당일 매각까지 원스톱 진행",
    excerpt: "오래 타던 오토바이를 팔려는데 이륜차 사용신고필증을 잃어버렸을 때 당황하지 않고 간단하게 재발급받거나 분실 확인 절차로 당일 매입을 진행하는 방법을 안내합니다.",
    category: "서류·행정",
    tags: ["사용신고필증분실", "오토바이등록증재발급", "이륜차폐지서류", "오토바이처분서류", "당일매입"],
    heading1: "1. 사용신고필증 분실 시 가장 빠른 해결 경로 2가지",
    body1: [
      "가까운 시·군·구청 또는 행정복지센터(주민센터)에 신분증만 지참해 방문하시면 5분 만에 이륜차 사용신고필증을 무료 또는 소액 수수료로 즉시 재발급받으실 수 있습니다.",
      "방문이 어려운 경우에도 정부24 온라인 발급 또는 매입 시 사용폐지 대행 절차를 통해 서류 분실 상태에서도 적법하게 정리가 가능합니다.",
    ],
    heading2: "2. 번호판 분실·봉인 훼손이 동반된 경우 사전 고지 요령",
    body2: [
      "번호판 자체가 분실되었거나 봉인이 훼손된 경우에는 관할 경찰서 분실신고 접수증이 필요할 수 있으므로, 상담 시 미리 알려주시면 가장 빠른 처리 순서를 안내해 드립니다.",
    ],
  },
  {
    key: "engine-noise-oil-leak-checklist",
    slugPart: "engine-noise-oil-leak-appraisal-checklist",
    title: "오토바이 엔진 잡음·프론트 쇼바 누유·타이어 마모 시 수리 vs 그대로 매각 손익 비교",
    subtitle: "매각 전 불필요한 정비비 지출을 막는 직영 엔지니어의 현실 조언",
    excerpt: "오토바이를 팔기 전에 타이어를 새로 갈거나 쇼바 오버홀, 엔진오일 교환을 하고 파는 게 이득일까? 실제 중고 매입 현장의 감가 폭과 수리비를 정확히 비교해 드립니다.",
    category: "정비·관리",
    tags: ["오토바이쇼바누유", "오토바이감가기준", "타이어교체매각", "엔진점검", "중고바이크시세"],
    heading1: "1. 팔기 직전 소모품 교체는 대부분 손해인 이유",
    body1: [
      "타이어 앞뒤 교체나 프론트 포크 리데나(오일씰) 수리에 소매 센터에서 30~50만 원을 지출하더라도, 중고 매입가는 그 수리비만큼 그대로 올라가지 않는 경우가 대부분입니다.",
      "직영 정비팀은 도매 부품가로 훨씬 저렴하게 정비할 수 있기 때문에, 소모품이 닳았거나 미세 누유가 있더라도 수리 없이 현재 상태 그대로 매각하시는 것이 실수령액 면에서 유리합니다.",
    ],
    heading2: "2. 매각 전 돈 들이지 않고 시세를 올리는 2가지 습관",
    body2: [
      "간단한 외관 먼지 제거(세차)와 보유 중인 스페어 키·순정 머플러·정비 영수증을 한데 모아두시는 것만으로도 현장 평가에서 확실한 가산점을 받으실 수 있습니다.",
    ],
  },
  {
    key: "high-cc-import-inspection",
    slugPart: "high-cc-import-bike-inspection-standards",
    title: "대배기량 수입 바이크(600cc~1,900cc) 직영 감정 5대 기준과 고가 파츠 우대 정책",
    subtitle: "할리·BMW·두카티·혼다·야마하·가와사키 리터급 전용 광폭 리프트 배차",
    excerpt: "1,000만 원~4,000만 원대 고가 대배기량 수입 바이크를 거래할 때 반드시 확인해야 할 감정 기준, 전용 특장차 상차 안전장치, 고액 당일 선입금 절차를 안내합니다.",
    category: "기종 분석",
    tags: ["대배기량바이크매입", "수입바이크매입", "리터급오토바이시세", "할리매입", "BMW오토바이매입"],
    heading1: "1. 대배기량 수입차 전문 감정팀의 5대 정밀 체크포인트",
    body1: [
      "엔진 냉간 시동음 및 아이들링 안정성, 프레임·스윙암·핸들스토퍼 무사고 여부, 전자식 서스펜션(ESA)·퀵시프터·계기판 경고등 유무, 구조변경 배기 서류, 정기 서비스 이력을 체계적으로 점검합니다.",
      "단순 시세표가 아닌 트림별(SP·어드벤처·S·CVO 등) 실거래 프리미엄을 정확히 반영해 일반 소형 매입처 대비 높은 견적을 제시합니다.",
    ],
    heading2: "2. 400kg급 대형 바이크도 안전한 광폭 유압 리프트 & 고액 즉시 송금",
    body2: [
      "사다리판이 아닌 유압식 광폭 리프트 특장차와 전용 휠 초크·라쳇 스트랩으로 안전하게 상차하며, 수천만 원대 매입 대금도 상차 전 즉시 계좌 이체를 확인시켜 드립니다.",
    ],
  },
  {
    key: "pre-loading-bank-transfer-safety",
    slugPart: "pre-loading-instant-bank-transfer-safety",
    title: "상차 전 100% 계좌 선입금과 모바일 매입 계약 확인서 — 안전한 오토바이 매입 체크리스트",
    subtitle: "후입금·차량 선인수 사기 예방을 위한 3가지 필수 확인 원칙",
    excerpt: "중고 오토바이 출장 매입 시 차량을 먼저 싣고 나중에 입금해 준다는 업체를 피해야 하는 이유와, 거래 현장에서 반드시 확인해야 할 선입금·계약서 체크포인트를 정리합니다.",
    category: "서류·행정",
    tags: ["오토바이선입금매입", "오토바이매입계약서", "안전거래원칙", "출장매입주의사항", "당일현금매입"],
    heading1: "1. '차 먼저 싣고 사무실 가서 입금'은 절대 금물",
    body1: [
      "정상적인 직영 매입 업체라면 현장 검수가 끝나고 금액이 합의된 즉시, 오토바이를 화물차 리프트에 올리기 전에 판매자 본인 명의 계좌로 100% 전액을 실시간 이체합니다.",
      "입금 문자와 은행 앱 잔액을 차주님께서 직접 눈으로 확인하신 뒤에 상차 및 서류 인도를 진행하는 것이 가장 안전한 거래 순서입니다.",
    ],
    heading2: "2. 모바일 매입 계약 확인서로 소유권·면책까지 명확하게 종결",
    body2: [
      "거래 일자, 차량명, 합의 금액, 입금 계좌, 소유권 이전 및 향후 민·형사상 분쟁 종결 내용이 명시된 공식 매입 계약 확인서를 현장에서 즉시 교부해 드립니다.",
    ],
  },
  {
    key: "plate-decommissioning-24h",
    slugPart: "plate-decommissioning-agency-24h-guide",
    title: "구청 방문 없이 이륜차 번호판 반납 및 사용폐지 24시간 무료 대행 절차 총정리",
    subtitle: "평일 연차 쓰기 어려운 직장인·자영업자를 위한 원스톱 행정 처리",
    excerpt: "오토바이를 팔려면 번호판을 떼서 구청에 가야 한다는데 평일에 시간이 없다면? 출장 매입과 동시에 24시간 내 무료로 이륜차 사용폐지를 완료하고 보험 해지까지 끝내는 법을 안내합니다.",
    category: "서류·행정",
    tags: ["오토바이폐지대행", "번호판반납방법", "이륜차사용폐지", "보험해지환급", "당일출장매입"],
    heading1: "1. 사용폐지 완료 후 책임보험 해지·환급까지 한 번에",
    body1: [
      "평일 낮에 구청 방문이 어려우신 경우 매입 시 필요 서류를 위임해 주시면 영업일 기준 24시간 이내에 관할 관공서에서 정식으로 번호판 반납 및 사용폐지를 무료 대행합니다.",
      "발급된 이륜차 사용폐지증명서 원본 사진을 카카오톡/문자로 즉시 전송해 드리며, 이 서류 사진 한 장으로 가입하신 보험사 앱·콜센터에서 남은 보험료를 당일 환급받으실 수 있습니다.",
    ],
    heading2: "2. 매입 당일 이후 과태료·자동차세 걱정 제로",
    body2: [
      "신속한 폐지 및 명의 정리로 매각 이후 발생할 수 있는 주차·신호 위반이나 보험 미가입 과태료 걱정을 원천 차단합니다.",
    ],
  },
  {
    key: "pre-sale-photo-4shots-quote",
    slugPart: "pre-sale-photo-4shots-accurate-quote",
    title: "사진 4장만으로 현장 추가 감가 0% 확정 견적 받는 스마트폰 촬영 요령",
    subtitle: "5분 내 정확한 최고가 시세를 산출받기 위한 핵심 정보 4가지",
    excerpt: "전화 상담으로 '일단 가봐야 안다'며 현장 감가를 유도하는 관행을 피하려면? 스마트폰으로 딱 4장만 정확히 찍어 보내 현장 감가 0% 확정 견적을 받는 방법을 알려드립니다.",
    category: "매입 꿀팁",
    tags: ["오토바이견적방법", "중고바이크시세조회", "현장감가제로", "당일확정견적", "카톡견적"],
    heading1: "1. 정확한 최고가 확정을 위한 필수 사진 4컷",
    body1: [
      "① 좌측면 전체 컷, ② 우측면 전체 컷, ③ 키 온(ON) 상태의 계기판(적산거리 확인), ④ 스크래치·파손 부위 또는 튜닝 옵션 근접 컷 — 이 4장만 있으면 직영 감정팀이 5분 내 확정 견적을 산출합니다.",
      "연식, 배기량/세부 트림명, 주행거리, 지역(시·구·동)을 함께 보내주시면 출장 가능 시간까지 한 번에 안내해 드립니다.",
    ],
    heading2: "2. 사전 고지와 일치 시 현장 깎기 0% 약속",
    body2: [
      "사진과 사전에 알려주신 상태(시동·외관·서류)가 현장 실차와 일치한다면, 단 1만 원의 억지 감가 없이 안내드린 확정 금액 전액을 상차 전 선입금합니다.",
    ],
  },
  {
    key: "corporate-business-bike-disposal",
    slugPart: "corporate-business-bike-disposal-tax-guide",
    title: "개인사업자·법인·배달대행 지사 보유 오토바이 다대수 일괄 매각 및 서류 처리 안내",
    subtitle: "매장 정리·차량 교체 시 2대~20대 이상 동시 배차 및 세무 증빙 지원",
    excerpt: "음식점·배달대행 지사·법인에서 업무용으로 운행하던 가솔린 스쿠터 여러 대를 한 번에 정리할 때 필요한 사업자 서류와 일괄 매입 절차를 안내합니다.",
    category: "서류·행정",
    tags: ["법인오토바이매입", "사업자오토바이처분", "배달지사차량정리", "다대수일괄매입", "당일선입금"],
    heading1: "1. 사업자·법인 소유 이륜차 일괄 매입 필수 체크",
    body1: [
      "금융 완납 및 정상 소유권이 확인된 법인·개인사업자 명의 가솔린 오토바이라면 2대부터 수십 대까지 전용 특장차 여러 대를 동시 배차해 하루 만에 일괄 매입합니다.",
      "사업자등록증 사본, 법인인감증명서(법인 명의 폐지/이전 시) 등 필수 행정 서류를 사전에 꼼꼼히 안내해 드려 회계·세무 처리에 빈틈이 없도록 지원합니다.",
    ],
    heading2: "2. 시동 불능·번호판 미반납 차량이 섞여 있어도 일괄 정산",
    body2: [
      "정상 운행 차량과 장기 방치·고장 차량이 섞여 있더라도 차량별 상태에 맞춰 투명하게 개별 단가를 산출한 뒤 합산 금액을 상차 전 선입금합니다.",
    ],
  },
  {
    key: "vintage-classic-scooter-value",
    slugPart: "vintage-classic-scooter-maintenance-value",
    title: "베스파·슈퍼커브·로얄엔필드 클래식 바이크 중고 시세를 결정짓는 4가지 핵심 포인트",
    subtitle: "레트로·네오클래식 기종 특유의 도장·크롬·순정 파츠 프리미엄 분석",
    excerpt: "베스파 프리마베라/GTS, 혼다 슈퍼커브, 로얄엔필드 클래식350, 가와사키 Z900RS 등 인기 클래식 바이크는 일반 기종과 시세 평가 기준이 다릅니다. 제값 받는 핵심 포인트를 정리합니다.",
    category: "기종 분석",
    tags: ["베스파매입", "슈퍼커브매입", "로얄엔필드매입", "클래식바이크시세", "Z900RS매입"],
    heading1: "1. 클래식 바이크는 '인기 컬러 + 무도색 순정 외관'이 곧 시세",
    body1: [
      "베스파의 스틸 차체 판금 이력 여부, Z900RS·슈퍼커브의 한정판·인기 순정 컬러, 크롬 파츠의 녹(점녹) 관리 상태는 일반 커뮤터보다 중고 가격에 훨씬 큰 영향을 미칩니다.",
      "실내 주차나 바이크 커버를 사용해 도장 광택이 살아있는 차량은 동급 연식 대비 확실한 프리미엄 시세로 감정됩니다.",
    ],
    heading2: "2. 정품 가죽 백·롱스크린·크롬 캐리어 등 감성 파츠 가산",
    body2: [
      "순정 윈드스크린, 크롬 프론트/리어 캐리어, 바엔드 미러, 정품 탑박스 등 클래식 감성을 높이는 액세서리는 탈거 없이 차량과 함께 평가해 매입가에 더해 드립니다.",
    ],
  },
  {
    key: "spring-season-upgrade-timing",
    slugPart: "spring-season-upgrade-trade-timing",
    title: "기변(기종 변경) 전 기존 오토바이 최고가 정리 타이밍과 시세 피크 활용법",
    subtitle: "신차 출고·중고 기변 일정에 맞춰 공백 없이 당일 현금화하는 전략",
    excerpt: "더 큰 배기량으로 업그레이드하거나 스쿠터·투어러로 기변을 준비 중이라면? 신차 대금 마련과 기존 바이크 최고가 매각 시점을 맞추는 실전 가이드를 소개합니다.",
    category: "중고 시세",
    tags: ["오토바이기변", "중고오토바이시세표", "당일현금매입", "바이크업그레이드", "선입금매입"],
    heading1: "1. 기변 일정에 맞춘 당일 예약 방문 & 즉시 자금 확보",
    body1: [
      "새 바이크 계약금이나 잔금 일정에 맞춰 원하는 날짜·시간에 직영 출장팀이 방문해 현장에서 즉시 전액 계좌 입금해 드리므로 자금 공백 없이 기변을 진행하실 수 있습니다.",
      "특히 성수기 진입 직전이나 인기 모델의 수요가 몰리는 시점에는 실거래 시세를 즉시 반영해 최고가로 안내합니다.",
    ],
    heading2: "2. 기존 바이크에 달린 블랙박스·거치대 이전이 필요할 때",
    body2: [
      "새 바이크로 옮겨 달고 싶은 고가 액세서리가 있다면 방문 전 미리 탈거해 두셔도 되며, 그대로 넘기실 경우에는 잔존가치를 견적에 합산해 드립니다.",
    ],
  },
  {
    key: "rainy-season-rust-corrosion-tips",
    slugPart: "rainy-season-rust-chain-corrosion-tips",
    title: "장마철·해안가 오토바이 체인 부식·볼트 산화 관리와 중고 매입 감정 영향",
    subtitle: "인천·부산·시흥 등 해풍 지역 및 야외 주차 차량의 실차 평가 기준",
    excerpt: "장마철 빗물이나 해안가 염분에 오래 노출된 오토바이의 체인 녹, 머플러 산화, 디스크 녹이 실제 중고 매입 가격에 얼마나 영향을 미치는지 정확히 알려드립니다.",
    category: "정비·관리",
    tags: ["오토바이녹제거", "체인부식관리", "해안가바이크매입", "중고바이크감정", "출장매입"],
    heading1: "1. 단순 표면 녹(디스크·체인)은 과도한 감가 대상이 아닙니다",
    body1: [
      "며칠 비를 맞아 브레이크 디스크 표면에 생긴 얇은 녹이나 체인 표면 산화는 간단한 주행과 세척·윤활로 회복되므로 큰 감가 요인이 되지 않습니다.",
      "실제 평가에서 중요한 부분은 프레임 용접부 부식, 프론트 포크 이너튜브 점녹(쇼바 누유 유발), 연료탱크 내부 부식 여부입니다.",
    ],
    heading2: "2. 방치 기간이 길어지기 전에 빠른 정리가 유리한 이유",
    body2: [
      "야외에 장기간 방치해 부식이 배선과 포크까지 번지기 전에 정리하시는 편이 시세 방어에 훨씬 유리하며, 시동이 걸리지 않아도 무료 리프트 출장으로 즉시 인수합니다.",
    ],
  },
  {
    key: "smartkey-sparekey-service-bonus",
    slugPart: "smartkey-sparekey-service-history-bonus",
    title: "스마트키 2개·비상키 태그·정비 영수증 보관이 중고 오토바이 매입가를 올리는 이유",
    subtitle: "매각 전 5분만 챙겨도 현장 가산금을 받는 핵심 체크리스트",
    excerpt: "혼다 PCX·포르자·X-ADV, 야마하 NMAX·XMAX·TMAX, BMW·할리 등 스마트키 탑재 바이크를 팔 때 보조키와 순정 부품 유무가 매입가에 미치는 영향을 정리합니다.",
    category: "매입 꿀팁",
    tags: ["스마트키보조키", "오토바이매입가산", "정비이력관리", "중고바이크최고가", "순정부품"],
    heading1: "1. 스마트키 2개 + 비상 ID 태그 완비 시 즉시 가산",
    body1: [
      "최신 스쿠터와 수입 바이크의 스마트키는 추가 복사·코딩 비용이 개당 10만~30만 원 이상 소요됩니다. 스마트키 2개와 바코드(ID) 태그를 모두 보관 중이시면 재상품화 비용이 절감되어 매입가가 올라갑니다.",
      "물론 보조키를 분실해 키가 1개뿐이더라도 매입 자체에는 전혀 문제가 없으며 투명하게 실비만 안내합니다.",
    ],
    heading2: "2. 정비 이력·보증서·순정 머플러 동반 시 신뢰도 상승",
    body2: [
      "정기 오일 교환 및 소모품 교체 영수증, 튜닝 후 보관해 둔 순정 머플러·순정 미러를 함께 챙겨주시면 관리 상태가 입증되어 최고가 산정에 직접 도움이 됩니다.",
    ],
  },
  {
    key: "multibike-garage-bundle-buyout",
    slugPart: "multibike-garage-bundle-buyout-guide",
    title: "2대 이상 다대수 오토바이·개인 개러지 컬렉션 일괄 매입 특장차 방문 안내",
    subtitle: "스쿠터+대형 바이크 동시 정리 시 추가 우대 및 원스톱 현장 정산",
    excerpt: "출퇴근용 스쿠터와 주말 투어용 대형 바이크를 함께 정리하거나, 가족·지인 차량 2대 이상을 한 번에 매각할 때 적용되는 일괄 매입 우대 혜택을 안내합니다.",
    category: "매입 꿀팁",
    tags: ["다대수오토바이매입", "바이크일괄매입", "대형바이크처분", "전국무료출장", "당일선입금"],
    heading1: "1. 2대 이상 동시 매각 시 물류비 절감분 그대로 고객 환원",
    body1: [
      "같은 위치에서 2대 이상 오토바이를 함께 매입하면 배차·운송 효율이 높아지므로, 절감된 물류 비용만큼 매입 견적에 추가 우대 혜택을 적용해 드립니다.",
      "배기량이나 브랜드가 서로 달라도 광폭 유압 리프트 특장차 1~2대가 동시 방문해 한 번에 안전하게 상차합니다.",
    ],
    heading2: "2. 차량별 개별 계약서 교부 및 상차 전 전액 송금",
    body2: [
      "여러 대를 한꺼번에 거래하시더라도 차량별 확정 단가와 소유권 이전 내역을 명확히 기재한 매입 계약 확인서를 각각 교부하고, 상차 전 전액 계좌 입금을 완료합니다.",
    ],
  },
];

function buildModelArticle(model, publishDate, index) {
  const season = getSeasonLabel(publishDate);
  const slug = `auto-${model.slug}-buying-guide-${publishDate.slice(2, 7).replace("-", "")}`;
  const cleanName = model.name;
  return {
    slug,
    title: `[시세·매입가이드] ${cleanName} (${model.displacement}) ${season} 오토바이매입 실거래 기준과 가산 포인트`,
    subtitle: `${model.brand} 인기 내연기관 ${model.category} 실차 점검 항목 및 상차 전 100% 당일 선입금 안내`,
    excerpt: `${model.summary}. ${cleanName} 중고 오토바이 매입 평균 시세(${model.priceRange})와 엔진·외관 핵심 체크포인트, 튜닝 파츠 우대 기준을 정리합니다.`,
    category: index % 2 === 0 ? "기종 분석" : "중고 시세",
    publishDate,
    readingTime: "5분 완독",
    author: "넥스트바이크 기종감정팀",
    featured: false,
    tags: [
      "오토바이매입",
      `${model.brand}매입`,
      cleanName.split("/")[0].trim().replace(/\s+/g, ""),
      "중고바이크시세",
      "당일선입금",
    ],
    sections: [
      {
        heading: `1. ${cleanName} (${model.displacement}) 중고 매입 시세 및 수요 흐름`,
        content: [
          `${cleanName} 모델은 ${model.brand}의 ${model.category} 라인업 중에서도 국내 정식발매 내연기관 시장에서 탄탄한 수요를 유지하고 있는 대표 기종입니다.`,
          `현재 실거래 기준 평균 매입 시세 범위는 ${model.priceRange} 수준이며, 연식·적산거리·정비 이력과 장착된 정품 옵션에 따라 현장 추가 감가 없이 최고가로 산정됩니다.`,
        ],
        callout: {
          type: "check",
          title: "대표 우대 가산 요인",
          description: model.meritPoints.join(" · "),
        },
      },
      {
        heading: "2. 직영 정비 엔지니어 실차 3대 핵심 점검 항목",
        content: model.checkPoints.map((cp, idx) => `${idx + 1}. ${cp}`),
      },
      {
        heading: "3. 전국 무료 출장 & 상차 전 100% 선입금 안전거래",
        content: [
          `사진 4장(좌·우 측면, 계기판 적산거리, 옵션/흠집 부위)만 보내주시면 ${cleanName} 전담 팀이 5분 이내에 확정 견적을 안내합니다.`,
          "차량을 리프트 특장차에 싣기 전 차주님 계좌로 100% 전액 입금을 먼저 확인시켜 드리며, 사용폐지 완료 또는 개인 명의이전 완료 상태의 서류 대행을 24시간 내 무료로 마무리합니다.",
        ],
      },
    ],
    faq: [
      {
        question: `${cleanName}에 사제 머플러나 투어링 옵션이 장착돼 있어도 추가 인정되나요?`,
        answer: `네, ${model.meritPoints[0] || "구조변경 완료 정품 배기 및 순정 액세서리"} 등 가치 있는 옵션은 별도로 탈거하지 않으셔도 매입가에 정직하게 합산해 드립니다.`,
      },
      {
        question: "시동이 안 걸리거나 오래 세워둔 상태라도 당일 매입이 가능한가요?",
        answer: "네, 국내 정식발매 가솔린 내연기관 차량이라면 배터리 방전이나 장기 방치 상태라도 전용 리프트 트럭이 무료로 방문해 당일 즉시 현금 매입합니다.",
      },
    ],
  };
}

function buildBrandArticle(brandTopic, publishDate) {
  const season = getSeasonLabel(publishDate);
  const slug = `auto-brand-${brandTopic.slugPart}-${publishDate.replace(/-/g, "")}`;
  return {
    slug,
    title: `[브랜드 총정리] ${brandTopic.brandName} 오토바이 매입 전 라인업 시세표 & ${season} 최고가 매각 전략`,
    subtitle: `${brandTopic.modelsSummary}까지 국내 정식발매 내연기관 전 기종 직영 출장 매입`,
    excerpt: `${brandTopic.brandName} 오토바이 매입 시 모델별 시세 차이와 정품 튜닝 파츠 우대 기준(${brandTopic.point})을 확인하고 상차 전 100% 당일 선입금으로 안전하게 정리하는 가이드를 소개합니다.`,
    category: "기종 분석",
    publishDate,
    readingTime: "6분 완독",
    author: "수입·국내 기종 전담팀",
    featured: false,
    tags: [
      `${brandTopic.brandName}매입`,
      "오토바이매입",
      "중고바이크시세",
      "수입바이크매입",
      "당일선입금",
    ],
    sections: [
      {
        heading: `1. ${brandTopic.brandName} 국내 정식발매 주요 매입 라인업`,
        content: [
          `넥스트바이크는 ${brandTopic.modelsSummary} 등 국내 정식발매 가솔린 내연기관 전 모델을 세분화된 실거래 데이터베이스 기준으로 직접 감정합니다.`,
          "엔트리 커뮤터부터 대배기량 투어러·슈퍼스포츠까지 광폭 유압 리프트 트럭으로 안전하게 방문 인수합니다.",
        ],
      },
      {
        heading: `2. ${brandTopic.brandName} 최고가 감정 핵심 포인트`,
        content: [
          brandTopic.point,
          "정기 점검 이력, 스페어 키/스마트키 2개 보유 여부, 순정 부품 동반 보관 시 현장 추가 가산금이 적용됩니다.",
        ],
        callout: {
          type: "tip",
          title: "매입 가능 서류 조건 안내",
          description: "금융 완납 후 사용폐지가 완료되었거나 개인 명의이전이 완료된 국내 정식발매 가솔린 내연기관 차량에 한해 당일 최고가 매입을 진행합니다.",
        },
      },
    ],
    faq: [
      {
        question: `${brandTopic.brandName} 커스텀이나 정품 옵션이 많은데 일괄 매입이 가능한가요?`,
        answer: "네, 브랜드 전문 엔지니어가 장착 파츠의 중고 잔존가치를 현장에서 확인해 전액 매입 견적에 가산 반영합니다.",
      },
      {
        question: "지방에서도 동일하게 무료 출장 매입을 받을 수 있나요?",
        answer: "네, 수도권 30~40분대 방문은 물론 전국 전 지역 당일 무료 배차 및 상차 전 100% 선입금 원칙이 동일하게 적용됩니다.",
      },
    ],
  };
}

function buildRegionArticle(regionTopic, publishDate) {
  const season = getSeasonLabel(publishDate);
  const slug = `auto-region-${regionTopic.slugPart}-${publishDate.replace(/-/g, "")}`;
  return {
    slug,
    title: `[전국 출장 네트워크] ${regionTopic.regionLabel} ${season} 중고 오토바이매입 당일 무료 리프트 방문 안내`,
    subtitle: `${regionTopic.summary} · 상차 전 100% 전액 송금 원칙`,
    excerpt: `${regionTopic.regionLabel} 지역에서 스쿠터·배달용 PCX/NMAX부터 대형 바이크까지 출장비 0원, 부당 감가 0%로 당일 현금화하는 직영 출장 매입 프로세스를 안내합니다.`,
    category: "매입 꿀팁",
    publishDate,
    readingTime: "5분 완독",
    author: "전국 배차운영팀",
    featured: false,
    tags: [
      "전국오토바이매입",
      "출장오토바이매입",
      "중고바이크매입",
      "방치차수거",
      "당일선입금",
    ],
    sections: [
      {
        heading: `1. ${regionTopic.regionLabel} 직영 출장 배차 및 방문 시간`,
        content: [
          `${regionTopic.summary}. 고객님께서 계신 자택 아파트 지하주차장, 빌라 주차장, 직장 및 정비소까지 추가 출장비 없이 약속된 시간에 정확히 도착합니다.`,
          "시동이 걸리지 않거나 배터리 방전, 카울 슬립이 있는 차량도 유압 리프트 트럭으로 안전하게 상차합니다.",
        ],
      },
      {
        heading: "2. 지역 불문 100% 동일한 4대 투명 정산 약속",
        content: [
          "① 상차 전 고객님 본인 계좌 100% 선입금 완료 후 상차 진행",
          "② 사진·사전 설명과 일치 시 현장 억지 감가 0%",
          "③ 관공서 이륜차 사용폐지 및 명의이전 서류 당일/익일 무료 대행",
        ],
      },
    ],
    faq: [
      {
        question: "외곽 지역이나 도심 외 주거지도 출장비가 정말 0원인가요?",
        answer: "네, 견적 상담부터 방문 출장비, 리프트 인양 비용까지 모두 0원 무료로 진행됩니다.",
      },
      {
        question: "번호판 폐지를 아직 못 했는데 방문 전 꼭 떼어야 하나요?",
        answer: "사전에 안내해 드리면 현장 인수와 함께 적법한 절차에 따라 구청 사용폐지 대행을 무료로 도와드립니다.",
      },
    ],
  };
}

function buildPolicyArticle(docTopic, publishDate) {
  const slug = `auto-guide-${docTopic.slugPart}-${publishDate.replace(/-/g, "")}`;
  return {
    slug,
    title: docTopic.title,
    subtitle: docTopic.subtitle,
    excerpt: docTopic.excerpt,
    category: docTopic.category,
    publishDate,
    readingTime: "6분 완독",
    author: "계약심사·행정지원팀",
    featured: false,
    tags: docTopic.tags,
    sections: [
      {
        heading: docTopic.heading1,
        content: docTopic.body1,
      },
      {
        heading: docTopic.heading2,
        content: docTopic.body2,
      },
    ],
    faq: [
      {
        question: "매입 가능한 차량 기준이 어떻게 되나요?",
        answer: "국내 정식발매 가솔린 내연기관 중 금융 완납 사용폐지 완료 또는 개인 명의이전이 완료된 정상 소유 차량이라면 연식과 주행거리 관계없이 당일 최고가로 매입합니다.",
      },
      {
        question: "견적 신청 후 실제로 방문까지 얼마나 걸리나요?",
        answer: "사진 4장을 보내주시면 5분 내 확정 견적을 안내해 드리며, 수도권 30분~1시간, 전국 주요 권역 당일 협의 시간에 맞춰 즉시 방문합니다.",
      },
    ],
  };
}

function assertCleanArticle(article, existingSlugs, existingTitles, usedBaseKeys, baseKey) {
  const serialized = JSON.stringify(article);
  const hit = serialized.match(FORBIDDEN_PATTERN);
  if (hit) {
    throw new Error(`Forbidden keyword detected ("${hit[0]}") in generated article: ${article.slug}`);
  }
  if (existingSlugs.has(article.slug)) {
    throw new Error(`Duplicate slug prevented: ${article.slug}`);
  }
  if (existingTitles.has(normalizeTitle(article.title))) {
    throw new Error(`Duplicate title prevented: ${article.title}`);
  }
  if (baseKey && usedBaseKeys.has(baseKey)) {
    throw new Error(`Duplicate topic prevented: ${baseKey}`);
  }
}

function pickNextUniqueArticle({ slot, targetDate, cursor, orderedModels, usedBaseKeys, existingTitles }) {
  const preferredKind =
    slot === 0 || slot === 2 || slot === 4
      ? "model"
      : slot === 1
        ? "brand"
        : slot === 3
          ? "region"
          : "policy";

  // Fallback order: preferred first, then remaining pools with unused topics
  const order = [preferredKind, "model", "policy", "region", "brand"].filter(
    (v, i, arr) => arr.indexOf(v) === i
  );

  for (const kind of order) {
    if (kind === "model") {
      for (const m of orderedModels) {
        const baseKey = `model:${m.slug}`;
        if (usedBaseKeys.has(baseKey)) continue;
        const article = buildModelArticle(m, targetDate, cursor);
        if (existingTitles.has(normalizeTitle(article.title))) continue;
        return { article, baseKey };
      }
    } else if (kind === "brand") {
      for (const b of BRAND_GUIDE_TOPICS) {
        const baseKey = `brand:${b.slugPart}`;
        if (usedBaseKeys.has(baseKey)) continue;
        const article = buildBrandArticle(b, targetDate);
        if (existingTitles.has(normalizeTitle(article.title))) continue;
        return { article, baseKey };
      }
    } else if (kind === "region") {
      for (const r of REGION_TOPICS) {
        const baseKey = `region:${r.slugPart}`;
        if (usedBaseKeys.has(baseKey)) continue;
        const article = buildRegionArticle(r, targetDate);
        if (existingTitles.has(normalizeTitle(article.title))) continue;
        return { article, baseKey };
      }
    } else if (kind === "policy") {
      for (const p of POLICY_DOC_TOPICS) {
        const baseKey = `policy:${p.slugPart}`;
        if (usedBaseKeys.has(baseKey)) continue;
        const article = buildPolicyArticle(p, targetDate);
        if (existingTitles.has(normalizeTitle(article.title))) continue;
        return { article, baseKey };
      }
    }
  }

  return null;
}

function main() {
  const args = process.argv.slice(2);
  let ensureDays = 10;
  let dryRun = false;
  for (let i = 0; i < args.length; i++) {
    if (args[i] === "--ensure-days" && args[i + 1]) {
      ensureDays = Math.max(0, Number(args[i + 1]));
    } else if (args[i] === "--dry-run") {
      dryRun = true;
    }
  }

  const today = getKstTodayString();
  const { existingSlugs, existingDates, existingTitles, usedBaseKeys, autoArticles } = loadExistingInventory();
  const models = loadBikeModels();

  const prioritySlugs = [
    "harley-pan-america-1250",
    "harley-lowrider-st",
    "harley-fatboy",
    "harley-roadglide",
    "harley-streetglide",
    "harley-fatbob",
    "harley-heritage-classic",
    "harley-nightster",
    "honda-cbr600rr",
    "honda-cb750-hornet",
    "honda-transalp750",
    "yamaha-r9",
    "yamaha-xsr900gp",
    "yamaha-tenere700",
    "bmw-f900gs",
    "bmw-f850gs",
    "bmw-k1600",
    "bmw-r1300gs",
    "suzuki-gsx8r",
    "suzuki-vstrom800",
    "kawasaki-zx4rr",
    "kawasaki-versys650",
    "kawasaki-z900rs",
    "royal-enfield-supermeteor650",
    "royal-enfield-shotgun650",
    "royal-enfield-guerrilla450",
    "triumph-tiger900",
    "ducati-diavel",
  ];
  const modelBySlug = new Map(models.map((m) => [m.slug, m]));
  const orderedModels = [
    ...prioritySlugs.map((s) => modelBySlug.get(s)).filter(Boolean),
    ...models.filter((m) => !prioritySlugs.includes(m.slug)),
  ];

  let cursor = autoArticles.length;
  let added = 0;

  for (let offset = 0; offset <= ensureDays; offset++) {
    const targetDate = addDays(today, offset);
    if (existingDates.has(targetDate)) continue;

    const picked = pickNextUniqueArticle({
      slot: cursor % 6,
      targetDate,
      cursor,
      orderedModels,
      usedBaseKeys,
      existingTitles,
    });

    if (!picked) {
      console.log(`[auto-magazine] All unique topic pools exhausted (0 duplicates allowed). Stopping cleanly at ${targetDate}.`);
      break;
    }

    const { article, baseKey } = picked;
    assertCleanArticle(article, existingSlugs, existingTitles, usedBaseKeys, baseKey);

    existingSlugs.add(article.slug);
    existingDates.add(targetDate);
    existingTitles.add(normalizeTitle(article.title));
    usedBaseKeys.add(baseKey);
    autoArticles.push(article);
    cursor++;
    added++;
    console.log(`[auto-magazine]${dryRun ? " [DRY-RUN]" : ""} Issued ${targetDate}: ${article.slug} — ${article.title}`);
  }

  // Keep chronological order by publishDate
  autoArticles.sort((a, b) => a.publishDate.localeCompare(b.publishDate));

  if (added === 0) {
    console.log(`[auto-magazine] Schedule already covered through ${addDays(today, ensureDays)}. No changes needed.`);
    return;
  }

  if (dryRun) {
    console.log(`[auto-magazine] [DRY-RUN] Would write ${added} unique article(s) (total: ${autoArticles.length}).`);
    return;
  }

  const fileContent =
    `import { MagazineArticle } from "./magazine";\n\n` +
    `// Auto-generated scheduled & daily magazine inventory.\n` +
    `// Managed by tools/auto-magazine/generate-daily-article.mjs and .github/workflows/auto-magazine.yml\n` +
    `export const MAGAZINE_ARTICLES_AUTO: MagazineArticle[] = ${JSON.stringify(autoArticles, null, 2)};\n`;

  fs.writeFileSync(AUTO_FILE, fileContent, "utf8");
  console.log(`[auto-magazine] Successfully wrote ${added} unique article(s) (total auto inventory: ${autoArticles.length}).`);
}

main();
