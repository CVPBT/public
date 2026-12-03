import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { buttonVariants } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { appUrl } from "@/lib/app-url";
import { siteRoutes } from "@/lib/site-routes";

async function AboutContent() {
  const t = await getTranslations("About");
  const home = await getTranslations("HomePage");
  const locale = await getLocale();
  const routes = siteRoutes(locale);

  const values = [
    { title: t("value1Title"), body: t("value1Body") },
    { title: t("value2Title"), body: t("value2Body") },
    { title: t("value3Title"), body: t("value3Body") },
  ];

  const steps = [
    { title: home("step1Title"), body: home("step1Body") },
    { title: home("step2Title"), body: home("step2Body") },
    { title: home("step3Title"), body: home("step3Body") },
  ];

  return (
    <div className="mx-auto w-full max-w-[82rem] px-5 py-16 sm:px-8 sm:py-20">
      <header className="grid gap-10 border-b border-border pb-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-end lg:gap-20">
        <div>
          <p className="label-tech">{t("eyebrow")}</p>
          <h1 className="mt-5 max-w-[16ch] text-h1">{t("title")}</h1>
          <p className="mt-5 max-w-[54ch] text-lg leading-relaxed text-muted-foreground">
            {t("intro")}
          </p>
        </div>

        <div className="rounded-xl bg-footer p-6 text-footer-foreground sm:p-8">
          <p className="label-tech text-footer-muted">{t("missionTitle")}</p>
          <p className="mt-4 max-w-[22ch] font-heading text-2xl leading-[1.08] font-semibold text-balance">
            {t("missionBody")}
          </p>
          <Link
            href={routes.platform}
            className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-accent underline-offset-4 hover:underline"
          >
            {home("platformCta")}
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
      </header>

      <figure className="mt-12 overflow-hidden rounded-xl border border-border bg-surface-subtle">
        <div className="relative aspect-[16/7] min-h-56">
          <Image
            src="/images/cnc-machining.webp"
            alt={home("imageAlt")}
            fill
            sizes="(min-width: 1024px) 82rem, 100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-footer/70 via-transparent to-transparent" />
        </div>
        <figcaption className="border-t border-border px-4 py-3 text-xs leading-relaxed text-muted-foreground">
          {home("imageCaption")}
        </figcaption>
      </figure>

      <section className="grid gap-10 border-b border-border py-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <h2 className="text-h2">{t("storyTitle")}</h2>
        <div className="flex max-w-[65ch] flex-col gap-4 text-muted-foreground">
          <p className="leading-relaxed">{t("story1")}</p>
          <p className="leading-relaxed">{t("story2")}</p>
        </div>
      </section>

      <section className="border-b border-border py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-h2">{t("valuesTitle")}</h2>
          <p className="max-w-[42ch] text-sm leading-relaxed text-muted-foreground">
            {t("valuesIntro")}
          </p>
        </div>

        <ul className="mt-10 grid gap-px overflow-hidden border-y border-border bg-border sm:grid-cols-3">
          {values.map((value) => (
            <li key={value.title} className="bg-background p-6 sm:p-7">
              <span aria-hidden="true" className="block h-0.5 w-7 bg-primary" />
              <h3 className="mt-4 text-h3">{value.title}</h3>
              <p className="mt-2 max-w-[32ch] text-sm leading-relaxed text-muted-foreground">
                {value.body}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-b border-border py-16">
        <div className="max-w-[54ch]">
          <h2 className="text-h2">{t("modelTitle")}</h2>
          <p className="mt-3 text-muted-foreground">{t("modelBody")}</p>
        </div>

        <ol className="mt-8 border-y border-border">
          {steps.map((step, index) => (
            <li
              key={step.title}
              className="grid gap-3 border-b border-border py-6 last:border-b-0 sm:grid-cols-[4rem_minmax(0,1fr)] sm:gap-6"
            >
              <span className="font-heading text-3xl leading-none text-primary tabular-nums">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="text-h3">{step.title}</h3>
                <p className="mt-1 max-w-[52ch] text-sm leading-relaxed text-muted-foreground">
                  {step.body}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-16 flex flex-col gap-6 rounded-xl border-l-4 border-accent bg-surface p-7 shadow-xs sm:flex-row sm:items-end sm:justify-between sm:p-10">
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

export { AboutContent };
