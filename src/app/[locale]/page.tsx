import {
  ArrowDownUp,
  ArrowRight,
  Package,
  Warehouse,
  Wrench,
} from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { buttonVariants } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { appUrl } from "@/lib/app-url";
import { publicPageMetadata } from "@/lib/seo";
import { siteRoutes } from "@/lib/site-routes";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Metadata" });

  return publicPageMetadata({
    locale,
    path: "/",
    title: t("title"),
    description: t("description"),
  });
}

export default async function HomePage() {
  const t = await getTranslations("HomePage");
  const about = await getTranslations("About");
  const locale = await getLocale();
  const routes = siteRoutes(locale);

  const steps = [
    { title: t("step1Title"), body: t("step1Body") },
    { title: t("step2Title"), body: t("step2Body") },
    { title: t("step3Title"), body: t("step3Body") },
  ];

  const categories = [
    { name: t("cat1Name"), body: t("cat1Body") },
    { name: t("cat2Name"), body: t("cat2Body") },
    { name: t("cat3Name"), body: t("cat3Body") },
  ];

  return (
    <div>
      <section className="border-b border-border bg-surface">
        <div className="mx-auto grid max-w-[78rem] items-center gap-10 px-5 pt-10 sm:px-8 sm:pt-14 lg:grid-cols-[minmax(0,1.06fr)_minmax(0,0.94fr)] lg:gap-14 lg:pt-16 xl:gap-20">
          <div className="flex flex-col pb-2 lg:pb-16">
            <p className="label-tech flex items-center gap-3">
              <span aria-hidden="true" className="h-0.5 w-8 bg-primary" />
              {t("eyebrow")}
            </p>

            <h1 className="mt-5 max-w-[15ch] text-display">{t("title")}</h1>

            <p className="mt-5 max-w-[44ch] text-lg leading-relaxed text-muted-foreground sm:text-xl">
              {t("subtitle")}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={appUrl(`/${locale}/sign-up`)}
                className={buttonVariants({ size: "lg" })}
              >
                {t("createCompanyAccount")}
                <ArrowRight aria-hidden="true" className="size-4" />
              </a>
              <Link
                href="/#how-it-works"
                className={buttonVariants({ variant: "outline", size: "lg" })}
              >
                {t("howItWorksCta")}
              </Link>
            </div>

            <div className="mt-10 grid max-w-xl grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2 border-t border-border-strong pt-5 text-center text-[0.625rem] leading-snug font-semibold tracking-[0.06em] text-muted-foreground uppercase sm:flex sm:gap-3 sm:text-[0.6875rem] sm:tracking-[0.1em]">
              <span className="min-w-0 sm:shrink-0">
                {t("boardSupplyLabel")}
              </span>
              <span
                aria-hidden="true"
                className="hidden h-px flex-1 bg-border-strong sm:block"
              />
              <span className="inline-flex shrink-0 items-center justify-self-center gap-1.5 bg-accent px-2 py-1 text-accent-foreground">
                <ArrowDownUp aria-hidden="true" className="size-3.5" />
                {t("boardMatch")}
              </span>
              <span
                aria-hidden="true"
                className="hidden h-px flex-1 bg-border-strong sm:block"
              />
              <span className="min-w-0 sm:shrink-0 sm:text-right">
                {t("boardDemandLabel")}
              </span>
            </div>
          </div>

          <figure className="-mx-5 sm:-mx-8 lg:mx-0 lg:pb-10">
            <div className="relative overflow-hidden bg-surface-subtle">
              <Image
                src="/images/cnc-machining.webp"
                alt={t("imageAlt")}
                width={1600}
                height={817}
                sizes="(min-width: 1024px) 46vw, 100vw"
                loading="eager"
                fetchPriority="high"
                className="h-auto w-full object-cover"
              />
              <span
                aria-hidden="true"
                className="absolute bottom-0 left-0 h-1 w-24 bg-accent"
              />
            </div>
            <figcaption className="flex items-start gap-3 px-5 pt-3 pb-8 text-xs leading-relaxed text-muted-foreground sm:px-8 lg:px-0 lg:pb-0">
              <span
                aria-hidden="true"
                className="mt-2 h-px w-5 shrink-0 bg-accent"
              />
              {t("imageCaption")}
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="border-b border-border">
        <div className="mx-auto grid max-w-[78rem] gap-10 px-5 py-(--section-y) sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div className="flex flex-col items-start">
            <p className="label-tech flex items-center gap-3">
              <span aria-hidden="true" className="h-0.5 w-8 bg-primary" />
              {t("aboutEyebrow")}
            </p>
            <h2 className="mt-6 max-w-[18ch] text-h2">{t("aboutTitle")}</h2>
            <p className="mt-3 max-w-[46ch] text-muted-foreground">
              {t("aboutBody")}
            </p>
            <Link
              href={routes.about}
              className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-primary underline-offset-4 hover:underline"
            >
              {t("aboutCta")}
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>

          <ul className="divide-y divide-border border-y border-border-strong">
            {[
              [about("value1Title"), about("value1Body")],
              [about("value2Title"), about("value2Body")],
              [about("value3Title"), about("value3Body")],
            ].map(([title, body]) => (
              <li
                key={title}
                className="grid gap-2 py-5 sm:grid-cols-[10rem_minmax(0,1fr)] sm:items-baseline sm:gap-6"
              >
                <h3 className="text-h3">{title}</h3>
                <p className="max-w-[46ch] text-sm leading-relaxed text-muted-foreground">
                  {body}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-b border-border">
        <div className="mx-auto max-w-[78rem] px-5 py-(--section-y) sm:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <div className="flex flex-col items-start">
              <span aria-hidden="true" className="h-1 w-10 bg-primary" />
              <h2 className="mt-6 max-w-[16ch] text-h2">
                {t("categoriesTitle")}
              </h2>
              <p className="mt-3 max-w-[42ch] text-muted-foreground">
                {t("categoriesBody")}
              </p>
              <Link
                href={routes.platform}
                className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-primary underline-offset-4 hover:underline"
              >
                {t("platformCta")}
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            </div>

            <ul className="border-t border-border-strong">
              {categories.map((category, index) => (
                <li
                  key={category.name}
                  className="grid gap-2 border-b border-border py-6 sm:grid-cols-[3rem_minmax(0,1fr)] sm:items-baseline sm:gap-6 sm:py-7"
                >
                  <span className="font-heading text-sm font-semibold text-muted-foreground tabular-nums">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-h3">{category.name}</h3>
                    <p className="mt-2 max-w-[58ch] text-sm leading-relaxed text-muted-foreground">
                      {category.body}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section
        id="how-it-works"
        className="scroll-mt-20 border-b border-border bg-surface"
      >
        <div className="mx-auto max-w-[78rem] px-5 py-(--section-y) sm:px-8">
          <div className="max-w-[54ch]">
            <h2 className="text-h2">{t("howTitle")}</h2>
            <p className="mt-3 text-muted-foreground">{t("howBody")}</p>
          </div>

          <ol className="mt-10 grid border-y border-border sm:grid-cols-3">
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
        </div>
      </section>

      <section className="border-b border-border">
        <div className="mx-auto max-w-[78rem] px-5 py-(--section-y) sm:px-8">
          <div className="max-w-[56ch]">
            <h2 className="text-h2">{t("useCasesTitle")}</h2>
            <p className="mt-3 text-muted-foreground">{t("useCasesBody")}</p>
          </div>

          <div className="mt-10 grid gap-px overflow-hidden border border-border bg-border md:grid-cols-3">
            {[
              {
                icon: Package,
                title: t("useCase1Title"),
                body: t("useCase1Body"),
              },
              {
                icon: Warehouse,
                title: t("useCase2Title"),
                body: t("useCase2Body"),
              },
              {
                icon: Wrench,
                title: t("useCase3Title"),
                body: t("useCase3Body"),
              },
            ].map((useCase) => {
              const Icon = useCase.icon;

              return (
                <article
                  key={useCase.title}
                  className="flex flex-col gap-5 bg-surface p-6 sm:p-7"
                >
                  <span className="grid size-10 place-items-center rounded-md bg-surface-subtle text-primary">
                    <Icon
                      aria-hidden="true"
                      className="size-4"
                      strokeWidth={1.6}
                    />
                  </span>
                  <div>
                    <h3 className="text-h3">{useCase.title}</h3>
                    <p className="mt-2 max-w-[40ch] text-sm leading-relaxed text-muted-foreground">
                      {useCase.body}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-surface">
        <div className="mx-auto max-w-[78rem] px-5 py-(--section-y) sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-[54ch]">
              <h2 className="text-h2">{t("newsTitle")}</h2>
              <p className="mt-3 text-muted-foreground">{t("newsBody")}</p>
            </div>
            <Link
              href={routes.news}
              className="inline-flex items-center gap-2 text-sm font-medium text-primary underline-offset-4 hover:underline"
            >
              {t("newsCta")}
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>

          <div className="mt-8 grid gap-px border border-border bg-border md:grid-cols-3">
            {[
              {
                id: "capacidade-ociosa",
                date: t("news1Date"),
                title: t("news1Title"),
                excerpt: t("news1Excerpt"),
              },
              {
                id: "producao-cnc",
                date: t("news2Date"),
                title: t("news2Title"),
                excerpt: t("news2Excerpt"),
              },
              {
                id: "armazenagem",
                date: t("news3Date"),
                title: t("news3Title"),
                excerpt: t("news3Excerpt"),
              },
            ].map((article) => (
              <Link
                key={article.id}
                href={`${routes.news}#${article.id}`}
                className="group flex flex-col gap-3 bg-surface p-6 transition-colors hover:bg-surface-subtle sm:p-7"
              >
                <time className="label-tech">{article.date}</time>
                <h3 className="text-h3 underline-offset-4 group-hover:underline">
                  {article.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {article.excerpt}
                </p>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-3 text-sm font-medium text-primary">
                  {t("newsCta")}
                  <ArrowRight aria-hidden="true" className="size-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-footer text-footer-foreground">
        <div className="mx-auto grid max-w-[78rem] gap-8 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <span aria-hidden="true" className="block h-1 w-10 bg-accent" />
            <h2 className="mt-6 max-w-[24ch] text-h2 text-footer-foreground">
              {t("ctaTitle")}
            </h2>
            <p className="mt-3 max-w-[54ch] text-footer-muted">
              {t("ctaBody")}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={appUrl(`/${locale}/sign-up`)}
              className="inline-flex h-11 items-center justify-center rounded-md bg-accent px-5 text-sm font-medium text-accent-foreground transition-colors hover:bg-accent/90"
            >
              {t("createCompanyAccount")}
              <ArrowRight aria-hidden="true" className="size-4" />
            </a>
            <Link
              href={routes.contact}
              className="inline-flex h-11 items-center justify-center rounded-md border border-footer-foreground/30 px-5 text-sm font-medium text-footer-foreground transition-colors hover:bg-footer-foreground/10"
            >
              {t("talkToUs")}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
