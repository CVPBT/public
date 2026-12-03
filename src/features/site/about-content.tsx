import { ArrowRight, Check } from "lucide-react";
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
    <div className="mx-auto w-full max-w-[78rem] px-5 py-12 sm:px-8 sm:py-16">
      <header className="grid gap-10 border-b border-border pb-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-end">
        <div>
          <p className="label-tech flex items-center gap-3">
            <span aria-hidden="true" className="h-0.5 w-8 bg-primary" />
            {t("eyebrow")}
          </p>
          <h1 className="mt-5 max-w-[20ch] text-h1">{t("title")}</h1>
          <p className="mt-5 max-w-[55ch] text-lg leading-relaxed text-muted-foreground">
            {t("intro")}
          </p>
        </div>

        <figure className="overflow-hidden border border-border bg-surface-subtle">
          <Image
            src="/images/cnc-machining.webp"
            alt={home("imageAlt")}
            width={1600}
            height={817}
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="h-auto w-full object-cover"
          />
          <figcaption className="border-t border-border px-4 py-3 text-xs leading-relaxed text-muted-foreground">
            {home("imageCaption")}
          </figcaption>
        </figure>
      </header>

      <section className="grid gap-10 border-b border-border py-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div>
          <h2 className="text-h2">{t("storyTitle")}</h2>
        </div>
        <div className="flex max-w-[65ch] flex-col gap-4 text-muted-foreground">
          <p className="leading-relaxed">{t("story1")}</p>
          <p className="leading-relaxed">{t("story2")}</p>
        </div>
      </section>

      <section className="grid gap-10 border-b border-border py-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div>
          <p className="label-tech">{t("missionTitle")}</p>
          <p className="mt-4 max-w-[18ch] font-heading text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.08] font-semibold text-balance">
            {t("missionBody")}
          </p>
        </div>
        <div>
          <h2 className="text-h3">{t("valuesTitle")}</h2>
          <ul className="mt-5 divide-y divide-border border-t border-border">
            {values.map((value) => (
              <li key={value.title} className="flex gap-4 py-4">
                <Check
                  aria-hidden="true"
                  className="mt-0.5 size-4 shrink-0 text-primary"
                />
                <div>
                  <h3 className="font-semibold">{value.title}</h3>
                  <p className="mt-1 max-w-[52ch] text-sm leading-relaxed text-muted-foreground">
                    {value.body}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-b border-border py-14">
        <div className="max-w-[54ch]">
          <h2 className="text-h2">{t("modelTitle")}</h2>
          <p className="mt-3 text-muted-foreground">{t("modelBody")}</p>
        </div>
        <ol className="mt-8 grid border-y border-border sm:grid-cols-3">
          {steps.map((step, index) => (
            <li
              key={step.title}
              className="border-b border-border p-6 last:border-b-0 sm:border-r sm:border-b-0 sm:p-8 sm:last:border-r-0"
            >
              <span className="font-heading text-4xl leading-none font-semibold text-primary tabular-nums">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-5 text-h3">{step.title}</h3>
              <p className="mt-2 max-w-[34ch] text-sm leading-relaxed text-muted-foreground">
                {step.body}
              </p>
            </li>
          ))}
        </ol>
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

export { AboutContent };
