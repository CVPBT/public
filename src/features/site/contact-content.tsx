import { ArrowRight, Mail, ShieldCheck, UserRound } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { buttonVariants } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { appUrl } from "@/lib/app-url";
import { siteRoutes } from "@/lib/site-routes";

async function ContactContent() {
  const t = await getTranslations("Contact");
  const locale = await getLocale();
  const routes = siteRoutes(locale);
  const subject = encodeURIComponent(t("emailSubject"));

  const options = [
    {
      icon: ShieldCheck,
      title: t("privacyTitle"),
      body: t("privacyBody"),
      href: `mailto:${t("privacyEmail")}`,
      label: t("privacyEmail"),
    },
    {
      icon: UserRound,
      title: t("accountTitle"),
      body: t("accountBody"),
      href: appUrl(`/${locale}/sign-in`),
      label: t("accountCta"),
    },
    {
      icon: ArrowRight,
      title: t("signUpTitle"),
      body: t("signUpBody"),
      href: appUrl(`/${locale}/sign-up`),
      label: t("signUpCta"),
    },
  ];

  return (
    <div className="mx-auto w-full max-w-[82rem] px-5 py-16 sm:px-8 sm:py-20">
      <header className="grid gap-10 border-b border-border pb-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)] lg:items-end lg:gap-20">
        <div>
          <p className="label-tech">{t("eyebrow")}</p>
          <h1 className="mt-5 max-w-[12ch] text-h1">{t("title")}</h1>
          <p className="mt-5 max-w-[54ch] text-lg leading-relaxed text-muted-foreground">
            {t("intro")}
          </p>
          <p className="mt-4 text-sm text-muted-foreground">
            {t("responseTime")}
          </p>
        </div>

        <div className="rounded-xl bg-footer p-6 text-footer-foreground sm:p-8">
          <span className="grid size-10 place-items-center rounded-md border border-footer-border bg-white/5 text-accent">
            <Mail aria-hidden="true" className="size-4" strokeWidth={1.7} />
          </span>
          <h2 className="mt-4 text-h3 text-footer-foreground">
            {t("generalTitle")}
          </h2>
          <p className="mt-2 max-w-[38ch] text-sm leading-relaxed text-footer-muted">
            {t("generalBody")}
          </p>
          <a
            href={`mailto:${t("generalEmail")}?subject=${subject}`}
            className="mt-6 inline-flex h-10 items-center justify-center gap-2 rounded-md bg-accent px-4 text-sm font-medium text-accent-foreground transition-colors hover:bg-accent/90 active:translate-y-px"
          >
            {t("generalEmail")}
            <ArrowRight aria-hidden="true" className="size-4" />
          </a>
        </div>
      </header>

      <section className="grid gap-4 py-12 md:grid-cols-3">
        {options.map((option) => {
          const Icon = option.icon;
          const external = option.href.startsWith("http");

          return (
            <article
              key={option.title}
              className="flex flex-col rounded-xl border border-border bg-surface p-6 shadow-xs"
            >
              <span className="grid size-10 place-items-center rounded-md bg-surface-subtle text-primary">
                <Icon aria-hidden="true" className="size-4" strokeWidth={1.7} />
              </span>
              <h2 className="mt-4 text-h3">{option.title}</h2>
              <p className="mt-2 max-w-[34ch] text-sm leading-relaxed text-muted-foreground">
                {option.body}
              </p>
              {external ? (
                <a
                  href={option.href}
                  className={buttonVariants({
                    variant: "outline",
                    size: "sm",
                    className: "mt-6 w-fit",
                  })}
                >
                  {option.label}
                </a>
              ) : (
                <a
                  href={option.href}
                  className="mt-6 inline-flex w-fit items-center gap-1.5 text-sm font-medium text-primary underline-offset-4 hover:underline"
                >
                  {option.label}
                  <ArrowRight aria-hidden="true" className="size-3.5" />
                </a>
              )}
            </article>
          );
        })}
      </section>

      <div className="flex justify-end border-t border-border pt-8">
        <Link
          href={routes.help}
          className="inline-flex items-center gap-2 text-sm font-medium text-primary underline-offset-4 hover:underline"
        >
          {t("helpCta")}
          <ArrowRight aria-hidden="true" className="size-4" />
        </Link>
      </div>
    </div>
  );
}

export { ContactContent };
