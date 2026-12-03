import { getLocale, getTranslations } from "next-intl/server";
import { Brand } from "@/components/shared/brand";
import { Link } from "@/i18n/navigation";
import { appUrl } from "@/lib/app-url";
import { siteRoutes } from "@/lib/site-routes";

const footerLink =
  "inline-flex min-h-6 w-fit items-center rounded-sm text-sm text-footer-muted transition-colors hover:text-footer-foreground";

async function SiteFooter() {
  const [t, nav, locale] = await Promise.all([
    getTranslations("Footer"),
    getTranslations("Nav"),
    getLocale(),
  ]);
  const routes = siteRoutes(locale);
  const signInHref = appUrl(`/${locale}/sign-in`);
  const signUpHref = appUrl(`/${locale}/sign-up`);

  return (
    <footer className="on-inverse border-t-2 border-primary bg-footer text-footer-foreground">
      <div className="mx-auto grid max-w-[78rem] gap-10 px-5 py-14 sm:px-8 md:grid-cols-2 md:gap-12 lg:grid-cols-[1.5fr_1fr_1fr_1fr_1fr]">
        <div className="flex max-w-sm flex-col gap-3">
          <Brand inverse />
          <p className="text-sm leading-relaxed text-footer-muted">
            {t("tagline")}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 md:col-span-1 lg:contents">
          <nav aria-label={t("platform")} className="flex flex-col gap-2.5">
            <h2 className="font-sans text-[0.8125rem] font-semibold tracking-normal text-footer-foreground">
              {t("platform")}
            </h2>
            <Link href="/#how-it-works" className={footerLink}>
              {nav("howItWorks")}
            </Link>
            <Link href={routes.platform} className={footerLink}>
              {nav("platform")}
            </Link>
            <Link href={routes.help} className={footerLink}>
              {t("help")}
            </Link>
          </nav>

          <nav aria-label={t("company")} className="flex flex-col gap-2.5">
            <h2 className="font-sans text-[0.8125rem] font-semibold tracking-normal text-footer-foreground">
              {t("company")}
            </h2>
            <Link href={routes.about} className={footerLink}>
              {nav("about")}
            </Link>
            <Link href={routes.news} className={footerLink}>
              {nav("news")}
            </Link>
            <Link href={routes.contact} className={footerLink}>
              {nav("contact")}
            </Link>
          </nav>

          <nav aria-label={t("account")} className="flex flex-col gap-2.5">
            <h2 className="font-sans text-[0.8125rem] font-semibold tracking-normal text-footer-foreground">
              {t("account")}
            </h2>
            <a href={signInHref} className={footerLink}>
              {nav("signIn")}
            </a>
            <a href={signUpHref} className={footerLink}>
              {nav("signUp")}
            </a>
          </nav>

          <nav aria-label={t("legal")} className="flex flex-col gap-2.5">
            <h2 className="font-sans text-[0.8125rem] font-semibold tracking-normal text-footer-foreground">
              {t("legal")}
            </h2>
            <Link href={routes.privacy} className={footerLink}>
              {t("privacy")}
            </Link>
            <Link href={routes.terms} className={footerLink}>
              {t("terms")}
            </Link>
          </nav>
        </div>
      </div>

      <div className="border-t border-footer-border">
        <div className="mx-auto flex max-w-[78rem] flex-col gap-1 px-5 py-5 text-xs text-footer-muted sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>© CapCapacity. {t("rights")}</p>
          <p>{t("builtFor")}</p>
        </div>
      </div>
    </footer>
  );
}

export { SiteFooter };
