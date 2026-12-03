"use client";

import { cn } from "cn";
import { ArrowRight } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { appUrl } from "@/lib/app-url";

/**
 * A missão tem um lead comum e dois ramos, cada um com o seu eyebrow.
 * A entrada é única; depois de aparecer, o conteúdo fica estável.
 */
function PurposeStatement() {
  const t = useTranslations("HomePage");
  const locale = useLocale();
  const signUpHref = appUrl(`/${locale}/sign-up`);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const heading = headingRef.current;

    if (!heading) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setRevealed(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;

        setRevealed(true);
        observer.disconnect();
      },
      {
        rootMargin: "0px 0px -15% 0px",
        threshold: 0.35,
      },
    );

    observer.observe(heading);

    return () => observer.disconnect();
  }, []);

  return (
    <div>
      <h2
        ref={headingRef}
        className={cn(
          "text-[clamp(2rem,4vw,3rem)] leading-[1.12] font-semibold tracking-[-0.012em] text-balance text-foreground transition-[opacity,transform] duration-700 ease-out motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none",
          revealed ? "translate-y-0 opacity-100" : "-translate-y-2 opacity-0",
        )}
      >
        {t("missionLead")}
      </h2>

      <div className="mx-auto mt-12 grid max-w-[66rem] gap-20">
        <div className="flex items-center">
          <div
            className={cn(
              "w-full max-w-[52rem] text-left transition-[opacity,transform] delay-100 duration-700 ease-out motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none",
              revealed
                ? "translate-y-0 opacity-100"
                : "-translate-y-4 opacity-0",
            )}
          >
            <p className="label-tech text-sm text-foreground">
              {t("missionSupplyEyebrow")}
            </p>
            <p className="mt-2 font-heading text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.15] font-semibold text-accent-strong">
              {t("missionSupplyPhrase")}
            </p>
            <a
              href={signUpHref}
              className="group mt-5 inline-flex items-center gap-2 text-sm font-medium text-foreground underline-offset-4 transition-colors hover:text-primary hover:underline"
            >
              <span
                aria-hidden="true"
                className="size-1.5 rounded-full bg-accent"
              />
              {t("missionSupplyAction")}
              <ArrowRight
                aria-hidden="true"
                className="size-3.5 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none"
              />
            </a>
          </div>
        </div>

        <div className="flex items-center justify-end">
          <div
            className={cn(
              "w-full max-w-[52rem] text-left transition-[opacity,transform] delay-200 duration-700 ease-out motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none sm:text-right",
              revealed
                ? "translate-y-0 opacity-100"
                : "translate-y-4 opacity-0",
            )}
          >
            <p className="label-tech text-sm text-foreground">
              {t("missionDemandEyebrow")}
            </p>
            <p className="mt-2 font-heading text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.15] font-semibold text-accent-strong">
              {t("missionDemandPhrase")}
            </p>
            <a
              href={signUpHref}
              className="group mt-5 inline-flex items-center gap-2 text-sm font-medium text-foreground underline-offset-4 transition-colors hover:text-primary hover:underline"
            >
              <span
                aria-hidden="true"
                className="size-1.5 rounded-full bg-accent"
              />
              {t("missionDemandAction")}
              <ArrowRight
                aria-hidden="true"
                className="size-3.5 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none"
              />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export { PurposeStatement };
