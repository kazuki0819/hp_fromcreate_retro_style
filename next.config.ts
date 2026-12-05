import type { NextConfig } from "next";

// 旧サイト（Next.js のページ）から新サイト（public/ の静的HTML）への 301 転送。
// 決済審査用の /legal-tokushoho-for-review/ と /flow-price-for-review/ は Next.js のページのまま残すので、ここには入れない。
const oldToNew: [string, string][] = [
  ["/service", "/#service"],
  ["/service/video", "/video.html"],
  ["/service/sns", "/sns.html"],
  ["/service/community", "/event.html"],
  ["/service/school", "/"], // AEスクールのページは新サイトにないため、トップへ
  ["/works", "/works.html"],
  ["/about", "/about.html"],
  ["/flow-price", "/flow-price.html"],
  ["/faq", "/faq.html"],
  ["/contact", "/contact.html"],
  ["/privacy", "/privacy.html"],
  ["/legal-tokushoho", "/legal.html"],
];

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
  redirects: async () =>
    oldToNew.flatMap(([from, to]) => [
      { source: from, destination: to, statusCode: 301 },
      { source: `${from}/`, destination: to, statusCode: 301 },
    ]),
  rewrites: async () => ({
    // トップ（/）は public/index.html を表示する
    beforeFiles: [{ source: "/", destination: "/index.html" }],
    afterFiles: [],
    fallback: [],
  }),
  headers: async () => [
    {
      source: "/:path*",
      headers: [
        {
          key: "X-Robots-Tag",
          value: "noindex, nofollow",
        },
      ],
    },
  ],
};

export default nextConfig;
