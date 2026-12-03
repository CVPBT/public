import { Menu } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { Suspense } from "react";
import LocaleSwitcher from "@/components/locale-switcher";
import { Brand } from "@/components/shared/brand";
import { buttonVariants } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { appUrl } from "@/lib/app-url";
import { siteRoutes } from "@/lib/site-routes";

const navLink =
  "relative py-2 text-[0.875rem] font-medium text-muted-foreground transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:bg-primary after:transition-transform after:content-[''] hover:text-foreground hover:after:scale-x-100 focus-visible:text-foreground focus-visible:after:scale-x-100";

const quietAction =
  "rounded-md px-3 py-2 text-sm font-medium text-foreground transition-colors hover:bg-surface-subtle";

const menuLink =
  "flex items-center rounded-md px-3 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-surface-subtle";

async function SiteHeader() {
  const [t, locale] = await Promise.all([getTranslations("Nav"), getLocale()]);
  const routes = siteRoutes(locale);
  const signInHref = appUrl(`/${locale}/sign-in`);
  const signUpHref = appUrl(`/${locale}/sign-up`);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-surface/95 backdrop-blur-md">
      <div className="mx-auto flex h-[4.5rem] max-w-[82rem] items-center justify-between gap-6 px-5 sm:px-8">
        <Brand />

        <nav
          aria-label={t("mainNav")}
          className="hidden items-center gap-7 lg:flex"
        >
          <Link href={routes.about} className={navLink}>
            {t("about")}
          </Link>
          <Link href={routes.platform} className={navLink}>
            {t("platform")}
          </Link>
          <Link href={routes.help} className={navLink}>
            {t("faq")}
          </Link>
          <Link href={routes.contact} className={navLink}>
            {t("contact")}
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden sm:block">
            <Suspense fallback={<LocaleSwitcherFallback />}>
              <LocaleSwitcher />
            </Suspense>
          </div>

          <a
            href={signInHref}
            className={`hidden sm:inline-flex ${quietAction}`}
          >
            {t("signIn")}
          </a>
          <span className="hidden sm:block">
            <a href={signUpHref} className={buttonVariants({ size: "sm" })}>
              {t("signUp")}
            </a>
          </span>

          <details className="relative lg:hidden">
            <summary
              className={buttonVariants({
                variant: "outline",
                size: "icon",
                className:
                  "cursor-pointer list-none [&::-webkit-details-marker]:hidden",
              })}
            >
              <Menu aria-hidden="true" className="size-4" strokeWidth={1.75} />
              <span className="sr-only">{t("menu")}</span>
            </summary>

            <div className="absolute top-[calc(100%+0.5rem)] right-0 z-40 w-[min(19rem,calc(100vw-2.5rem))] rounded-xl border border-border bg-surface p-2 shadow-panel">
              <nav aria-label={t("mainNav")} className="flex flex-col">
                <Link href={routes.about} className={menuLink}>
                  {t("about")}
                </Link>
                <Link href={routes.platform} className={menuLink}>
                  {t("platform")}
                </Link>
                <Link href={routes.help} className={menuLink}>
                  {t("faq")}
                </Link>
                <Link href={routes.contact} className={menuLink}>
                  {t("contact")}
                </Link>
              </nav>

              <div className="my-2 h-px bg-border" />

              <div className="flex items-center justify-between gap-3 px-3 py-1">
                <span className="text-sm text-muted-foreground">
                  {t("language")}
                </span>
                <Suspense fallback={<LocaleSwitcherFallback />}>
                  <LocaleSwitcher />
                </Suspense>
              </div>

              <div className="mt-2 flex flex-col gap-1.5 px-1 pb-1">
                <a
                  href={signInHref}
                  className={buttonVariants({
                    variant: "outline",
                    className: "w-full",
                  })}
                >
                  {t("signIn")}
                </a>
                <a
                  href={signUpHref}
                  className={buttonVariants({ className: "w-full" })}
                >
                  {t("signUp")}
                </a>
              </div>
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}

function LocaleSwitcherFallback() {
  return (
    <div
      aria-hidden="true"
      className="h-8 w-24 animate-pulse rounded-md bg-surface-subtle motion-reduce:animate-none"
    />
  );
}

export { SiteHeader };
