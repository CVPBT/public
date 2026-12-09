import { cn } from "cn";
import {
  ArrowRight,
  Check,
  Cog,
  LockKeyhole,
  PackageSearch,
} from "lucide-react";
import { getTranslations } from "next-intl/server";
import type { CSSProperties } from "react";

type Props = {
  className?: string;
};

/**
 * Pré-visualização da correspondência — não é uma captura da app.
 * Mostra os atributos que a plataforma compara, com dados de exemplo.
 */
async function MatchPreview({ className }: Props) {
  const t = await getTranslations("MatchPreview");

  const criteria = [t("categoryLabel"), t("capacityLabel"), t("leadTimeLabel")];

  return (
    <div
      className={cn(
        "relative min-w-0 overflow-hidden rounded-xl border border-white/15 bg-[linear-gradient(155deg,#173a61_0%,#102a49_50%,#0a1e36_100%)] text-footer-foreground shadow-[0_0_50px_-16px_rgba(73,199,253,0.4),0_32px_90px_-32px_rgba(0,0,0,0.8)]",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 z-10 h-px bg-gradient-to-r from-transparent via-accent/60 to-transparent"
      />
      <span
        aria-hidden="true"
        className="match-aura pointer-events-none absolute -top-24 -right-16 size-56 rounded-full bg-accent/10 blur-3xl"
      />

      <div className="relative flex items-center justify-between gap-3 border-b border-white/10 bg-white/[0.03] px-5 py-3.5 sm:px-6">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="grid size-6 shrink-0 place-items-center rounded-sm bg-accent text-accent-foreground">
            <ArrowRight aria-hidden="true" className="size-3.5" />
          </span>
          <span className="truncate font-mono text-[10px] font-medium tracking-[0.12em] text-footer-foreground uppercase">
            {t("windowTitle")}
          </span>
        </div>
        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-accent/25 bg-accent/10 px-2.5 py-1 text-[10px] font-medium text-accent">
          <LockKeyhole
            aria-hidden="true"
            className="size-3"
            strokeWidth={1.8}
          />
          {t("contact")}
        </span>
      </div>

      <div className="relative p-5 sm:p-6">
        <div className="relative grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-4 sm:gap-5">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 size-36 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/15 blur-2xl"
          />

          <div className="relative min-w-0 text-right">
            <p className="flex items-center justify-end gap-1.5 font-mono text-[9px] tracking-[0.1em] text-footer-muted uppercase">
              {t("offerLabel")}
              <Cog aria-hidden="true" className="size-3" strokeWidth={1.7} />
            </p>
            <p className="mt-2 truncate font-heading text-2xl leading-none font-semibold">
              {t("offerTitle")}
            </p>
            <p className="mt-1.5 truncate text-[11px] leading-snug text-footer-muted">
              {t("offerMeta")}
            </p>
          </div>

          <div className="relative flex flex-col items-center gap-2">
            <div className="relative grid size-16 place-items-center rounded-full border-[3px] border-accent bg-footer shadow-[0_0_0_6px_rgba(73,199,253,0.12)]">
              <span
                aria-hidden="true"
                className="match-pulse pointer-events-none absolute inset-0 rounded-full border border-accent/60"
              />
              <span className="relative font-heading text-xl leading-none font-semibold text-accent tabular-nums">
                100%
              </span>
            </div>
            <span className="font-mono text-[8px] font-medium tracking-[0.14em] text-footer-muted uppercase">
              {t("strength")}
            </span>
          </div>

          <div className="relative min-w-0">
            <p className="flex items-center gap-1.5 font-mono text-[9px] tracking-[0.1em] text-footer-muted uppercase">
              <PackageSearch
                aria-hidden="true"
                className="size-3"
                strokeWidth={1.7}
              />
              {t("needLabel")}
            </p>
            <p className="mt-2 truncate font-heading text-2xl leading-none font-semibold">
              {t("needTitle")}
            </p>
            <p className="mt-1.5 truncate text-[11px] leading-snug text-footer-muted">
              {t("needMeta")}
            </p>
          </div>
        </div>
      </div>

      <div className="relative border-t border-white/10 bg-white/[0.03] px-5 py-4 sm:px-6">
        <div className="flex items-center justify-between gap-3 font-mono text-[9px] tracking-[0.1em] uppercase">
          <span className="text-footer-muted">{t("compatibility")}</span>
          <span className="text-accent tabular-nums">
            {criteria.length}/{criteria.length} {t("criteria")}
          </span>
        </div>

        <ul className="mt-3 grid grid-cols-3 divide-x divide-white/10">
          {criteria.map((label, index) => (
            <li
              key={label}
              className="flex items-center justify-center gap-1.5 px-2"
            >
              <Check
                aria-hidden="true"
                className="match-check size-3 shrink-0 text-accent"
                style={{ "--i": index } as CSSProperties}
                strokeWidth={2.5}
              />
              <span className="truncate font-mono text-[9px] tracking-[0.08em] text-footer-foreground uppercase">
                {label}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export { MatchPreview };
