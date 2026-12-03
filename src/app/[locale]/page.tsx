import { cn } from "cn";
import {
  ArrowRight,
  CircleDollarSign,
  Mail,
  ShieldCheck,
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
import { StartCtas } from "@/components/shared/start-ctas";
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
  const contact = await getTranslations("Contact");
  const locale = await getLocale();
  const routes = siteRoutes(locale);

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

  const signUpHref = appUrl(`/${locale}/sign-up`);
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
      icon: ShieldCheck,
      title: contact("privacyTitle"),
      body: contact("privacyBody"),
      href: `mailto:${contact("privacyEmail")}?subject=${contactSubject}`,
      label: contact("privacyEmail"),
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
        <PurposeFlow />

        <div className="relative mx-auto w-full max-w-[82rem] px-5 py-24 text-center sm:px-8 sm:py-28">
          <p className="label-tech text-sm text-accent-strong">
            {t("purposeEyebrow")}
          </p>
          <PurposeStatement />
        </div>
      </section>

      <HowItWorks />

      <section className="border-b border-border bg-surface-subtle">
        <div className="mx-auto max-w-[82rem] px-5 py-20 sm:px-8 sm:py-24">
          <div className="mx-auto max-w-[56rem] text-center">
            <p className="label-tech text-sm text-accent-strong">
              {t("useCasesEyebrow")}
            </p>
            <h2 className="mt-3 text-h1">{t("useCasesTitle")}</h2>
            <p className="mx-auto mt-3 max-w-[52ch] text-muted-foreground">
              {t("useCasesBody")}
            </p>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {useCases.map((useCase) => {
              const Icon = useCase.icon;

              return (
                <article
                  key={useCase.title}
                  className="relative flex flex-col overflow-hidden rounded-2xl border border-border bg-surface p-6 shadow-xs sm:p-7"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent"
                  />
                  <span className="relative grid size-11 place-items-center rounded-xl bg-primary/5 text-primary">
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
                    className="absolute -right-6 -bottom-6 size-32 text-primary/[0.035]"
                    strokeWidth={1}
                  />
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <StartCtas />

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

      <section className="relative overflow-hidden bg-footer text-footer-foreground">
        <div
          aria-hidden="true"
          className="blueprint-grid blueprint-grid-inverse absolute inset-0"
        />

        <div className="relative mx-auto max-w-[82rem] px-5 py-20 sm:px-8 sm:py-24">
          <div className="max-w-[60ch]">
            <p className="label-tech text-accent">{contact("eyebrow")}</p>
            <h2 className="mt-4 max-w-[16ch] text-h1 text-footer-foreground">
              {t("ctaTitle")}
            </h2>
            <p className="mt-4 max-w-[52ch] text-footer-muted">
              {t("ctaBody")}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={signUpHref}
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

          <div className="mt-12 grid gap-3 sm:grid-cols-3">
            {contactChannels.map((channel) => {
              const Icon = channel.icon;

              return (
                <a
                  key={channel.title}
                  href={channel.href}
                  className="group flex flex-col rounded-xl border border-footer-border bg-white/[0.03] p-5 transition-colors hover:bg-white/[0.06]"
                >
                  <span className="grid size-10 place-items-center rounded-lg border border-footer-border bg-white/5 text-accent">
                    <Icon
                      aria-hidden="true"
                      className="size-4"
                      strokeWidth={1.7}
                    />
                  </span>
                  <h3 className="mt-4 font-heading text-lg font-semibold text-footer-foreground">
                    {channel.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-footer-muted">
                    {channel.body}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-accent">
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
      </section>
    </div>
  );
}
