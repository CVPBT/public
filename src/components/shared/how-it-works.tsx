import { cn } from "cn";
import {
  ArrowDown,
  ArrowDownLeft,
  ArrowDownRight,
  ClipboardList,
  Handshake,
  Radar,
} from "lucide-react";
import { getTranslations } from "next-intl/server";

async function HowItWorks() {
  const t = await getTranslations("HomePage");

  const steps = [
    { title: t("step1Title"), body: t("step1Body") },
    { title: t("step2Title"), body: t("howStep2Body") },
    { title: t("step3Title"), body: t("step3Body") },
  ];
  const icons = [ClipboardList, Radar, Handshake];

  return (
    <section
      id="how-it-works"
      className="relative scroll-mt-24 overflow-hidden border-b border-border bg-background"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(73,199,253,0.12),transparent_58%)]"
      />

      <div className="relative mx-auto max-w-[64rem] px-5 py-20 sm:px-8 sm:py-24">
        <div className="text-center">
          <p className="font-mono text-[10px] font-medium tracking-[0.22em] text-primary uppercase">
            {t("howItWorksCta")}
          </p>
          <h2 className="mx-auto mt-3 max-w-[20ch] text-h1">{t("howTitle")}</h2>
        </div>

        <ol className="mt-12">
          {steps.map((step, index) => {
            const Icon = icons[index];
            const isLeft = index % 2 === 0;

            return (
              <li key={step.title}>
                <div
                  className={cn(
                    "flex",
                    isLeft ? "lg:justify-start" : "lg:justify-end",
                  )}
                >
                  <article className="relative flex min-h-[14rem] w-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[linear-gradient(145deg,rgba(17,40,71,0.98),rgba(7,24,45,0.99))] p-6 text-footer-foreground shadow-panel sm:p-7 lg:w-[30rem]">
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
                    <p className="relative mt-2 max-w-[36ch] text-sm leading-relaxed text-footer-muted">
                      {step.body}
                    </p>

                    <div className="relative mt-auto flex items-center gap-3 pt-6">
                      <span
                        aria-hidden="true"
                        className="h-px flex-1 bg-white/10"
                      />
                      <span className="font-mono text-[9px] tracking-[0.12em] text-white/35 uppercase">
                        {String(index + 1).padStart(2, "0")} / 03
                      </span>
                    </div>

                    <Icon
                      aria-hidden="true"
                      className="absolute -right-8 -bottom-8 size-36 text-white/[0.035]"
                      strokeWidth={1}
                    />
                  </article>
                </div>

                {index < steps.length - 1 ? (
                  <div
                    aria-hidden="true"
                    className={cn(
                      "flex h-16 items-center justify-center lg:h-20",
                      isLeft
                        ? "lg:justify-end lg:pr-56"
                        : "lg:justify-start lg:pl-56",
                    )}
                  >
                    <span className="flex items-center gap-1.5">
                      <span className="size-1 rounded-full bg-primary/25" />
                      <span className="size-1.5 rounded-full bg-primary/40" />
                      <span className="grid size-12 place-items-center rounded-full border border-primary/20 bg-surface text-primary shadow-[0_0_30px_-8px_rgba(73,199,253,0.45)]">
                        <ArrowDown
                          aria-hidden="true"
                          className="size-5 lg:hidden"
                          strokeWidth={1.5}
                        />
                        {isLeft ? (
                          <ArrowDownRight
                            aria-hidden="true"
                            className="hidden size-5 lg:block"
                            strokeWidth={1.5}
                          />
                        ) : (
                          <ArrowDownLeft
                            aria-hidden="true"
                            className="hidden size-5 lg:block"
                            strokeWidth={1.5}
                          />
                        )}
                      </span>
                    </span>
                  </div>
                ) : null}
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

export { HowItWorks };
