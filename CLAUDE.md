# FROM CREATE HP プロジェクト 作業ルール

## リポジトリ構成
- origin = kazuki0819/hp_fromcreate_retro_style（本番）

## ブランチ運用
- main ブランチが本番（Vercel Production）
- 開発時は feature/* または fix/* ブランチを切り、main にマージする運用を推奨

## コミット後の push ルール
コミット後は以下のコマンドで push する:

git push origin main

## サイトの作り（2026-12 リニューアル後）
- 公開ページは `public/` の静的HTML（index.html ほか12ページ、assets/、images/）。デザインの原本は
  `~/kaihatsu/fromcreate/02_新デザイン_202612/fromcreate-site`
- Next.js に残っているのは次の3つだけ
  - `app/api/contact`：お問い合わせのメール送信（Resend）
  - `app/legal-tokushoho-for-review`・`app/flow-price-for-review`：決済審査（UnivaPay）用の隠しページ。
    URL・中身・個別の noindex をそのまま残す（2026-12-06 決定）。メニューからはリンクしない
- URLは「.html」なしの「/works/」の形（旧サイトと同じ形）。`next.config.ts` の `pages` で /works/ → works.html を表示し、
  /works.html は /works/ へ 301 転送する。新しいページを足すときは `pages` にも足す
- そのため public/ のHTMLとJSは、デザインの原本から次の点を書き換えてある。原本の修正版を受け取ったら同じ書き換えが必要
  - ページへのリンク・`data-page`：`works.html` → `/works/`、`index.html` → `/`
  - CSS・JS・画像の読み込み先：`assets/…`・`images/…` → `/assets/…`・`/images/…`
- 旧URLからの 301 転送は `next.config.ts` の `oldToNew`
- 2026-12-06 からサイトは検索に公開（公開ページの noindex は外した）。審査用の2ページだけは検索に出さない設定を
  2か所に残す（各ページの metadata の robots、`next.config.ts` の `reviewPages` の X-Robots-Tag）。
  `public/robots.txt` で審査用ページを Disallow しないこと（noindex が読まれなくなる）
- 「株式会社FR0M CREATE」で検索に出すための設定（2026-12-12 クライアントの要望）。原本の修正版で上書きすると消えるので入れ直す
  - index.html：社名入りの title・description・会社情報の構造化データ（JSON-LD）。about.html：社名入りの title・description
  - 全公開ページの canonical、`public/sitemap.xml`（ページを足したら追記。審査用ページは入れない）
  - 会社概要（社名・住所・代表など）が変わったら、index.html の JSON-LD も直す
  - index.html の `google-site-verification` は Google Search Console の所有権確認用。消すと確認が外れるので残す
- サイトのアイコン（タブ・検索結果）は `app/favicon.ico`（2026-12-12 アボカドのロゴ。16/32/48px）。全公開ページの head の
  `<link rel="icon" href="/favicon.ico" sizes="48x48">` も、原本の修正版で上書きしたら入れ直す

## 禁止事項
- ユーザー確認なしでの強制 push（--force）
- 審査用の2ページと `components/ReviewPageNav.tsx` の意図しない変更・削除
