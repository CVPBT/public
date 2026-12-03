import { cn } from "cn";
import {
  ArrowRight,
  Check,
  Cog,
  LockKeyhole,
  PackageSearch,
} from "lucide-react";
import { getTranslations } from "next-intl/server";

type Props = {
  className?: string;
  /** Etiqueta do canto superior direito. */
  badge?: string;
};

/**
 * Pré-visualização da correspondência — não é uma captura da app.
 * Mostra os atributos que a plataforma compara, com dados de exemplo.
 */
async function MatchPreview({ className, badge }: Props) {
  const t = await getTranslations("MatchPreview");

  const rows = [
    { label: t("categoryLabel"), width: "100%" },
    { label: t("capacityLabel"), width: "92%" },
    { label: t("leadTimeLabel"), width: "84%" },
  ];

  return (
    <div
      className={cn(
        "min-w-0 overflow-hidden rounded-xl border border-border bg-surface text-foreground shadow-panel",
        className,
      )}
    >
      <div className="flex items-center justify-between gap-3 border-b border-border bg-surface-subtle px-4 py-3 sm:px-5">
        <div className="flex min-w-0 items-center gap-2">
          <span className="grid size-6 shrink-0 place-items-center rounded-sm bg-primary text-primary-foreground">
            <ArrowRight aria-hidden="true" className="size-3.5" />
          </span>
          <span className="truncate font-mono text-[10px] font-medium tracking-[0.12em] text-foreground uppercase">
            {t("windowTitle")}
          </span>
        </div>
        <span className="shrink-0 rounded-full border border-border bg-surface px-2 py-0.5 font-mono text-[9px] tracking-[0.1em] text-muted-foreground uppercase">
          {badge ?? t("example")}
        </span>
      </div>

      <div className="p-4 sm:p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="font-mono text-[9px] tracking-[0.1em] text-muted-foreground uppercase">
              {t("compatibility")}
            </p>
            <p className="mt-1 flex items-center gap-2 font-heading text-2xl font-semibold tracking-tight">
              <span className="grid size-6 place-items-center rounded-full bg-primary/10 text-primary">
                <Check
                  aria-hidden="true"
                  className="size-3.5"
                  strokeWidth={2}
                />
              </span>
              {t("strength")}
            </p>
          </div>
          <div className="max-w-[8.5rem] shrink-0 rounded-md border border-primary/15 bg-primary/5 px-2.5 py-1.5 text-right">
            <p className="font-mono text-[9px] tracking-[0.1em] text-muted-foreground uppercase">
              {t("categoryLabel")}
            </p>
            <p className="mt-0.5 text-xs font-semibold text-primary">
              {t("categoryValue")}
            </p>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-stretch gap-2">
          <div className="min-w-0 rounded-lg border border-border bg-background p-3">
            <p className="flex items-center gap-1.5 font-mono text-[9px] tracking-[0.1em] text-muted-foreground uppercase">
              <Cog aria-hidden="true" className="size-3" strokeWidth={1.7} />
              {t("offerLabel")}
            </p>
            <p className="mt-2 truncate text-sm font-semibold">
              {t("offerTitle")}
            </p>
            <p className="mt-1 text-[11px] leading-snug text-muted-foreground">
              {t("offerMeta")}
            </p>
          </div>

          <div className="grid place-items-center">
            <span className="grid size-8 place-items-center rounded-full bg-accent text-accent-foreground">
              <ArrowRight aria-hidden="true" className="size-3.5" />
            </span>
          </div>

          <div className="min-w-0 rounded-lg border border-border bg-background p-3">
            <p className="flex items-center gap-1.5 font-mono text-[9px] tracking-[0.1em] text-muted-foreground uppercase">
              <PackageSearch
                aria-hidden="true"
                className="size-3"
                strokeWidth={1.7}
              />
              {t("needLabel")}
            </p>
            <p className="mt-2 truncate text-sm font-semibold">
              {t("needTitle")}
            </p>
            <p className="mt-1 text-[11px] leading-snug text-muted-foreground">
              {t("needMeta")}
            </p>
          </div>
        </div>

        <div className="mt-4 space-y-2">
          {rows.map((row, index) => (
            <div key={row.label}>
              <div className="flex items-center justify-between font-mono text-[9px] tracking-[0.1em] text-muted-foreground uppercase">
                <span>{row.label}</span>
                <Check
                  aria-hidden="true"
                  className="size-3 text-primary"
                  strokeWidth={2}
                />
              </div>
              <div className="mt-1 h-1 overflow-hidden rounded-full bg-surface-subtle">
                <span
                  className="match-bar-fill block h-full rounded-full bg-primary"
                  style={{
                    width: row.width,
                    animationDelay: `${180 + index * 110}ms`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 flex items-center justify-between gap-3 rounded-lg bg-footer px-3 py-2.5 text-footer-foreground">
          <span className="flex min-w-0 items-center gap-2 text-[10px] leading-snug text-footer-muted">
            <LockKeyhole
              aria-hidden="true"
              className="size-3.5 shrink-0 text-accent"
              strokeWidth={1.7}
            />
            <span className="leading-snug">{t("contact")}</span>
          </span>
          <span className="inline-flex shrink-0 items-center gap-1 text-[10px] font-medium text-accent">
            {t("open")}
            <ArrowRight aria-hidden="true" className="size-3" />
          </span>
        </div>
      </div>
    </div>
  );
}

export { MatchPreview };
