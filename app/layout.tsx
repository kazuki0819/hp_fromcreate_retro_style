import type { Metadata } from 'next';

// 公開ページは public/ の静的HTML（2026-12 リニューアル）。
// この layout を使うのは、決済審査用の2ページ（/legal-tokushoho-for-review/・/flow-price-for-review/）だけ。
// 審査用ページは全画面を自前のスタイルで描くので、ここでは共通の見た目を持たせない。
export const metadata: Metadata = {
  title: 'FR0M CREATE',
  robots: {
    index: false,
    follow: false,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}
