"use client";

import { LifeBuoy, Mail, ShieldCheck } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { appUrl } from "@/lib/app-url";

const FAQ_IDS = [
  "account",
  "publish",
  "contacts",
  "matches",
  "archive",
  "data",
  "cookies",
  "moderation",
] as const;

function HelpContent() {
  const t = useTranslations("Help");
  const locale = useLocale();

  return (
    <div className="mx-auto flex w-full max-w-[82rem] flex-col gap-12 px-5 py-16 sm:px-8 sm:py-20">
      <header className="flex max-w-[64ch] flex-col gap-4 border-b border-border pb-10">
        <p className="label-tech flex items-center gap-2">
          <LifeBuoy aria-hidden="true" className="size-4" strokeWidth={1.75} />
          {t("eyebrow")}
        </p>
        <h1 className="text-h1">{t("title")}</h1>
        <p className="text-lg leading-relaxed text-muted-foreground">
          {t("intro")}
        </p>
      </header>

      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-start">
        <section>
          <div className="divide-y divide-border overflow-hidden rounded-xl border border-border bg-surface shadow-xs">
            {FAQ_IDS.map((id) => (
              <details key={id} className="group px-5 py-5">
                <summary className="cursor-pointer list-none font-medium text-foreground [&::-webkit-details-marker]:hidden">
                  <span className="flex items-start justify-between gap-4">
                    <span className="text-[0.9375rem] leading-relaxed">
                      {t(`faq.${id}.question`)}
                    </span>
                    <span
                      aria-hidden="true"
                      className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full border border-border text-base leading-none text-muted-foreground transition-transform group-open:rotate-45 motion-reduce:transition-none"
                    >
                      +
                    </span>
                  </span>
                </summary>
                <p className="mt-3 max-w-[65ch] text-sm leading-relaxed text-muted-foreground">
                  {t(`faq.${id}.answer`)}
                </p>
              </details>
            ))}
          </div>
        </section>

        <aside className="flex flex-col gap-4 lg:sticky lg:top-24">
          <div className="rounded-xl border border-border bg-surface p-5 shadow-xs">
            <h2 className="font-heading text-base font-semibold">
              {t("contactTitle")}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {t("contactBody")}
            </p>

            <div className="mt-5 flex flex-col gap-3 text-sm">
              <a
                href={`mailto:${t("supportEmail")}`}
                className="flex items-start gap-2 text-foreground hover:text-primary"
              >
                <Mail
                  aria-hidden="true"
                  className="mt-0.5 size-4 text-muted-foreground"
                  strokeWidth={1.75}
                />
                <span>
                  <span className="block text-xs text-muted-foreground">
                    {t("supportLabel")}
                  </span>
                  {t("supportEmail")}
                </span>
              </a>
              <a
                href={`mailto:${t("privacyEmail")}`}
                className="flex items-start gap-2 text-foreground hover:text-primary"
              >
                <ShieldCheck
                  aria-hidden="true"
                  className="mt-0.5 size-4 text-muted-foreground"
                  strokeWidth={1.75}
                />
                <span>
                  <span className="block text-xs text-muted-foreground">
                    {t("privacyLabel")}
                  </span>
                  {t("privacyEmail")}
                </span>
              </a>
            </div>

            <p className="mt-4 text-xs text-muted-foreground">
              {t("responseTime")}
            </p>
          </div>

          <nav
            aria-label={t("legalLinksTitle")}
            className="flex flex-col gap-2 rounded-xl border border-border bg-surface p-5 text-sm shadow-xs"
          >
            <h2 className="font-heading text-base font-semibold">
              {t("legalLinksTitle")}
            </h2>
            <Link
              href={locale === "en" ? "/legal/privacy" : "/legal/privacidade"}
              className="w-fit text-muted-foreground hover:text-foreground"
            >
              {t("privacyLink")}
            </Link>
            <Link
              href={locale === "en" ? "/legal/terms" : "/legal/termos"}
              className="w-fit text-muted-foreground hover:text-foreground"
            >
              {t("termsLink")}
            </Link>
            <a
              href={appUrl(`/${locale}/account`)}
              className="w-fit text-muted-foreground hover:text-foreground"
            >
              {t("accountCta")}
            </a>
          </nav>
        </aside>
      </div>
    </div>
  );
}

export { HelpContent };
