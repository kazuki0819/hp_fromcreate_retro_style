import type { NextConfig } from "next";

// 公開ページは public/ の静的HTML。URLは旧サイトと同じ「/works/」の形で見せる（2026-12）。
// 例: /works/ を開くと public/works.html を表示し、/works.html を開いたら /works/ へ転送する。
const pages = [
  "video",
  "sns",
  "event",
  "sales",
  "works",
  "flow-price",
  "faq",
  "about",
  "contact",
  "privacy",
  "legal",
];

// 旧サイトのURLのうち、新サイトで名前が変わったものの 301 転送。
// /works/・/about/・/flow-price/・/faq/・/contact/・/privacy/ は旧サイトと同じURLのまま表示する。
// 決済審査用の /legal-tokushoho-for-review/ と /flow-price-for-review/ は Next.js のページのまま残すので、ここには入れない。
const oldToNew: [string, string][] = [
  ["/service", "/#service"],
  ["/service/video", "/video/"],
  ["/service/sns", "/sns/"],
  ["/service/community", "/event/"],
  ["/service/school", "/"], // AEスクールのページは新サイトにないため、トップへ
  ["/legal-tokushoho", "/legal/"],
];

// 決済審査（UnivaPay）用の隠しページ。検索に出さない。
const reviewPages = ["/legal-tokushoho-for-review", "/flow-price-for-review"];

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
  redirects: async () => [
    ...oldToNew.flatMap(([from, to]) => [
      { source: from, destination: to, statusCode: 301 },
      { source: `${from}/`, destination: to, statusCode: 301 },
    ]),
    // 2026-12-06〜の短い期間に使っていた「.html」付きURLから転送
    { source: "/index.html", destination: "/", statusCode: 301 },
    ...pages.map((p) => ({ source: `/${p}.html`, destination: `/${p}/`, statusCode: 301 as const })),
  ],
  rewrites: async () => ({
    beforeFiles: [
      { source: "/", destination: "/index.html" },
      ...pages.map((p) => ({ source: `/${p}/`, destination: `/${p}.html` })),
    ],
    afterFiles: [],
    fallback: [],
  }),
  // サイトは 2026-12-06 から検索に公開。決済審査用の2ページだけは引き続き検索に出さない。
  headers: async () =>
    reviewPages.flatMap((p) => [p, `${p}/:path*`]).map((source) => ({
      source,
      headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
    })),
};

export default nextConfig;
