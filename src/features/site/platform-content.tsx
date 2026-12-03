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

  return (
    <div className="mx-auto w-full max-w-[78rem] px-5 py-12 sm:px-8 sm:py-16">
      <header className="max-w-[70ch] border-b border-border pb-10">
        <p className="label-tech flex items-center gap-3">
          <span aria-hidden="true" className="h-0.5 w-8 bg-primary" />
          {t("eyebrow")}
        </p>
        <h1 className="mt-5 text-h1">{t("title")}</h1>
        <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
          {t("intro")}
        </p>
      </header>

      <section className="border-b border-border py-14">
        <div className="max-w-[58ch]">
          <h2 className="text-h2">{t("categoriesTitle")}</h2>
          <p className="mt-3 text-muted-foreground">{t("categoriesBody")}</p>
        </div>

        <div className="mt-8 grid gap-px overflow-hidden border border-border bg-border md:grid-cols-3">
          {categories.map((category) => {
            const Icon = category.icon;

            return (
              <article
                key={category.title}
                className="flex flex-col gap-5 bg-surface p-6 sm:p-7"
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

      <section className="grid gap-px border-b border-border bg-border py-14 md:grid-cols-3 md:border-0">
        {[
          {
            icon: Radar,
            title: t("matchTitle"),
            body: t("matchBody"),
          },
          {
            icon: LockKeyhole,
            title: t("contactTitle"),
            body: t("contactBody"),
          },
          {
            icon: CalendarDays,
            title: t("availabilityTitle"),
            body: t("availabilityBody"),
          },
        ].map((item) => {
          const Icon = item.icon;

          return (
            <article key={item.title} className="bg-background p-6 sm:p-7">
              <span className="grid size-10 place-items-center rounded-md border border-border bg-surface text-primary">
                <Icon aria-hidden="true" className="size-4" strokeWidth={1.6} />
              </span>
              <h2 className="mt-4 text-h3">{item.title}</h2>
              <p className="mt-2 max-w-[44ch] text-sm leading-relaxed text-muted-foreground">
                {item.body}
              </p>
            </article>
          );
        })}
      </section>

      <section className="mt-14 flex flex-col gap-6 border-l-4 border-accent bg-surface p-7 sm:flex-row sm:items-end sm:justify-between sm:p-10">
        <div>
          <h2 className="max-w-[24ch] text-h2">{t("ctaTitle")}</h2>
          <p className="mt-3 max-w-[52ch] text-muted-foreground">
            {t("ctaBody")}
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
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
      </section>
    </div>
  );
}

export { PlatformContent };
