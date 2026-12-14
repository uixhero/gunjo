// Shared privacy-policy body (SSOT for the policy text). Excludes the
// page-level container + <h1> (the /privacy page supplies its own). (#555)
//
// ⭐ 2026-12-14：本文を今のサイトに合わせました（👤KeEem 2026-12-14「gunjo の /privacy の古い節も直して」）。
//    先行登録フォーム（/pack）は 2026-09-20 の #1018 で外し、メール配信もしていないため、
//    はじめの文・1・2・4節からフォームと配信の前提を外しました。第3節の Brevo の文は #1075 で外しています。
//    あわせて第3節の見出しを中身（第三者提供）に合わせ、第5節の「等」「ことがあります」を実際の2つに言い切りました。
//    書いてよいのは、コードで確かめた実際の取得と外部サービスだけです（アクセス解析＝app/layout.tsx の
//    Vercel Analytics と、NEXT_PUBLIC_GTM_ID があるときの Google Tag Manager 経由の GA4）。
//    ⛔ ここの文面を勝手に書き換えないこと＝法務の文書で、書き直すかどうかは KeEem の判断です。

export function PrivacyPolicyBody() {
    return (
        <div className="space-y-8">
            {/* ⚠️ 最終更新の日付は仮＝PR を作った日。マージの日に直すこと。 */}
            <p className="text-sm text-muted-foreground">最終更新：2026年12月14日</p>

            <p className="leading-relaxed text-muted-foreground">
                4px合同会社（以下「当社」）は、GunjoUI（gunjo.jp、以下「本サイト」）における個人情報の取り扱いについて、以下のとおり定めます。
            </p>

            <section className="space-y-2">
                <h2 className="text-xl font-semibold">1. 取得する情報</h2>
                <p className="leading-relaxed text-muted-foreground">
                    本サイトには、メールアドレスや氏名を入力する画面はありません。取得するのは、利用状況を把握するためのアクセス解析情報です（下記5.）。
                </p>
            </section>

            <section className="space-y-2">
                <h2 className="text-xl font-semibold">2. 利用目的</h2>
                <p className="leading-relaxed text-muted-foreground">
                    取得した情報は、本サイトの利用状況の把握と改善にのみ利用します。
                </p>
            </section>

            <section className="space-y-2">
                <h2 className="text-xl font-semibold">3. 第三者への提供</h2>
                <p className="leading-relaxed text-muted-foreground">
                    当社は、上記の利用目的以外で個人情報を第三者に提供・販売することはありません。
                </p>
            </section>

            <section className="space-y-2">
                <h2 className="text-xl font-semibold">4. 以前お預かりした情報の削除</h2>
                <p className="leading-relaxed text-muted-foreground">
                    2026年9月まで本サイトにあった先行登録フォームでご登録いただいた情報の削除をご希望の場合は、下記のお問い合わせ窓口までご連絡ください。
                </p>
            </section>

            <section className="space-y-2">
                <h2 className="text-xl font-semibold">5. アクセス解析</h2>
                <p className="leading-relaxed text-muted-foreground">
                    本サイトでは、利用状況の把握のためにアクセス解析ツール（Vercel Analytics、Google Analytics）を利用しています。これらは個人を特定しない形で統計的に利用されます。
                </p>
            </section>

            <section className="space-y-2">
                <h2 className="text-xl font-semibold">6. お問い合わせ</h2>
                <p className="leading-relaxed text-muted-foreground">
                    本ポリシーおよび個人情報の取り扱いに関するお問い合わせは、運営者ウェブサイト{" "}
                    <a
                        href="https://www.uixhero.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline underline-offset-4 hover:text-foreground"
                    >
                        uixhero.com
                    </a>{" "}
                    のお問い合わせ窓口までご連絡ください。
                </p>
            </section>

            <section className="space-y-2">
                <h2 className="text-xl font-semibold">7. 改定</h2>
                <p className="leading-relaxed text-muted-foreground">
                    当社は、必要に応じて本ポリシーを改定することがあります。重要な変更がある場合は、本サイト上でお知らせします。
                </p>
            </section>

            <footer className="border-t border-border/60 pt-4 text-sm text-muted-foreground">
                運営者：4px合同会社（4px LLC）
            </footer>
        </div>
    );
}
