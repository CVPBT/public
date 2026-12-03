import {
  ArrowRight,
  Check,
  ClipboardList,
  Handshake,
  LockKeyhole,
  Radar,
} from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { siteRoutes } from "@/lib/site-routes";

async function HowItWorks() {
  const t = await getTranslations("HomePage");
  const locale = await getLocale();
  const routes = siteRoutes(locale);

  const steps = [
    { title: t("step1Title"), body: t("step1Body") },
    { title: t("step2Title"), body: t("step2Body") },
    { title: t("step3Title"), body: t("step3Body") },
  ];

  const icons = [ClipboardList, Radar, Handshake];
  const stepOneTags = [t("howCard1Tag1"), t("howCard1Tag2"), t("howCard1Tag3")];
  const stepTwoRows = [
    { label: t("howCard2Category"), width: "100%" },
    { label: t("howCard2Capacity"), width: "92%" },
    { label: t("howCard2LeadTime"), width: "84%" },
  ];

  return (
    <section
      id="how-it-works"
      className="relative scroll-mt-24 overflow-hidden border-b border-border bg-surface"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(73,199,253,0.10),transparent_60%)]"
      />

      <div className="relative mx-auto max-w-[82rem] px-5 py-20 sm:px-8 sm:py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-[56ch]">
            <h2 className="text-h1">{t("howTitle")}</h2>
            <p className="mt-3 max-w-[52ch] text-muted-foreground">
              {t("howBody")}
            </p>
          </div>
          <Link
            href={routes.platform}
            className="inline-flex items-center gap-2 text-sm font-medium text-primary underline-offset-4 hover:underline"
          >
            {t("platformCta")}
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>

        <ol className="mt-12 grid gap-4 lg:grid-cols-3 lg:gap-12">
          {steps.map((step, index) => {
            const Icon = icons[index];

            return (
              <li key={step.title} className="relative">
                <div className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[linear-gradient(145deg,rgba(17,40,71,0.98),rgba(7,24,45,0.99))] p-6 text-footer-foreground shadow-panel">
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/35 to-transparent"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute -top-16 -right-16 size-48 rounded-full bg-accent/10 blur-3xl"
                  />

                  <div className="relative flex items-start justify-between gap-4">
                    <span className="font-heading text-5xl leading-none text-accent/75 tabular-nums">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="grid size-10 place-items-center rounded-full border border-white/10 bg-white/5 text-accent">
                      <Icon
                        aria-hidden="true"
                        className="size-4"
                        strokeWidth={1.6}
                      />
                    </span>
                  </div>

                  <h3 className="relative mt-6 font-heading text-2xl font-semibold">
                    {step.title}
                  </h3>
                  <p className="relative mt-2 max-w-[40ch] text-sm leading-relaxed text-footer-muted">
                    {step.body}
                  </p>

                  <div className="relative mt-auto pt-6">
                    {index === 0 ? (
                      <div className="flex flex-wrap gap-2">
                        {stepOneTags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-sm border border-white/10 bg-white/5 px-2 py-1 font-mono text-[9px] tracking-[0.08em] text-footer-muted uppercase"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    ) : null}

                    {index === 1 ? (
                      <div className="space-y-2">
                        {stepTwoRows.map((row) => (
                          <div key={row.label}>
                            <div className="flex items-center justify-between font-mono text-[9px] tracking-[0.08em] text-footer-muted uppercase">
                              <span>{row.label}</span>
                              <Check
                                aria-hidden="true"
                                className="size-3 text-accent"
                                strokeWidth={2}
                              />
                            </div>
                            <div className="mt-1 h-1 overflow-hidden rounded-full bg-white/10">
                              <span
                                className="block h-full rounded-full bg-accent"
                                style={{ width: row.width }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : null}

                    {index === 2 ? (
                      <div className="flex items-center justify-between gap-3 rounded-lg border border-white/10 bg-white/5 px-3 py-2.5">
                        <span className="flex items-center gap-2 text-[11px] text-footer-muted">
                          <LockKeyhole
                            aria-hidden="true"
                            className="size-3.5 text-accent"
                            strokeWidth={1.7}
                          />
                          {t("howCard3Contact")}
                        </span>
                        <ArrowRight
                          aria-hidden="true"
                          className="size-3.5 text-accent"
                        />
                      </div>
                    ) : null}
                  </div>
                </div>

                {index < steps.length - 1 ? (
                  <span
                    aria-hidden="true"
                    className="absolute top-1/2 -right-7 hidden size-8 -translate-y-1/2 place-items-center rounded-full border border-border bg-surface text-primary shadow-xs lg:grid"
                  >
                    <ArrowRight className="size-3.5" />
                  </span>
                ) : null}
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

export { HowItWorks };
