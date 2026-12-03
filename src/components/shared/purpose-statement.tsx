"use client";

import { cn } from "cn";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";

/**
 * A missão tem um lead comum e dois ramos, cada um com o seu eyebrow.
 * A entrada é única; depois de aparecer, o conteúdo fica estável.
 */
function PurposeStatement() {
  const t = useTranslations("HomePage");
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
    <div className="flex flex-1 flex-col">
      <h2
        ref={headingRef}
        className={cn(
          "text-[clamp(2rem,4vw,3rem)] leading-[1.12] font-semibold tracking-[-0.012em] text-balance text-foreground transition-[opacity,transform] duration-700 ease-out motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none",
          revealed ? "translate-y-0 opacity-100" : "-translate-y-2 opacity-0",
        )}
      >
        {t("missionLead")}
      </h2>

      <div className="mt-8 grid min-h-0 flex-1 grid-rows-2">
        <div className="flex items-center">
          <div
            className={cn(
              "w-full max-w-[52rem] text-left transition-[opacity,transform] delay-100 duration-700 ease-out motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none",
              revealed
                ? "translate-y-0 opacity-100"
                : "-translate-y-4 opacity-0",
            )}
          >
            <p className="font-heading text-lg font-medium tracking-[0.04em] text-foreground uppercase">
              {t("missionSupplyEyebrow")}
            </p>
            <p className="mt-2 font-heading text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.15] font-semibold text-accent-strong">
              {t("missionSupplyPhrase")}
            </p>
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
            <p className="font-heading text-lg font-medium tracking-[0.04em] text-foreground uppercase">
              {t("missionDemandEyebrow")}
            </p>
            <p className="mt-2 font-heading text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.15] font-semibold text-accent-strong">
              {t("missionDemandPhrase")}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export { PurposeStatement };
