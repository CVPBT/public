"use client";

import { cn } from "cn";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";

/**
 * A segunda parte do manifesto entra depois de um pequeno scroll.
 * O texto continua no DOM e acessível; só o reveal é visual.
 */
function PurposeStatement() {
  const t = useTranslations("HomePage");
  const headingRef = useRef<HTMLHeadingElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const heading = headingRef.current;

    if (!heading) return;

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      typeof IntersectionObserver === "undefined"
    ) {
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
        rootMargin: "0px 0px -25% 0px",
        threshold: 0.45,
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
      <span className="block">
        {t("purposeStatementPart1")}{" "}
        <span className="text-accent-strong">
          {t("purposeStatementAccent1")}
        </span>
      </span>
      <span
        className={cn(
          "grid transition-[grid-template-rows,opacity] duration-700 ease-out motion-reduce:transition-none",
          revealed
            ? "grid-rows-[1fr] opacity-100"
            : "grid-rows-[0fr] opacity-0",
        )}
      >
        <span className="min-h-0 overflow-hidden">
          <span className="block pt-1">
            {t("purposeStatementPart2")}{" "}
            <span className="text-accent-strong">
              {t("purposeStatementAccent2")}
            </span>
          </span>
        </span>
      </span>
    </h2>
  );
}

export { PurposeStatement };
