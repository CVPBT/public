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

      <div className="mx-auto mt-12 grid max-w-[62rem] gap-10 sm:grid-cols-2">
        <div
          className={cn(
            "text-left transition-[opacity,transform] delay-100 duration-700 ease-out motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none",
            revealed ? "translate-y-0 opacity-100" : "-translate-y-4 opacity-0",
          )}
        >
          <p className="label-tech text-xs text-foreground">
            {t("missionSupplyEyebrow")}
          </p>
          <p className="mt-3 font-heading text-[clamp(1.5rem,2.5vw,2rem)] leading-[1.15] font-semibold text-accent-strong">
            {t("missionSupplyPhrase")}
          </p>
        </div>

        <div
          className={cn(
            "mt-12 text-left transition-[opacity,transform] delay-200 duration-700 ease-out motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none sm:mt-16 sm:text-right",
            revealed ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
          )}
        >
          <p className="label-tech text-xs text-foreground">
            {t("missionDemandEyebrow")}
          </p>
          <p className="mt-3 font-heading text-[clamp(1.5rem,2.5vw,2rem)] leading-[1.15] font-semibold text-accent-strong">
            {t("missionDemandPhrase")}
          </p>
        </div>
      </div>
    </div>
  );
}

export { PurposeStatement };
