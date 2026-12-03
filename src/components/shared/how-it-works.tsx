import { cn } from "cn";
import {
  ArrowRight,
  Check,
  ClipboardList,
  Handshake,
  LockKeyhole,
  Mail,
  Phone,
  Radar,
} from "lucide-react";
import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import type { ReactNode } from "react";
import { Link } from "@/i18n/navigation";
import { siteRoutes } from "@/lib/site-routes";

function FigureShell({ children }: { children: ReactNode }) {
  return (
    <div className="relative flex h-full min-h-[20rem] flex-col overflow-hidden rounded-2xl border border-border bg-surface p-5 shadow-panel">
      {children}
    </div>
  );
}

async function HowItWorks() {
  const [t, match] = await Promise.all([
    getTranslations("HomePage"),
    getTranslations("MatchPreview"),
  ]);
  const locale = await getLocale();
  const routes = siteRoutes(locale);

  const steps = [
    { title: t("step1Title"), body: t("step1Body") },
    { title: t("step2Title"), body: t("step2Body") },
    { title: t("step3Title"), body: t("step3Body") },
  ];
  const icons = [ClipboardList, Radar, Handshake];
  const stepOneTags = [t("howCard1Tag1"), t("howCard1Tag2"), t("howCard1Tag3")];
  const stepTwoRows = [
    { label: match("categoryLabel"), width: "100%" },
    { label: match("capacityLabel"), width: "92%" },
    { label: match("leadTimeLabel"), width: "84%" },
  ];

  return (
    <section
      id="how-it-works"
      className="relative scroll-mt-24 overflow-hidden border-b border-border bg-background"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(73,199,253,0.10),transparent_60%)]"
      />

      <div className="relative mx-auto max-w-[82rem] px-5 py-20 sm:px-8 sm:py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="max-w-[22ch] text-h1">{t("howTitle")}</h2>
          <Link
            href={routes.platform}
            className="inline-flex items-center gap-2 text-sm font-medium text-primary underline-offset-4 hover:underline"
          >
            {t("platformCta")}
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>

        <div className="mt-12 space-y-6 lg:space-y-8">
          {steps.map((step, index) => {
            const Icon = icons[index];

            return (
              <div
                key={step.title}
                className={cn(
                  "grid gap-6 lg:items-stretch lg:gap-8",
                  index === 1
                    ? "lg:grid-cols-[1.2fr_0.8fr]"
                    : "lg:grid-cols-[0.8fr_1.2fr]",
                )}
              >
                <div className={cn(index === 1 && "lg:order-2")}>
                  <div className="relative flex h-full min-h-[20rem] flex-col overflow-hidden rounded-2xl border border-white/10 bg-[linear-gradient(145deg,rgba(17,40,71,0.98),rgba(7,24,45,0.99))] p-6 text-footer-foreground shadow-panel">
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/35 to-transparent"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute -top-20 -right-20 size-56 rounded-full bg-accent/10 blur-3xl"
                    />

                    <div className="relative flex items-start justify-between gap-4">
                      <span className="font-heading text-5xl leading-none text-accent/75 tabular-nums">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="grid size-10 place-items-center rounded-full border border-white/10 bg-white/5 text-accent">
                        <Icon
                          aria-hidden="true"
                          className="size-4"
                          strokeWidth={1.6}
                        />
                      </span>
                    </div>

                    <h3 className="relative mt-6 font-heading text-2xl font-semibold">
                      {step.title}
                    </h3>
                    <p className="relative mt-2 max-w-[34ch] text-sm leading-relaxed text-footer-muted">
                      {step.body}
                    </p>

                    <Icon
                      aria-hidden="true"
                      className="absolute -right-8 -bottom-8 size-36 text-white/[0.035]"
                      strokeWidth={1}
                    />
                  </div>
                </div>

                <div className={cn(index === 1 && "lg:order-1")}>
                  {index === 0 ? (
                    <FigureShell>
                      <div className="relative -mx-5 -mt-5 mb-5 h-32 overflow-hidden bg-footer">
                        <Image
                          src="/images/cnc-machining.webp"
                          alt={t("imageAlt")}
                          fill
                          sizes="(min-width: 1024px) 36vw, 100vw"
                          className="object-cover opacity-80"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-footer/85 via-footer/20 to-transparent" />
                        <span className="absolute top-4 left-4 rounded-full border border-white/15 bg-footer/70 px-2.5 py-1 font-mono text-[9px] tracking-[0.1em] text-footer-foreground uppercase backdrop-blur-sm">
                          {t("howFigure1Label")}
                        </span>
                        <p className="absolute bottom-3 left-4 font-heading text-xl font-semibold text-footer-foreground">
                          {match("offerTitle")}
                        </p>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <p className="font-mono text-[9px] tracking-[0.1em] text-muted-foreground uppercase">
                            {match("categoryLabel")}
                          </p>
                          <p className="mt-1 text-sm font-medium">
                            {match("categoryValue")}
                          </p>
                        </div>
                        <div>
                          <p className="font-mono text-[9px] tracking-[0.1em] text-muted-foreground uppercase">
                            {match("capacityLabel")}
                          </p>
                          <p className="mt-1 text-sm font-medium">
                            {match("offerMeta")}
                          </p>
                        </div>
                      </div>

                      <div className="mt-auto flex flex-wrap gap-2 pt-5">
                        {stepOneTags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-sm border border-border bg-background px-2 py-1 font-mono text-[9px] tracking-[0.08em] text-muted-foreground uppercase"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <p className="mt-4 text-xs text-muted-foreground">
                        {t("howFigure1Availability")}
                      </p>
                    </FigureShell>
                  ) : null}

                  {index === 1 ? (
                    <FigureShell>
                      <div className="flex items-center justify-between gap-3 border-b border-border pb-4">
                        <p className="label-tech">{match("windowTitle")}</p>
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/15 bg-primary/5 px-2 py-1 text-[10px] font-medium text-primary">
                          <Check
                            aria-hidden="true"
                            className="size-3"
                            strokeWidth={2}
                          />
                          {match("strength")}
                        </span>
                      </div>

                      <div className="mt-5 grid grid-cols-2 gap-3">
                        <div className="rounded-lg border border-border bg-background p-3">
                          <p className="font-mono text-[9px] tracking-[0.1em] text-muted-foreground uppercase">
                            {match("offerLabel")}
                          </p>
                          <p className="mt-2 text-sm font-semibold">
                            {match("offerTitle")}
                          </p>
                          <p className="mt-1 text-[11px] text-muted-foreground">
                            {match("offerMeta")}
                          </p>
                        </div>
                        <div className="rounded-lg border border-border bg-background p-3">
                          <p className="font-mono text-[9px] tracking-[0.1em] text-muted-foreground uppercase">
                            {match("needLabel")}
                          </p>
                          <p className="mt-2 text-sm font-semibold">
                            {match("needTitle")}
                          </p>
                          <p className="mt-1 text-[11px] text-muted-foreground">
                            {match("needMeta")}
                          </p>
                        </div>
                      </div>

                      <div className="mt-5 space-y-2">
                        {stepTwoRows.map((row) => (
                          <div key={row.label}>
                            <div className="flex items-center justify-between font-mono text-[9px] tracking-[0.08em] text-muted-foreground uppercase">
                              <span>{row.label}</span>
                              <Check
                                aria-hidden="true"
                                className="size-3 text-primary"
                                strokeWidth={2}
                              />
                            </div>
                            <div className="mt-1 h-1 overflow-hidden rounded-full bg-surface-subtle">
                              <span
                                className="block h-full rounded-full bg-primary"
                                style={{ width: row.width }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="mt-auto flex items-center justify-between gap-3 rounded-lg bg-footer px-3 py-2.5 text-footer-foreground">
                        <span className="flex items-center gap-2 text-[10px] text-footer-muted">
                          <LockKeyhole
                            aria-hidden="true"
                            className="size-3.5 text-accent"
                            strokeWidth={1.7}
                          />
                          {match("contact")}
                        </span>
                        <ArrowRight
                          aria-hidden="true"
                          className="size-3.5 text-accent"
                        />
                      </div>
                    </FigureShell>
                  ) : null}

                  {index === 2 ? (
                    <FigureShell>
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex -space-x-2">
                          <span className="grid size-9 place-items-center rounded-full border-2 border-surface bg-primary font-heading text-sm font-semibold text-primary-foreground">
                            A
                          </span>
                          <span className="grid size-9 place-items-center rounded-full border-2 border-surface bg-footer font-heading text-sm font-semibold text-footer-foreground">
                            B
                          </span>
                        </div>
                        <p className="label-tech">{t("howFigure3Label")}</p>
                      </div>

                      <div className="mt-6 rounded-xl bg-footer p-5 text-footer-foreground">
                        <span className="grid size-10 place-items-center rounded-full bg-accent text-accent-foreground">
                          <LockKeyhole
                            aria-hidden="true"
                            className="size-4"
                            strokeWidth={1.8}
                          />
                        </span>
                        <p className="mt-4 font-heading text-2xl font-semibold">
                          {t("howFigure3Title")}
                        </p>
                        <div className="mt-4 flex flex-wrap gap-2">
                          <span className="inline-flex items-center gap-1.5 rounded-sm border border-footer-border px-2 py-1.5 text-[11px] text-footer-muted">
                            <Mail
                              aria-hidden="true"
                              className="size-3.5 text-accent"
                            />
                            {t("howFigure3Email")}
                          </span>
                          <span className="inline-flex items-center gap-1.5 rounded-sm border border-footer-border px-2 py-1.5 text-[11px] text-footer-muted">
                            <Phone
                              aria-hidden="true"
                              className="size-3.5 text-accent"
                            />
                            {t("howFigure3Phone")}
                          </span>
                        </div>
                      </div>

                      <p className="mt-auto pt-5 text-xs text-muted-foreground">
                        {t("howFigure3Note")}
                      </p>
                    </FigureShell>
                  ) : null}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export { HowItWorks };
