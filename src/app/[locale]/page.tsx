import { cn } from "cn";
import {
  ArrowRight,
  ChevronDown,
  CircleDollarSign,
  Factory,
  Mail,
  UserRound,
  Warehouse,
  Wrench,
} from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { HowItWorks } from "@/components/shared/how-it-works";
import { MatchPreview } from "@/components/shared/match-preview";
import { PurposeFlow } from "@/components/shared/purpose-flow";
import { PurposeStatement } from "@/components/shared/purpose-statement";
import {
  StartCtasIntro,
  StartCtasPanels,
} from "@/components/shared/start-ctas";
import { Link } from "@/i18n/navigation";
import { appUrl } from "@/lib/app-url";
import { absoluteUrl, publicPageMetadata, siteUrl } from "@/lib/seo";

type Props = {
  params: Promise<{ locale: string }>;
};

const faqIds = [
  "pricing",
  "access",
  "team",
  "both",
  "matches",
  "privacy",
] as const;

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
  const faq = await getTranslations("HomeFaq");
  const contact = await getTranslations("Contact");
  const about = await getTranslations("About");
  const locale = await getLocale();

  const organizationId = `${siteUrl()}/#organization`;
  const websiteId = `${siteUrl()}/#website`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": organizationId,
        name: "CapCapacity",
        url: siteUrl(),
        logo: absoluteUrl("/brand/logo.png"),
        image: absoluteUrl("/images/cnc-machining.webp"),
        email: contact("generalEmail"),
        description: t("subtitle"),
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        name: "CapCapacity",
        url: siteUrl(),
        publisher: { "@id": organizationId },
        inLanguage: ["pt-PT", "en-GB"],
      },
      {
        "@type": "WebPage",
        "@id": `${siteUrl()}/${locale}#webpage`,
        url: `${siteUrl()}/${locale}`,
        name: "CapCapacity",
        isPartOf: { "@id": websiteId },
        about: { "@id": organizationId },
        inLanguage: locale === "en" ? "en-GB" : "pt-PT",
        description: t("subtitle"),
      },
      {
        "@type": "FAQPage",
        "@id": `${siteUrl()}/${locale}#faq`,
        mainEntity: faqIds.map((id) => ({
          "@type": "Question",
          name: faq(`items.${id}.question`),
          acceptedAnswer: {
            "@type": "Answer",
            text: faq(`items.${id}.answer`),
          },
        })),
      },
    ],
  };

  const useCases = [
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
    {
      icon: CircleDollarSign,
      title: t("useCase4Title"),
      body: t("useCase4Body"),
    },
  ];

  const signInHref = appUrl(`/${locale}/sign-in`);
  const contactSubject = encodeURIComponent(contact("emailSubject"));

  const contactChannels = [
    {
      icon: Mail,
      title: contact("generalTitle"),
      body: contact("generalBody"),
      href: `mailto:${contact("generalEmail")}?subject=${contactSubject}`,
      label: contact("generalEmail"),
    },
    {
      icon: UserRound,
      title: contact("accountTitle"),
      body: contact("accountBody"),
      href: signInHref,
      label: contact("accountCta"),
    },
  ];

  const cncTags = [t("cat1Tag1"), t("cat1Tag2"), t("cat1Tag3")];
  const storageTags = [t("cat2Tag1"), t("cat2Tag2"), t("cat2Tag3")];
  const equipmentTags = [t("cat3Tag1"), t("cat3Tag2"), t("cat3Tag3")];

  return (
    <div className="relative isolate">
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD estruturado serializado do servidor
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div
        aria-hidden="true"
        className="home-light pointer-events-none absolute inset-0 -z-10"
      />

      <section className="relative flex min-h-[calc(100dvh-4.5rem)] items-center overflow-hidden bg-footer text-footer-foreground">
        <div aria-hidden="true" className="absolute inset-0">
          <Image
            src="/images/hero-industrial-park.webp"
            alt=""
            fill
            priority
            fetchPriority="high"
            sizes="100vw"
            quality={90}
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
                href={signInHref}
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

          <div className="hero-rise hero-rise-delayed hidden min-w-0 lg:block lg:pl-8">
            <MatchPreview />
          </div>
        </div>
      </section>

      <section className="relative text-foreground">
        <div className="relative mx-auto w-full max-w-[82rem] px-5 py-24 text-center sm:px-8 sm:py-28">
          <p className="label-tech label-tech-line text-sm text-accent-strong">
            {t("purposeEyebrow")}
          </p>
          <PurposeStatement />
        </div>
      </section>

      <section className="relative">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -top-24 h-56 overflow-hidden sm:-top-28 sm:h-64"
        >
          <PurposeFlow />
        </div>

        <div className="relative mx-auto grid max-w-[58rem] gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] lg:gap-[4.5rem]">
          <div>
            <h2 className="text-h2">{about("storyTitle")}</h2>
            <p className="mt-4 max-w-[40ch] text-lg leading-relaxed text-muted-foreground">
              {t("whyLead")}
            </p>

            <div
              aria-hidden="true"
              className="mt-10 flex max-w-[28rem] items-start justify-between gap-2 sm:gap-4"
            >
              <div className="flex flex-col items-center gap-3">
                <span className="grid size-14 place-items-center rounded-xl border border-border-strong/70 bg-surface text-primary shadow-sm sm:size-16">
                  <Factory className="size-5 sm:size-6" strokeWidth={1.6} />
                </span>
                <span className="text-xs font-medium text-muted-foreground sm:text-sm">
                  {t("whySupply")}
                </span>
              </div>

              <span className="mt-7 h-0 flex-1 border-t border-dashed border-border-strong sm:mt-8" />

              <div className="flex flex-col items-center gap-3">
                <span className="grid size-14 place-items-center rounded-xl border border-primary/20 bg-surface shadow-panel sm:size-16">
                  <Image
                    src="/brand/logo.png"
                    alt=""
                    width={36}
                    height={36}
                    className="size-9 rounded-md sm:size-10"
                  />
                </span>
                <span className="text-xs font-medium text-foreground sm:text-sm">
                  CapCapacity
                </span>
              </div>

              <span className="mt-7 h-0 flex-1 border-t border-dashed border-border-strong sm:mt-8" />

              <div className="flex flex-col items-center gap-3">
                <span className="grid size-14 place-items-center rounded-xl border border-border-strong/70 bg-surface text-primary shadow-sm sm:size-16">
                  <Factory className="size-5 sm:size-6" strokeWidth={1.6} />
                </span>
                <span className="text-xs font-medium text-muted-foreground sm:text-sm">
                  {t("whyDemand")}
                </span>
              </div>
            </div>
          </div>

          <div className="divide-y divide-border">
            {[
              { label: t("whyIdleLabel"), body: t("whyIdleBody") },
              { label: t("whyDemandLabel"), body: t("whyDemandBody") },
              { label: t("whyPlaceLabel"), body: t("whyPlaceBody") },
            ].map((item) => (
              <div key={item.label} className="py-6 first:pt-0 last:pb-0">
                <h3 className="text-h3">{item.label}</h3>
                <p className="mt-2 max-w-[38ch] text-[1.0625rem] leading-relaxed text-muted-foreground">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <HowItWorks />

      <section id="use-cases" className="relative scroll-mt-24">
        <div className="mx-auto max-w-[82rem] px-5 pt-20 sm:px-8 sm:pt-24">
          <div className="mx-auto max-w-[56rem] text-center">
            <p className="label-tech label-tech-line text-sm text-accent-strong">
              {t("useCasesEyebrow")}
            </p>
            <h2 className="mt-3 text-h1">{t("useCasesTitle")}</h2>
            <p className="mx-auto mt-3 max-w-[52ch] text-muted-foreground">
              {t("useCasesBody")}
            </p>
          </div>
        </div>

        <div className="use-cases-bridge relative mt-14 overflow-hidden">
          <div
            aria-hidden="true"
            className="use-cases-bridge-bg pointer-events-none absolute inset-0"
          />
          <div className="relative mx-auto max-w-[82rem] px-5 sm:px-8">
            <div className="grid gap-4 md:grid-cols-3">
              {useCases.map((useCase) => {
                const Icon = useCase.icon;

                return (
                  <article
                    key={useCase.title}
                    className="relative flex flex-col overflow-hidden rounded-2xl border border-border bg-surface p-6 text-foreground shadow-panel sm:p-7"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-accent/60 to-transparent"
                    />
                    <span className="relative grid size-11 place-items-center rounded-xl border border-primary/10 bg-primary/10 text-primary">
                      <Icon
                        aria-hidden="true"
                        className="size-4"
                        strokeWidth={1.6}
                      />
                    </span>
                    <h3 className="relative mt-7 text-h3">{useCase.title}</h3>
                    <p className="relative mt-2 max-w-[36ch] text-sm leading-relaxed text-muted-foreground">
                      {useCase.body}
                    </p>
                    <Icon
                      aria-hidden="true"
                      className="absolute -right-6 -bottom-6 size-32 text-primary/[0.06]"
                      strokeWidth={1}
                    />
                  </article>
                );
              })}
            </div>
          </div>

          <div className="relative mx-auto max-w-[82rem] px-5 pt-16 pb-20 sm:px-8 sm:pt-20 sm:pb-24">
            <StartCtasIntro />
          </div>
        </div>
      </section>

      <StartCtasPanels />

      <section className="relative">
        <div className="mx-auto max-w-[82rem] px-5 pt-16 pb-44 sm:px-8 sm:pt-20 sm:pb-48 lg:pt-10 lg:pb-36">
          <div>
            <p className="label-tech label-tech-line text-sm text-accent-strong">
              {t("categoriesEyebrow")}
            </p>
            <h2 className="mt-3 text-h1">
              {t("categoriesTitleLead")}{" "}
              <span className="text-primary">{t("categoriesTitleAccent")}</span>
            </h2>
            <p className="mt-4 max-w-[48ch] text-lg leading-relaxed text-muted-foreground">
              {t("categoriesBody")}
            </p>
          </div>

          <div className="mt-8 grid gap-4 lg:grid-cols-12">
            <div className="relative min-h-[26rem] overflow-hidden rounded-xl border border-border bg-footer lg:col-span-7 lg:row-span-2 lg:min-h-[27rem]">
              <Image
                src="/images/cnc-machining.webp"
                alt={t("imageAlt")}
                fill
                sizes="(min-width: 1024px) 56vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-footer via-footer/45 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                <h3 className="font-heading text-3xl font-semibold text-footer-foreground sm:text-4xl">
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
              </div>
            </div>

            <div className="flex min-h-[13rem] flex-col justify-between rounded-xl border border-border bg-surface p-5 shadow-sm sm:p-6 lg:col-span-5">
              <div>
                <span className="grid size-10 place-items-center rounded-md border border-border bg-background text-primary">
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

              <div className="mt-4 flex items-end gap-1.5" aria-hidden="true">
                {[28, 40, 34, 52, 44, 58, 49, 64].map((height, index) => (
                  <span
                    key={height}
                    className={cn(
                      "w-4 rounded-t-sm bg-primary/20",
                      index === 5 && "bg-accent",
                    )}
                    style={{ height: `${height}px` }}
                  />
                ))}
              </div>

              <div className="mt-3 flex flex-wrap gap-2">
                {storageTags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-sm border border-border bg-background px-2 py-1 font-mono text-[9px] tracking-[0.08em] text-muted-foreground uppercase"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="relative flex min-h-[13rem] flex-col justify-between overflow-hidden rounded-xl bg-footer p-5 text-footer-foreground sm:p-6 lg:col-span-5">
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
              <div className="relative mt-4 flex flex-wrap gap-2">
                {equipmentTags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-sm border border-footer-border px-2 py-1 font-mono text-[9px] tracking-[0.08em] text-footer-muted uppercase"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="faq" className="relative scroll-mt-24 bg-surface">
        <div className="mx-auto grid max-w-[82rem] gap-10 px-5 pt-8 pb-16 sm:px-8 sm:pt-10 sm:pb-20 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
          <div>
            <p className="label-tech label-tech-line">{faq("eyebrow")}</p>
            <h2 className="mt-4 max-w-[14ch] text-h1">{faq("title")}</h2>
          </div>

          <div className="divide-y divide-border border-y border-border">
            {faqIds.map((id) => (
              <details key={id} name="home-faq" className="group py-5">
                <summary className="cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                  <span className="flex items-start justify-between gap-4">
                    <span className="text-[0.9375rem] leading-relaxed font-medium text-foreground">
                      {faq(`items.${id}.question`)}
                    </span>
                    <ChevronDown
                      aria-hidden="true"
                      className="mt-0.5 size-4 shrink-0 text-muted-foreground transition-transform duration-200 group-open:rotate-180 motion-reduce:transition-none"
                      strokeWidth={1.75}
                    />
                  </span>
                </summary>
                <p className="mt-3 max-w-[65ch] text-sm leading-relaxed text-muted-foreground">
                  {faq(`items.${id}.answer`)}
                </p>
              </details>
            ))}
          </div>
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -bottom-px h-10 bg-footer [clip-path:polygon(0_0,100%_100%,0_100%)] sm:h-16"
        />
      </section>

      <section className="relative overflow-hidden bg-footer text-footer-foreground">
        <div className="relative mx-auto max-w-[82rem] px-5 pt-6 pb-20 sm:px-8 sm:pt-8 sm:pb-24">
          <div id="contact" className="scroll-mt-24">
            <p className="label-tech label-tech-line text-accent">
              {contact("eyebrow")}
            </p>
            <div className="mt-4 grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start lg:gap-16">
              <div className="max-w-[60ch]">
                <h2 className="max-w-[16ch] text-h1 text-footer-foreground">
                  {t("ctaTitle")}
                </h2>
                <p className="mt-4 max-w-[52ch] text-footer-muted">
                  {t("ctaBody")}
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href={signInHref}
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-accent px-5 text-sm font-medium text-accent-foreground transition-colors hover:bg-accent/90 active:translate-y-px"
                  >
                    {t("ctaPrimary")}
                    <ArrowRight aria-hidden="true" className="size-4" />
                  </a>
                  <a
                    href={`mailto:${contact("generalEmail")}?subject=${contactSubject}`}
                    className="inline-flex h-11 items-center justify-center rounded-md border border-footer-foreground/25 px-5 text-sm font-medium text-footer-foreground transition-colors hover:bg-footer-foreground/10 active:translate-y-px"
                  >
                    {t("ctaSecondary")}
                  </a>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {contactChannels.map((channel) => {
                  const Icon = channel.icon;

                  return (
                    <a
                      key={channel.title}
                      href={channel.href}
                      className="group flex flex-col rounded-xl border border-footer-border bg-white/[0.03] p-4 transition-colors hover:bg-white/[0.06]"
                    >
                      <span className="grid size-9 place-items-center rounded-lg border border-footer-border bg-white/5 text-accent">
                        <Icon
                          aria-hidden="true"
                          className="size-4"
                          strokeWidth={1.7}
                        />
                      </span>
                      <h3 className="mt-3.5 font-heading text-lg font-semibold text-footer-foreground">
                        {channel.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-snug text-footer-muted">
                        {channel.body}
                      </p>
                      <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-[13px] font-medium text-accent">
                        {channel.label}
                        <ArrowRight
                          aria-hidden="true"
                          className="size-3.5 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none"
                        />
                      </span>
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
