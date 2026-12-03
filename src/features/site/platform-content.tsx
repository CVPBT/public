import {
  ArrowRight,
  CalendarDays,
  Check,
  Cog,
  LockKeyhole,
  Radar,
  Warehouse,
  Wrench,
} from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { MatchPreview } from "@/components/shared/match-preview";
import { buttonVariants } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { appUrl } from "@/lib/app-url";
import { siteRoutes } from "@/lib/site-routes";

async function PlatformContent() {
  const t = await getTranslations("Platform");
  const locale = await getLocale();
  const routes = siteRoutes(locale);

  const categories = [
    {
      icon: Cog,
      title: t("cncTitle"),
      body: t("cncBody"),
      points: [t("cncPoint1"), t("cncPoint2"), t("cncPoint3")],
    },
    {
      icon: Warehouse,
      title: t("storageTitle"),
      body: t("storageBody"),
      points: [t("storagePoint1"), t("storagePoint2"), t("storagePoint3")],
    },
    {
      icon: Wrench,
      title: t("equipmentTitle"),
      body: t("equipmentBody"),
      points: [
        t("equipmentPoint1"),
        t("equipmentPoint2"),
        t("equipmentPoint3"),
      ],
    },
  ];

  const features = [
    { icon: Radar, title: t("matchTitle"), body: t("matchBody") },
    { icon: LockKeyhole, title: t("contactTitle"), body: t("contactBody") },
    {
      icon: CalendarDays,
      title: t("availabilityTitle"),
      body: t("availabilityBody"),
    },
  ];

  return (
    <div className="mx-auto w-full max-w-[82rem] px-5 py-16 sm:px-8 sm:py-20">
      <header className="grid gap-12 border-b border-border pb-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:items-center lg:gap-20">
        <div>
          <p className="label-tech">{t("eyebrow")}</p>
          <h1 className="mt-5 max-w-[14ch] text-h1">{t("title")}</h1>
          <p className="mt-5 max-w-[52ch] text-lg leading-relaxed text-muted-foreground">
            {t("intro")}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={appUrl(`/${locale}/sign-up`)}
              className={buttonVariants({ size: "lg" })}
            >
              {t("ctaPrimary")}
              <ArrowRight aria-hidden="true" className="size-4" />
            </a>
            <Link
              href={routes.contact}
              className={buttonVariants({ variant: "outline", size: "lg" })}
            >
              {t("ctaSecondary")}
            </Link>
          </div>
        </div>

        <MatchPreview />
      </header>

      <section className="border-b border-border py-16">
        <div className="max-w-[58ch]">
          <h2 className="text-h2">{t("categoriesTitle")}</h2>
          <p className="mt-3 text-muted-foreground">{t("categoriesBody")}</p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {categories.map((category) => {
            const Icon = category.icon;

            return (
              <article
                key={category.title}
                className="flex flex-col gap-5 rounded-xl border border-border bg-surface p-6 shadow-xs sm:p-7"
              >
                <span className="grid size-11 place-items-center rounded-md bg-surface-subtle text-primary">
                  <Icon
                    aria-hidden="true"
                    className="size-5"
                    strokeWidth={1.6}
                  />
                </span>
                <div>
                  <h3 className="text-h3">{category.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {category.body}
                  </p>
                </div>
                <ul className="mt-auto flex flex-col gap-2 border-t border-border pt-4 text-sm">
                  {category.points.map((point) => (
                    <li key={point} className="flex gap-2">
                      <Check
                        aria-hidden="true"
                        className="mt-0.5 size-4 shrink-0 text-primary"
                      />
                      <span className="text-muted-foreground">{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </section>

      <section className="border-b border-border py-16">
        <div className="max-w-[56ch]">
          <h2 className="text-h2">{t("featuresTitle")}</h2>
          <p className="mt-3 text-muted-foreground">{t("featuresBody")}</p>
        </div>

        <div className="mt-10 grid gap-px overflow-hidden rounded-xl border border-border bg-border md:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <article key={feature.title} className="bg-surface p-6 sm:p-7">
                <span className="grid size-10 place-items-center rounded-md bg-surface-subtle text-primary">
                  <Icon
                    aria-hidden="true"
                    className="size-4"
                    strokeWidth={1.6}
                  />
                </span>
                <h3 className="mt-4 text-h3">{feature.title}</h3>
                <p className="mt-2 max-w-[44ch] text-sm leading-relaxed text-muted-foreground">
                  {feature.body}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="mt-16 flex flex-col gap-8 overflow-hidden rounded-xl bg-footer p-7 text-footer-foreground sm:p-10 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h2 className="max-w-[24ch] text-h2 text-footer-foreground">
            {t("ctaTitle")}
          </h2>
          <p className="mt-3 max-w-[52ch] text-footer-muted">{t("ctaBody")}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a
            href={appUrl(`/${locale}/sign-up`)}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-accent px-5 text-sm font-medium text-accent-foreground transition-colors hover:bg-accent/90 active:translate-y-px"
          >
            {t("ctaPrimary")}
            <ArrowRight aria-hidden="true" className="size-4" />
          </a>
          <Link
            href={routes.contact}
            className="inline-flex h-11 items-center justify-center rounded-md border border-footer-foreground/25 px-5 text-sm font-medium text-footer-foreground transition-colors hover:bg-footer-foreground/10 active:translate-y-px"
          >
            {t("ctaSecondary")}
          </Link>
        </div>
      </section>
    </div>
  );
}

export { PlatformContent };
