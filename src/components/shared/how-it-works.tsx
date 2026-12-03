import { ArrowRight } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { siteRoutes } from "@/lib/site-routes";

async function HowItWorks() {
  const t = await getTranslations("HomePage");
  const locale = await getLocale();
  const routes = siteRoutes(locale);

  const steps = [
    { title: t("step1Title"), body: t("step1Body") },
    { title: t("step2Title"), body: t("step2Body") },
    { title: t("step3Title"), body: t("step3Body") },
  ];

  return (
    <section
      id="how-it-works"
      className="scroll-mt-24 border-b border-border bg-surface"
    >
      <div className="mx-auto max-w-[82rem] px-5 py-20 sm:px-8 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
          <div>
            <h2 className="text-h1">{t("howTitle")}</h2>
            <p className="mt-4 max-w-[44ch] text-muted-foreground">
              {t("howBody")}
            </p>
            <Link
              href={routes.platform}
              className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-primary underline-offset-4 hover:underline"
            >
              {t("platformCta")}
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>

          <ol className="border-t border-border">
            {steps.map((step, index) => (
              <li
                key={step.title}
                className="grid gap-3 border-b border-border py-6 sm:grid-cols-[4rem_minmax(0,1fr)] sm:gap-6"
              >
                <span className="font-heading text-3xl leading-none text-primary tabular-nums">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-xl font-semibold text-foreground">
                    {step.title}
                  </h3>
                  <p className="mt-1 max-w-[48ch] text-sm leading-relaxed text-muted-foreground">
                    {step.body}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export { HowItWorks };
