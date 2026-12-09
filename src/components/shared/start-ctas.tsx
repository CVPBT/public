import { cn } from "cn";
import { ArrowRight } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { appUrl } from "@/lib/app-url";

async function StartCtasIntro() {
  const t = await getTranslations("HomePage");

  return (
    <Reveal
      className="mx-auto max-w-[46ch] text-center"
      from="soft"
      amount={0.4}
    >
      <p className="label-tech label-tech-line text-accent">
        {t("startEyebrow")}
      </p>
      <h2 className="mt-3 text-h2 text-footer-foreground">{t("startTitle")}</h2>
      <p className="mt-3 text-footer-muted">{t("startBody")}</p>
    </Reveal>
  );
}

async function StartCtasPanels() {
  const t = await getTranslations("HomePage");
  const locale = await getLocale();
  const signInHref = appUrl(`/${locale}/sign-in`);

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
      panel:
        "border-l border-white/10 bg-[#0b2038] text-footer-foreground hover:bg-[#102c4a]",
      labelClass: "text-accent",
      titleClass: "text-footer-foreground",
      noteClass: "text-footer-muted",
      ctaClass: "text-accent",
    },
  ];

  return (
    <section className="relative" aria-label={t("startTitle")}>
      <div className="mx-auto max-w-[82rem] px-5 pt-8 pb-24 sm:px-8 sm:pt-10 sm:pb-28">
        <Stagger
          className="grid overflow-clip rounded-2xl border border-border lg:grid-cols-2"
          stagger={0.12}
        >
          {sides.map((side) => (
            <StaggerItem key={side.title} scale={0.99} className="flex">
              <a
                href={signInHref}
                className={cn(
                  "group flex flex-1 flex-col p-7 transition-colors sm:p-10 lg:p-12",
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
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

export { StartCtasIntro, StartCtasPanels };
