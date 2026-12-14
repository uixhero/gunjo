import type { Metadata } from "next";
import { absoluteUrl } from "@/lib/seo/page-metadata";
import { PrivacyPolicyBody } from "./PrivacyContent";

// Privacy policy. Written primarily to cover the pre-registration form that
// used to live at /pack (email + minimal survey; sent via Brevo until the form was removed).
// 2026-12-14: the Brevo sentences were removed from section 3 (PrivacyContent.tsx).
// ⚠️ そのフォームは 2026-09-20 に下げました＝本文は当時のまま（PrivacyContent.tsx の頭注参照）。
// Intentionally short and plain. Operator: 4px合同会社 (4px LLC). (#555, TASK-7)
//
// NOTE(KeEem): if you want a dedicated contact email on this page, add it in
// the「お問い合わせ」section; it currently routes to the uixhero.com contact
// window rather than inventing an address.

export const metadata: Metadata = {
    title: "プライバシーポリシー — GunjoUI",
    description:
        "GunjoUI（gunjo.jp）における個人情報の取り扱いについて。運営者は4px合同会社。",
    alternates: { canonical: absoluteUrl("/privacy") },
};

export default function PrivacyPage() {
    return (
        <div className="container py-16 sm:py-20">
            <article className="mx-auto max-w-reading space-y-8">
                <header>
                    <h1 className="text-3xl font-bold tracking-tight">
                        プライバシーポリシー
                    </h1>
                </header>
                <PrivacyPolicyBody />
            </article>
        </div>
    );
}
