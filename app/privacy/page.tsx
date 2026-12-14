import type { Metadata } from "next";
import { absoluteUrl } from "@/lib/seo/page-metadata";
import { PrivacyPolicyBody } from "./PrivacyContent";

// Privacy policy. Originally written for the /pack pre-registration form (removed 2026-09-20, #1018).
// 2026-12-14: the body now describes the site as it is (access analytics only) — see PrivacyContent.tsx.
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
