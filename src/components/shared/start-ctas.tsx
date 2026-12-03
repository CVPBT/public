import { ArrowRight } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { appUrl } from "@/lib/app-url";

async function StartCtas() {
  const t = await getTranslations("HomePage");
  const locale = await getLocale();
  const signUpHref = appUrl(`/${locale}/sign-up`);

  const sides = [
    {
      label: t("startSupplyLabel"),
      title: t("missionSupplyAction"),
      note: t("supplyNote"),
    },
    {
      label: t("startDemandLabel"),
      title: t("missionDemandAction"),
      note: t("demandNote"),
    },
  ];

  return (
    <section className="relative overflow-hidden border-b border-footer-border bg-footer text-footer-foreground">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_0%,rgba(73,199,253,0.12),transparent_55%)]"
      />

      <div className="relative mx-auto grid max-w-[82rem] gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-16">
        <div>
          <p className="label-tech text-accent">{t("startEyebrow")}</p>
          <h2 className="mt-4 max-w-[14ch] text-h2 text-footer-foreground">
            {t("startTitle")}
          </h2>
          <p className="mt-3 max-w-[38ch] text-footer-muted">
            {t("startBody")}
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {sides.map((side) => (
            <a
              key={side.title}
              href={signUpHref}
              className="group flex flex-col rounded-xl border border-footer-border bg-white/[0.04] p-6 transition-colors hover:border-accent/50 hover:bg-white/[0.07]"
            >
              <span className="label-tech text-footer-muted">{side.label}</span>
              <span className="mt-2 font-heading text-2xl font-semibold text-footer-foreground">
                {side.title}
              </span>
              <span className="mt-2 text-sm leading-relaxed text-footer-muted">
                {side.note}
              </span>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-accent">
                {t("startCta")}
                <ArrowRight
                  aria-hidden="true"
                  className="size-3.5 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none"
                />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export { StartCtas };
