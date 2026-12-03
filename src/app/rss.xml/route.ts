import { getPublishedArticles } from "@/data/magazine";

export const dynamic = "force-dynamic";

const BASE_URL = "https://www.xn--299alk823a88b8ztw1bpdu7bh3ec67a.kr";

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function toRfc822Kst(publishDate: string): string {
  const d = new Date(`${publishDate}T09:00:00+09:00`);
  if (Number.isNaN(d.getTime())) {
    return new Date().toUTCString();
  }
  return d.toUTCString();
}

export async function GET() {
  const now = new Date();
  const articles = getPublishedArticles(now).slice(0, 100);
  const latestPubDate =
    articles.length > 0 ? toRfc822Kst(articles[0].publishDate) : now.toUTCString();

  const itemsXml = articles
    .map((article) => {
      const link = `${BASE_URL}/magazine/${article.slug}`;
      const pubDate = toRfc822Kst(article.publishDate);
      const description = article.subtitle
        ? `${article.subtitle} — ${article.excerpt}`
        : article.excerpt;

      return [
        "    <item>",
        `      <title>${escapeXml(article.title)}</title>`,
        `      <link>${escapeXml(link)}</link>`,
        `      <guid isPermaLink="true">${escapeXml(link)}</guid>`,
        `      <pubDate>${pubDate}</pubDate>`,
        `      <category>${escapeXml(article.category)}</category>`,
        `      <author>nextbike@xn--299alk823a88b8ztw1bpdu7bh3ec67a.kr (${escapeXml(article.author)})</author>`,
        `      <description>${escapeXml(description)}</description>`,
        "    </item>",
      ].join("\n");
    })
    .join("\n");

  const rssXml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    "  <channel>",
    "    <title>전국중고오토바이매입 · 넥스트바이크 매거진</title>",
    `    <link>${BASE_URL}</link>`,
    `    <atom:link href="${BASE_URL}/rss.xml" rel="self" type="application/rss+xml" />`,
    "    <description>전국 중고오토바이 당일 출장매입 전문 넥스트바이크의 기종별 중고 시세 분석, 폐지·명의이전 서류 가이드, 배터리·정비 실전 매거진 피드입니다.</description>",
    "    <language>ko</language>",
    `    <lastBuildDate>${latestPubDate}</lastBuildDate>`,
    "    <image>",
    `      <url>${BASE_URL}/images/og-safe-pay.jpg</url>`,
    "      <title>전국중고오토바이매입 · 넥스트바이크</title>",
    `      <link>${BASE_URL}</link>`,
    "    </image>",
    itemsXml,
    "  </channel>",
    "</rss>",
  ].join("\n");

  return new Response(rssXml, {
    status: 200,
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
