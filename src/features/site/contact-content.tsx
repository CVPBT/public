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

  return (
    <div className="mx-auto w-full max-w-[64rem] px-5 py-12 sm:px-8 sm:py-16">
      <header className="max-w-[70ch] border-b border-border pb-10">
        <p className="label-tech flex items-center gap-3">
          <span aria-hidden="true" className="h-0.5 w-8 bg-primary" />
          {t("eyebrow")}
        </p>
        <h1 className="mt-5 text-h1">{t("title")}</h1>
        <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
          {t("intro")}
        </p>
        <p className="mt-4 text-sm text-muted-foreground">
          {t("responseTime")}
        </p>
      </header>

      <div className="grid gap-6 py-12 sm:grid-cols-2">
        <section className="flex flex-col gap-3 border-t-2 border-t-primary bg-surface p-6">
          <Mail aria-hidden="true" className="size-5 text-primary" />
          <h2 className="text-h3">{t("generalTitle")}</h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {t("generalBody")}
          </p>
          <a
            href={`mailto:${t("generalEmail")}?subject=${subject}`}
            className="mt-2 inline-flex w-fit items-center gap-1.5 text-sm font-medium text-primary underline-offset-4 hover:underline"
          >
            {t("generalEmail")}
            <ArrowRight aria-hidden="true" className="size-3.5" />
          </a>
        </section>

        <section className="flex flex-col gap-3 border-t-2 border-t-border-strong bg-surface p-6">
          <ShieldCheck aria-hidden="true" className="size-5 text-primary" />
          <h2 className="text-h3">{t("privacyTitle")}</h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {t("privacyBody")}
          </p>
          <a
            href={`mailto:${t("privacyEmail")}`}
            className="mt-2 inline-flex w-fit items-center gap-1.5 text-sm font-medium text-primary underline-offset-4 hover:underline"
          >
            {t("privacyEmail")}
            <ArrowRight aria-hidden="true" className="size-3.5" />
          </a>
        </section>
      </div>

      <section className="grid border-y border-border md:grid-cols-2">
        <div className="flex flex-col gap-3 p-6 sm:p-8">
          <UserRound aria-hidden="true" className="size-5 text-primary" />
          <h2 className="text-h3">{t("accountTitle")}</h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {t("accountBody")}
          </p>
          <a
            href={appUrl(`/${locale}/sign-in`)}
            className={buttonVariants({
              variant: "outline",
              size: "sm",
              className: "mt-2 w-fit",
            })}
          >
            {t("accountCta")}
          </a>
        </div>
        <div className="flex flex-col gap-3 border-t border-border p-6 sm:p-8 md:border-t-0 md:border-l">
          <ArrowRight aria-hidden="true" className="size-5 text-primary" />
          <h2 className="text-h3">{t("signUpTitle")}</h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {t("signUpBody")}
          </p>
          <a
            href={appUrl(`/${locale}/sign-up`)}
            className={buttonVariants({ size: "sm", className: "mt-2 w-fit" })}
          >
            {t("signUpCta")}
          </a>
        </div>
      </section>

      <p className="mt-8 text-sm text-muted-foreground">
        <Link
          href={routes.help}
          className="font-medium text-primary underline-offset-4 hover:underline"
        >
          {t("helpCta")}
        </Link>
      </p>
    </div>
  );
}

export { ContactContent };
