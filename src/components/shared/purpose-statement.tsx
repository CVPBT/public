"use client";

import { cn } from "cn";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";

type Phase = "supply" | "demand";

/**
 * A missão troca de lado conforme o scroll: primeiro quem tem capacidade
 * parada, depois quem tem picos de procura. Em reduced motion, as duas
 * frases ficam visíveis em bloco, sem animação.
 */
function PurposeStatement() {
  const t = useTranslations("HomePage");
  const headingRef = useRef<HTMLHeadingElement>(null);
  const [phase, setPhase] = useState<Phase>("supply");
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const heading = headingRef.current;

    if (!heading) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setReduced(true);
      return;
    }

    const section = heading.closest("section");

    if (!section || typeof IntersectionObserver === "undefined") {
      setReduced(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setPhase(entry.intersectionRatio >= 0.55 ? "demand" : "supply");
      },
      { threshold: [0.35, 0.55, 0.75] },
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  if (reduced) {
    return (
      <h2
        ref={headingRef}
        className="mt-4 text-[clamp(2rem,4vw,3rem)] leading-[1.18] font-semibold tracking-[-0.012em] text-pretty text-foreground"
      >
        <span className="block">
          {t("missionSupplyLead")}{" "}
          <span className="text-accent-strong">{t("missionSupplyAccent")}</span>
        </span>
        <span className="mt-3 block">
          {t("missionDemandLead")}{" "}
          <span className="text-accent-strong">{t("missionDemandAccent")}</span>
        </span>
      </h2>
    );
  }

  return (
    <h2
      ref={headingRef}
      className="mt-4 grid text-[clamp(2rem,4vw,3rem)] leading-[1.18] font-semibold tracking-[-0.012em] text-pretty text-foreground"
    >
      <span
        className={cn(
          "col-start-1 row-start-1 transition-[opacity,transform] duration-700 ease-out motion-reduce:transition-none",
          phase === "supply"
            ? "translate-y-0 opacity-100"
            : "-translate-y-2 opacity-0",
        )}
      >
        {t("missionSupplyLead")}{" "}
        <span className="text-accent-strong">{t("missionSupplyAccent")}</span>
      </span>
      <span
        className={cn(
          "col-start-1 row-start-1 transition-[opacity,transform] duration-700 ease-out motion-reduce:transition-none",
          phase === "demand"
            ? "translate-y-0 opacity-100"
            : "translate-y-2 opacity-0",
        )}
      >
        {t("missionDemandLead")}{" "}
        <span className="text-accent-strong">{t("missionDemandAccent")}</span>
      </span>
    </h2>
  );
}

export { PurposeStatement };
