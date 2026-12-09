import { NextRequest, NextResponse } from "next/server";

/**
 * 1순위: 네이버(Yeti/AI브리핑), 구글(Googlebot/AI Overview/Gemini), 다음(Daumoa), 빙(bingbot/Copilot),
 * 카카오톡 등 공식 검색엔진 + AI 브리핑/검색 인용 공식 봇(OAI-SearchBot, ChatGPT-User, PerplexityBot,
 * Perplexity-User, Claude-SearchBot, Claude-User, DuckAssistBot, YouBot)은 100% 허용 (SEO·AEO·GEO 최적화)
 */
const ALLOWED_SEARCH_AND_SOCIAL_BOTS =
  /yeti|naverbot|naver\.me|cowbot|sunny|pstatic|googlebot|google-inspectiontool|googleother|google-extended|google-cloudvertexbot|storebot-google|mediapartners-google|adsbot-google|apis-google|google-read-aloud|duplexweb-google|google favicon|google-site-verification|daumoa|daum|kakaotalk|kakaotalk-scrap|bingbot|msnbot|adidxbot|bingpreview|oai-searchbot|chatgpt-user|perplexitybot|perplexity-user|claude-searchbot|claude-user|duckassistbot|youbot|facebookexternalhit|facebot|twitterbot|linkedinbot|slackbot|telegrambot|discordbot|linespider|pinterestbot/i;

/**
 * 2순위: 대규모 AI 모델 무단 학습 크롤러(GPTBot, ClaudeBot, CCBot 등),
 * 경쟁사 분석 스파이 봇(Ahrefs, Semrush 등), 자동화 스크래퍼(Python, Curl, Scrapy, Headless 등)
 * 접근 시 즉시 403 차단
 */
const BLOCKED_AI_AND_SCRAPER_BOTS =
  /gptbot|claudebot|claude-web|anthropic-ai|applebot-extended|bytespider|ccbot|diffbot|facebookbot|meta-externalagent|meta-externalfetcher|cohere-ai|cohere-training-data-crawler|amazonbot|omgilibot|omgili|ai2bot|ai2bot-dolma|timpibot|webzio-extended|imagesiftbot|kangaroo bot|petalbot|pangubot|sentibot|velenpublicwebcrawler|turnitinbot|img2dataset|icc-crawler|ahrefsbot|semrushbot|mj12bot|dotbot|blexbot|dataforseobot|rogerbot|screaming frog|siteauditbot|serpstatbot|zoominfobot|barkrowler|seekportbot|scrapy|python-requests|python-urllib|python-httpx|aiohttp|curl\/|wget\/|libwww-perl|mechanize|httrack|webcopier|teleport|sitesnagger|headlesschrome|phantomjs|selenium|playwright|puppeteer/i;

export function proxy(request: NextRequest) {
  const ua = request.headers.get("user-agent") || "";

  // 1. 공식 검색엔진, SNS 썸네일 수집 봇, AI 검색·브리핑 인용 봇은 무조건 최우선 통과
  if (ALLOWED_SEARCH_AND_SOCIAL_BOTS.test(ua)) {
    return NextResponse.next();
  }

  // Applebot(일반 검색/Siri)은 허용하되 Applebot-Extended(AI 학습)는 아래에서 차단
  if (/applebot/i.test(ua) && !/applebot-extended/i.test(ua)) {
    return NextResponse.next();
  }

  // 2. 무단 학습 크롤러 / 경쟁사 스파이 봇 / 자동화 스크래퍼는 403 차단
  if (BLOCKED_AI_AND_SCRAPER_BOTS.test(ua)) {
    return new NextResponse("Access Denied: Automated bulk scraping is prohibited on all pages.", {
      status: 403,
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-store, no-cache, must-revalidate",
        "X-Robots-Tag": "noindex, nofollow, noarchive, nosnippet, noai, noimageai",
      },
    });
  }

  // 3. 일반 사용자 브라우저 및 포털 이미지 프록시 정상 통과
  return NextResponse.next();
}

// 정적 에셋(폰트·이미지·아이콘·robots.txt)과 Next.js 프리페치는 프록시를 타지 않도록 제외하여
// Vercel Edge Middleware 호출량을 대폭 절감하면서도 HTML/사이트맵 무단 스크래퍼 차단을 유지합니다.
export const config = {
  matcher: [
    {
      source:
        "/((?!_next/static|_next/image|fonts/|images/|favicon.ico|icon.png|apple-icon.png|robots.txt|.*\\.woff2|.*\\.woff|.*\\.png|.*\\.jpg|.*\\.jpeg|.*\\.webp|.*\\.svg|.*\\.ico|.*\\.css|.*\\.js).*)",
      missing: [
        { type: "header", key: "next-router-prefetch" },
        { type: "header", key: "purpose", value: "prefetch" },
      ],
    },
  ],
};
