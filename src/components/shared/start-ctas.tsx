import { cn } from "cn";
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
      panel: "bg-surface hover:bg-surface-subtle",
      labelClass: "text-primary",
      titleClass: "text-foreground",
      noteClass: "text-muted-foreground",
      ctaClass: "text-primary",
    },
    {
      label: t("startDemandLabel"),
      title: t("missionDemandAction"),
      note: t("demandNote"),
      panel: "bg-footer text-footer-foreground hover:bg-[#0b2038]",
      labelClass: "text-accent",
      titleClass: "text-footer-foreground",
      noteClass: "text-footer-muted",
      ctaClass: "text-accent",
    },
  ];

  return (
    <section className="border-b border-border bg-background">
      <div className="mx-auto max-w-[82rem] px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-[46ch] text-center">
          <p className="label-tech text-primary">{t("startEyebrow")}</p>
          <h2 className="mt-3 text-h2">{t("startTitle")}</h2>
          <p className="mt-3 text-muted-foreground">{t("startBody")}</p>
        </div>

        <div className="mt-10 grid overflow-hidden rounded-2xl border border-border lg:grid-cols-2">
          {sides.map((side) => (
            <a
              key={side.title}
              href={signUpHref}
              className={cn(
                "group flex flex-col p-7 transition-colors sm:p-10 lg:p-12",
                side.panel,
              )}
            >
              <div>
                <p className={cn("label-tech", side.labelClass)}>
                  {side.label}
                </p>
                <p
                  className={cn(
                    "mt-4 font-heading text-3xl font-semibold sm:text-4xl",
                    side.titleClass,
                  )}
                >
                  {side.title}
                </p>
                <p
                  className={cn(
                    "mt-3 max-w-[30ch] leading-relaxed",
                    side.noteClass,
                  )}
                >
                  {side.note}
                </p>
              </div>

              <span
                className={cn(
                  "mt-8 inline-flex items-center gap-2 text-sm font-medium",
                  side.ctaClass,
                )}
              >
                {t("startCta")}
                <ArrowRight
                  aria-hidden="true"
                  className="size-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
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
