import { ArrowRight, Menu } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { Suspense } from "react";
import LocaleSwitcher from "@/components/locale-switcher";
import { Brand } from "@/components/shared/brand";
import { buttonVariants } from "@/components/ui/button";
import { appUrl } from "@/lib/app-url";

async function SiteHeader() {
  const [t, locale] = await Promise.all([getTranslations("Nav"), getLocale()]);
  const signUpHref = appUrl(`/${locale}/sign-up`);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-surface/95 backdrop-blur-md">
      <div className="mx-auto flex h-[4.5rem] max-w-[82rem] items-center justify-between gap-6 px-5 sm:px-8">
        <Brand />

        <div className="flex items-center gap-3 sm:gap-4">
          <div className="hidden sm:block">
            <Suspense fallback={<LocaleSwitcherFallback />}>
              <LocaleSwitcher />
            </Suspense>
          </div>

          <a
            href={signUpHref}
            className={buttonVariants({
              className: "group hidden pr-3.5 pl-4 sm:inline-flex",
            })}
          >
            {t("getStarted")}
            <ArrowRight
              aria-hidden="true"
              className="size-4 transition-transform group-hover:translate-x-0.5"
              strokeWidth={2}
            />
          </a>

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
              <div className="flex items-center justify-between gap-3 px-3 py-1">
                <span className="label-tech">{t("language")}</span>
                <Suspense fallback={<LocaleSwitcherFallback />}>
                  <LocaleSwitcher side="top" />
                </Suspense>
              </div>

              <div className="mt-2 px-1 pb-1">
                <a
                  href={signUpHref}
                  className={buttonVariants({
                    className: "group w-full",
                  })}
                >
                  {t("getStarted")}
                  <ArrowRight
                    aria-hidden="true"
                    className="size-4 transition-transform group-hover:translate-x-0.5"
                    strokeWidth={2}
                  />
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
      className="h-10 w-20 animate-pulse rounded-md bg-surface-subtle motion-reduce:animate-none"
    />
  );
}

export { SiteHeader };
