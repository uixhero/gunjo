// Shared privacy-policy body (SSOT for the policy text). Excludes the
// page-level container + <h1> (the /privacy page supplies its own). (#555)
//
// ⚠️ 本文は 2026年7月 のまま（先行登録フォームを前提に書かれています）。⭐ フォームそのものは
//    2026-09-20 に下げました（#874 の PR）＝そのときリンクだけ外し、本文は一字も変えていません。
//    ⛔ ここの文面を勝手に書き換えないこと＝法務の文書で、書き直すかどうかは KeEem の判断です。
// ⭐ 2026-12-14：「3. 外部サービスの利用」から Brevo の2文だけを外しました（👤KeEem 2026-12-13「両方直す」
//    ＝new-4px DECISIONS.md）。預かる画面が無くなり、Brevo も使っていないため。ほかの節の本文は変えていません。

export function PrivacyPolicyBody() {
    return (
        <div className="space-y-8">
            {/* ⚠️ 最終更新の日付は仮＝PR を作った日。マージの日に直すこと。 */}
            <p className="text-sm text-muted-foreground">最終更新：2026年12月14日</p>

            <p className="leading-relaxed text-muted-foreground">
                4px合同会社（以下「当社」）は、GunjoUI（gunjo.jp、以下「本サイト」）における個人情報の取り扱いについて、以下のとおり定めます。本ポリシーは主に、本サイトの先行登録フォーム（
                {/* ⛔ /pack へのリンクは張りません＝2026-09-20 にそのページを下げたので 404 です。
                    文字としての `/pack` は本文の一部なので残してあります（上のコメント参照）。 */}
                <code className="rounded bg-muted px-1 text-sm">/pack</code>
                ）でお預かりする情報を対象とします。
            </p>

            <section className="space-y-2">
                <h2 className="text-xl font-semibold">1. 取得する情報</h2>
                <p className="leading-relaxed text-muted-foreground">
                    先行登録フォームでは、メールアドレスと、任意でお答えいただくアンケート（業界・目的・役割・いま困っていること）を取得します。それ以外に、本サイトの利用状況を把握するためのアクセス解析情報を取得することがあります（下記5.）。
                </p>
            </section>

            <section className="space-y-2">
                <h2 className="text-xl font-semibold">2. 利用目的</h2>
                <p className="leading-relaxed text-muted-foreground">
                    取得した情報は、次の目的にのみ利用します。
                </p>
                <ul className="list-disc space-y-1 pl-6 text-muted-foreground">
                    <li>「AI指示書パック」のお届け</li>
                    <li>新しいパック・新機能・関連サービスに関するお知らせの配信</li>
                    <li>いただいたご回答をもとにした、提供内容の改善</li>
                </ul>
            </section>

            <section className="space-y-2">
                <h2 className="text-xl font-semibold">3. 外部サービスの利用</h2>
                <p className="leading-relaxed text-muted-foreground">
                    当社は、上記の利用目的以外で個人情報を第三者に提供・販売することはありません。
                </p>
            </section>

            <section className="space-y-2">
                <h2 className="text-xl font-semibold">4. 配信停止・削除</h2>
                <p className="leading-relaxed text-muted-foreground">
                    メールの配信は、配信メール内の配信停止リンクからいつでも解除できます。登録情報の削除をご希望の場合は、下記のお問い合わせ窓口までご連絡ください。
                </p>
            </section>

            <section className="space-y-2">
                <h2 className="text-xl font-semibold">5. アクセス解析</h2>
                <p className="leading-relaxed text-muted-foreground">
                    本サイトでは、利用状況の把握のためにアクセス解析ツール（Vercel Analytics、Google Analytics 等）を利用することがあります。これらは個人を特定しない形で統計的に利用されます。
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
