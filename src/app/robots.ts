import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  // 대규모 무단 학습용 AI 크롤러 및 경쟁사 분석 스파이 봇 차단 목록
  // (실시간 AI 검색·브리핑 인용 봇인 OAI-SearchBot, ChatGPT-User, PerplexityBot, Claude-SearchBot 등은 별도 허용)
  const blockedTrainingAndSpyBots = [
    "GPTBot",
    "ClaudeBot",
    "Claude-Web",
    "anthropic-ai",
    "Applebot-Extended",
    "Bytespider",
    "CCBot",
    "Diffbot",
    "FacebookBot",
    "Meta-ExternalAgent",
    "Meta-ExternalFetcher",
    "cohere-ai",
    "cohere-training-data-crawler",
    "Amazonbot",
    "Scrapy",
    "Omgilibot",
    "Omgili",
    "AI2Bot",
    "Ai2Bot-Dolma",
    "Timpibot",
    "Webzio-Extended",
    "ImagesiftBot",
    "Kangaroo Bot",
    "PetalBot",
    "PanguBot",
    "Sentibot",
    "TurnitinBot",
    "img2dataset",
    "AhrefsBot",
    "SemrushBot",
    "MJ12bot",
    "DotBot",
    "BLEXBot",
    "DataForSeoBot",
  ];

  // AI 검색 및 브리핑 인용 공식 봇 (GEO 유입·추천 노출용 선택 허용)
  const allowedAiSearchBots = [
    "OAI-SearchBot",
    "ChatGPT-User",
    "PerplexityBot",
    "Perplexity-User",
    "Claude-SearchBot",
    "Claude-User",
    "DuckAssistBot",
    "YouBot",
  ];

  const blockedSubPaths = [
    "/",
    "/*",
    "/regions",
    "/regions/",
    "/regions/*",
    "/models",
    "/models/",
    "/models/*",
    "/magazine",
    "/magazine/",
    "/magazine/*",
    "/price",
    "/cases",
    "/reviews",
    "/privacy",
    "/terms",
    "/sitemap.xml",
    "/rss.xml",
    "/llms.txt",
    "/api/",
  ];

  const allowedSearchPaths = [
    "/",
    "/regions/",
    "/models/",
    "/magazine/",
    "/price",
    "/cases",
    "/reviews",
    "/rss.xml",
    "/llms.txt",
  ];

  return {
    rules: [
      {
        userAgent: "Yeti", // 네이버 검색 및 AI 브리핑 로봇 100% 정상 허용
        allow: allowedSearchPaths,
        disallow: ["/api/"],
      },
      {
        userAgent: "NaverBot", // 네이버 보조 로봇 정상 허용
        allow: allowedSearchPaths,
        disallow: ["/api/"],
      },
      {
        userAgent: "Googlebot", // 구글 검색 로봇 100% 정상 허용
        allow: allowedSearchPaths,
        disallow: ["/api/"],
      },
      {
        userAgent: "Googlebot-Image", // 구글 이미지 검색 로봇 정상 허용
        allow: ["/"],
        disallow: ["/api/"],
      },
      {
        userAgent: "GoogleOther", // 구글 검색 R&D·AI 개요(AI Overview) 크롤러 정상 허용
        allow: allowedSearchPaths,
        disallow: ["/api/"],
      },
      {
        userAgent: "Google-Extended", // 구글 Gemini/검색 연동 노출 허용
        allow: allowedSearchPaths,
        disallow: ["/api/"],
      },
      {
        userAgent: "Daumoa", // 다음(카카오) 검색 로봇 정상 허용
        allow: allowedSearchPaths,
        disallow: ["/api/"],
      },
      {
        userAgent: "bingbot", // Bing/Copilot 검색 로봇 정상 허용
        allow: allowedSearchPaths,
        disallow: ["/api/"],
      },
      {
        userAgent: "Applebot", // Apple/Siri 검색 로봇 정상 허용
        allow: allowedSearchPaths,
        disallow: ["/api/"],
      },
      // AI 검색·브리핑 인용 봇 허용 (GEO 인용 노출)
      ...allowedAiSearchBots.map((bot) => ({
        userAgent: bot,
        allow: allowedSearchPaths,
        disallow: ["/api/"],
      })),
      // 대규모 학습 크롤러 및 경쟁사 분석 스파이 봇 차단
      ...blockedTrainingAndSpyBots.map((bot) => ({
        userAgent: bot,
        disallow: blockedSubPaths,
      })),
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
    ],
    sitemap: "https://www.xn--299alk823a88b8ztw1bpdu7bh3ec67a.kr/sitemap.xml",
  };
}
