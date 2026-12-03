import { cn } from "cn";
import { ArrowRight, Package, Warehouse, Wrench } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { MatchPreview } from "@/components/shared/match-preview";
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
    pathKey: "home",
    title: t("title"),
    description: t("description"),
  });
}

export default async function HomePage() {
  const t = await getTranslations("HomePage");
  const about = await getTranslations("About");
  const locale = await getLocale();
  const routes = siteRoutes(locale);

  const values = [
    [about("value1Title"), about("value1Body")],
    [about("value2Title"), about("value2Body")],
    [about("value3Title"), about("value3Body")],
  ] as const;

  const steps = [
    { title: t("step1Title"), body: t("step1Body") },
    { title: t("step2Title"), body: t("step2Body") },
    { title: t("step3Title"), body: t("step3Body") },
  ];

  const useCases = [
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
  ];

  const cncTags = [t("cat1Tag1"), t("cat1Tag2"), t("cat1Tag3")];
  const storageTags = [t("cat2Tag1"), t("cat2Tag2"), t("cat2Tag3")];
  const equipmentTags = [t("cat3Tag1"), t("cat3Tag2"), t("cat3Tag3")];

  return (
    <div>
      <section className="relative flex min-h-[calc(100dvh-4.5rem)] items-center overflow-hidden border-b border-footer-border bg-footer text-footer-foreground">
        <div aria-hidden="true" className="absolute inset-0">
          <Image
            src="/images/hero-industrial-park.webp"
            alt=""
            fill
            priority
            fetchPriority="high"
            sizes="100vw"
            className="object-cover object-[62%_center]"
          />
          <div className="absolute inset-0 bg-footer/40 lg:bg-transparent" />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(7,24,45,0.96)_0%,rgba(7,24,45,0.68)_30%,rgba(7,24,45,0.34)_55%,rgba(7,24,45,0.08)_80%,transparent_100%)]" />
          <div className="absolute inset-0 bg-gradient-to-t from-footer/55 via-transparent to-transparent" />
        </div>

        <div className="relative mx-auto grid w-full max-w-[82rem] items-center gap-12 px-5 pt-14 pb-16 sm:px-8 sm:pt-16 lg:grid-cols-[minmax(0,1.02fr)_minmax(0,0.98fr)] lg:gap-16 lg:pt-20 lg:pb-24">
          <div className="hero-rise min-w-0">
            <h1 className="text-display text-footer-foreground">
              <span className="block">{t("heroTitleLine1")}</span>
              <span className="block">
                {t("heroTitleLine2Lead")}{" "}
                <span className="text-accent">{t("heroTitleLine2Accent")}</span>
              </span>
            </h1>

            <p className="mt-6 max-w-[36ch] text-lg leading-relaxed text-footer-muted sm:text-xl">
              {t("subtitle")}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={appUrl(`/${locale}/sign-up`)}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-accent px-5 text-sm font-medium text-accent-foreground transition-colors hover:bg-accent/90 active:translate-y-px"
              >
                {t("createCompanyAccount")}
                <ArrowRight aria-hidden="true" className="size-4" />
              </a>
              <Link
                href="/#how-it-works"
                className="inline-flex h-11 items-center justify-center rounded-md border border-footer-foreground/25 px-5 text-sm font-medium text-footer-foreground transition-colors hover:bg-footer-foreground/10 active:translate-y-px"
              >
                {t("howItWorksCta")}
              </Link>
            </div>
          </div>

          <div className="hero-rise hero-rise-delayed min-w-0 lg:pl-8">
            <MatchPreview badge="100%" />
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden border-b border-border bg-background text-foreground">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_78%_45%,rgba(73,199,253,0.14),transparent_55%)]"
        />
        <svg
          aria-hidden="true"
          viewBox="0 0 720 520"
          fill="none"
          className="pointer-events-none absolute top-1/2 right-[-10rem] hidden h-[42rem] w-[54rem] -translate-y-1/2 lg:block"
        >
          <g className="text-primary/15" stroke="currentColor" strokeWidth="1">
            <path d="M76 360 L214 250 L342 304 L474 180 L640 244" />
            <path d="M214 250 L268 112 L474 180" />
            <path d="M342 304 L382 430 L560 392 L640 244" />
            <path d="M474 180 L560 392" />
            <path d="M76 360 L150 456 L382 430" />
          </g>
          <g className="text-accent/50" fill="currentColor">
            <circle cx="76" cy="360" r="5" />
            <circle cx="214" cy="250" r="9" />
            <circle cx="342" cy="304" r="5" />
            <circle cx="474" cy="180" r="10" />
            <circle cx="640" cy="244" r="5" />
            <circle cx="268" cy="112" r="6" />
            <circle cx="382" cy="430" r="6" />
            <circle cx="560" cy="392" r="6" />
            <circle cx="150" cy="456" r="4" />
          </g>
          <g
            className="text-primary/25"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            opacity="0.7"
          >
            <circle cx="474" cy="180" r="22" />
            <circle cx="214" cy="250" r="18" />
            <circle cx="560" cy="392" r="15" />
          </g>
        </svg>

        <div className="relative mx-auto max-w-[82rem] px-5 py-20 sm:px-8 sm:py-24">
          <p className="label-tech text-accent">{t("purposeEyebrow")}</p>
          <h2 className="mt-6 max-w-[68rem] text-[clamp(2rem,4vw,3rem)] leading-[1.12] font-semibold tracking-[-0.012em] text-balance text-foreground">
            {t("purposeStatementLead")}{" "}
            <span className="text-accent-strong">
              {t("purposeStatementAccent")}
            </span>
          </h2>

          <div className="mt-12 grid border-t border-border sm:grid-cols-2">
            <a
              href={appUrl(`/${locale}/sign-up`)}
              className="group flex items-start justify-between gap-6 py-6 sm:pr-12"
            >
              <span>
                <span className="label-tech text-muted-foreground">
                  {t("supplyEyebrow")}
                </span>
                <span className="mt-2 block font-heading text-2xl font-semibold text-foreground">
                  {t("supplyCta")}
                </span>
                <span className="mt-1 block text-sm text-muted-foreground">
                  {t("supplyNote")}
                </span>
              </span>
              <span className="mt-1 grid size-10 shrink-0 place-items-center rounded-full border border-border text-primary transition-colors group-hover:border-accent/60 group-hover:bg-accent/10">
                <ArrowRight
                  aria-hidden="true"
                  className="size-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
                />
              </span>
            </a>

            <a
              href={appUrl(`/${locale}/sign-up`)}
              className="group flex items-start justify-between gap-6 border-t border-border py-6 sm:border-t-0 sm:border-l sm:pl-12"
            >
              <span>
                <span className="label-tech text-muted-foreground">
                  {t("demandEyebrow")}
                </span>
                <span className="mt-2 block font-heading text-2xl font-semibold text-foreground">
                  {t("demandCta")}
                </span>
                <span className="mt-1 block text-sm text-muted-foreground">
                  {t("demandNote")}
                </span>
              </span>
              <span className="mt-1 grid size-10 shrink-0 place-items-center rounded-full border border-border text-primary transition-colors group-hover:border-accent/60 group-hover:bg-accent/10">
                <ArrowRight
                  aria-hidden="true"
                  className="size-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
                />
              </span>
            </a>
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-surface">
        <div className="mx-auto max-w-[82rem] px-5 py-20 sm:px-8 sm:py-24">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-20">
            <div>
              <p className="label-tech">{t("aboutEyebrow")}</p>
              <h2 className="mt-5 max-w-[13ch] text-[clamp(2.25rem,4.2vw,3.5rem)] leading-[1.02] font-semibold tracking-[-0.012em] text-balance">
                {t("aboutTitle")}
              </h2>
              <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-muted-foreground">
                {t("aboutBody")}
              </p>
              <Link
                href={routes.about}
                className="mt-6 inline-flex w-fit items-center gap-2 text-sm font-medium text-primary underline-offset-4 hover:underline"
              >
                {t("aboutCta")}
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            </div>

            <ul className="divide-y divide-border border-y border-border lg:self-end">
              {values.map(([title, body]) => (
                <li
                  key={title}
                  className="grid gap-2 py-5 sm:grid-cols-[9rem_minmax(0,1fr)] sm:items-baseline sm:gap-6"
                >
                  <h3 className="text-h3">{title}</h3>
                  <p className="max-w-[46ch] text-sm leading-relaxed text-muted-foreground">
                    {body}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-background">
        <div className="mx-auto max-w-[82rem] px-5 py-20 sm:px-8 sm:py-24">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-[54ch]">
              <h2 className="text-h1">{t("categoriesTitle")}</h2>
              <p className="mt-3 max-w-[52ch] text-muted-foreground">
                {t("categoriesBody")}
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

          <div className="mt-10 grid gap-4 lg:grid-cols-12">
            <Link
              href={routes.platform}
              className="group relative min-h-[26rem] overflow-hidden rounded-xl border border-border bg-footer lg:col-span-7 lg:row-span-2 lg:min-h-[27rem]"
            >
              <Image
                src="/images/cnc-machining.webp"
                alt={t("imageAlt")}
                fill
                sizes="(min-width: 1024px) 56vw, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:transition-none"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-footer via-footer/45 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                <p className="font-mono text-[10px] tracking-[0.12em] text-accent uppercase">
                  01 / {t("cat1Kicker")}
                </p>
                <h3 className="mt-2 font-heading text-3xl font-semibold text-footer-foreground sm:text-4xl">
                  {t("cat1Name")}
                </h3>
                <p className="mt-2 max-w-[38ch] text-sm leading-relaxed text-footer-muted">
                  {t("cat1Body")}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {cncTags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-sm border border-footer-border bg-footer/35 px-2 py-1 font-mono text-[9px] tracking-[0.08em] text-footer-foreground uppercase"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-footer-foreground">
                  {t("platformCta")}
                  <ArrowRight
                    aria-hidden="true"
                    className="size-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
                  />
                </span>
              </div>
            </Link>

            <Link
              href={routes.platform}
              className="group flex min-h-[13rem] flex-col justify-between rounded-xl border border-border bg-surface-subtle p-6 transition-colors hover:border-primary/30 sm:p-7 lg:col-span-5"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="grid size-10 place-items-center rounded-md bg-surface text-primary">
                    <Warehouse
                      aria-hidden="true"
                      className="size-4"
                      strokeWidth={1.6}
                    />
                  </span>
                  <h3 className="mt-4 text-h3">{t("cat2Name")}</h3>
                  <p className="mt-2 max-w-[40ch] text-sm leading-relaxed text-muted-foreground">
                    {t("cat2Body")}
                  </p>
                </div>
                <ArrowRight
                  aria-hidden="true"
                  className="mt-1 size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
                />
              </div>

              <div className="mt-6 flex items-end gap-1.5" aria-hidden="true">
                {[36, 52, 44, 68, 58, 76, 64, 84].map((height, index) => (
                  <span
                    key={height}
                    className={cn(
                      "w-4 rounded-t-sm bg-primary/15",
                      index === 5 && "bg-accent",
                    )}
                    style={{ height: `${height}px` }}
                  />
                ))}
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {storageTags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-sm border border-border bg-surface px-2 py-1 font-mono text-[9px] tracking-[0.08em] text-muted-foreground uppercase"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </Link>

            <Link
              href={routes.platform}
              className="group relative flex min-h-[13rem] flex-col justify-between overflow-hidden rounded-xl bg-footer p-6 text-footer-foreground sm:p-7 lg:col-span-5"
            >
              <Wrench
                aria-hidden="true"
                className="absolute -right-6 -bottom-8 size-40 text-white/5"
                strokeWidth={1}
              />
              <div className="relative">
                <span className="grid size-10 place-items-center rounded-md border border-footer-border bg-white/5 text-accent">
                  <Wrench
                    aria-hidden="true"
                    className="size-4"
                    strokeWidth={1.6}
                  />
                </span>
                <h3 className="mt-4 text-h3 text-footer-foreground">
                  {t("cat3Name")}
                </h3>
                <p className="mt-2 max-w-[40ch] text-sm leading-relaxed text-footer-muted">
                  {t("cat3Body")}
                </p>
              </div>
              <div className="relative mt-6 flex flex-wrap gap-2">
                {equipmentTags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-sm border border-footer-border px-2 py-1 font-mono text-[9px] tracking-[0.08em] text-footer-muted uppercase"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </Link>
          </div>
        </div>
      </section>

      <section
        id="how-it-works"
        className="relative scroll-mt-24 overflow-hidden border-b border-footer-border bg-footer text-footer-foreground"
      >
        <div
          aria-hidden="true"
          className="blueprint-grid blueprint-grid-inverse absolute inset-0"
        />

        <div className="relative mx-auto max-w-[82rem] px-5 py-20 sm:px-8 sm:py-24">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
            <div>
              <h2 className="text-h1 text-footer-foreground">
                {t("howTitle")}
              </h2>
              <p className="mt-4 max-w-[44ch] text-footer-muted">
                {t("howBody")}
              </p>
              <Link
                href={routes.platform}
                className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-accent underline-offset-4 hover:underline"
              >
                {t("platformCta")}
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            </div>

            <ol className="border-t border-footer-border">
              {steps.map((step, index) => (
                <li
                  key={step.title}
                  className="grid gap-3 border-b border-footer-border py-6 sm:grid-cols-[4rem_minmax(0,1fr)] sm:gap-6"
                >
                  <span className="font-heading text-3xl leading-none text-accent tabular-nums">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="text-xl font-semibold text-footer-foreground">
                      {step.title}
                    </h3>
                    <p className="mt-1 max-w-[48ch] text-sm leading-relaxed text-footer-muted">
                      {step.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-background">
        <div className="mx-auto max-w-[82rem] px-5 py-20 sm:px-8 sm:py-24">
          <div className="max-w-[56ch]">
            <h2 className="text-h1">{t("useCasesTitle")}</h2>
            <p className="mt-3 text-muted-foreground">{t("useCasesBody")}</p>
          </div>

          <div className="mt-10 grid border-y border-border md:grid-cols-3">
            {useCases.map((useCase, index) => {
              const Icon = useCase.icon;

              return (
                <article
                  key={useCase.title}
                  className={cn(
                    "p-6 sm:p-8",
                    index === 1 && "bg-surface-subtle",
                    index > 0 &&
                      "border-t border-border md:border-t-0 md:border-l",
                  )}
                >
                  <span className="grid size-10 place-items-center rounded-md bg-surface text-primary">
                    <Icon
                      aria-hidden="true"
                      className="size-4"
                      strokeWidth={1.6}
                    />
                  </span>
                  <h3 className="mt-6 text-h3">{useCase.title}</h3>
                  <p className="mt-2 max-w-[38ch] text-sm leading-relaxed text-muted-foreground">
                    {useCase.body}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-footer text-footer-foreground">
        <div
          aria-hidden="true"
          className="blueprint-grid blueprint-grid-inverse absolute inset-0"
        />

        <div className="relative mx-auto flex max-w-[82rem] flex-col gap-10 px-5 py-20 sm:px-8 sm:py-24 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="max-w-[16ch] text-h1 text-footer-foreground">
              {t("ctaTitle")}
            </h2>
            <p className="mt-4 max-w-[52ch] text-footer-muted">
              {t("ctaBody")}
            </p>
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
        </div>
      </section>
    </div>
  );
}
