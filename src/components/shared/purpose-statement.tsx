"use client";

import { cn } from "cn";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";

/**
 * As duas frases da missão ficam visíveis em simultâneo. A primeira entra
 * de cima, alinhada à esquerda; a segunda entra de baixo, alinhada à direita.
 * O observer serve apenas para disparar a entrada uma vez.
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
    <h2
      ref={headingRef}
      className="mt-4 text-[clamp(2rem,4vw,3rem)] leading-[1.18] font-semibold tracking-[-0.012em] text-pretty text-foreground"
    >
      <span
        className={cn(
          "block max-w-[56rem] transition-[opacity,transform] duration-700 ease-out motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none",
          revealed ? "translate-y-0 opacity-100" : "-translate-y-4 opacity-0",
        )}
      >
        {t("missionSupplyLead")}{" "}
        <span className="text-accent-strong">{t("missionSupplyAccent")}</span>
      </span>
      <span
        className={cn(
          "mt-12 block max-w-[56rem] transition-[opacity,transform] delay-150 duration-700 ease-out motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none sm:ml-auto sm:text-right",
          revealed ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
        )}
      >
        {t("missionDemandLead")}{" "}
        <span className="text-accent-strong">{t("missionDemandAccent")}</span>
      </span>
    </h2>
  );
}

export { PurposeStatement };
