import { cn } from "cn";
import { ClipboardList, Handshake, Radar } from "lucide-react";
import { getTranslations } from "next-intl/server";

function HorizontalArrow({ direction }: { direction: "left" | "right" }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 120 24"
      fill="none"
      className="h-6 w-full text-primary drop-shadow-[0_0_8px_rgba(29,111,242,0.35)]"
    >
      <g
        transform={
          direction === "left" ? "translate(120 0) scale(-1 1)" : undefined
        }
      >
        <path
          d="M4 12 H106"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="4" cy="12" r="2.5" fill="currentColor" />
        <path
          d="M104 5 L118 12 L104 19"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}

function VerticalArrow() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 48"
      fill="none"
      className="h-full w-6 text-primary drop-shadow-[0_0_8px_rgba(29,111,242,0.35)]"
    >
      <path
        d="M12 2 V38"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="12" cy="2" r="2.5" fill="currentColor" />
      <path
        d="M5 32 L12 44 L19 32"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

async function HowItWorks() {
  const t = await getTranslations("HomePage");

  const steps = [
    { title: t("step1Title"), body: t("step1Body") },
    { title: t("step2Title"), body: t("howStep2Body") },
    { title: t("step3Title"), body: t("step3Body") },
  ];
  const icons = [ClipboardList, Radar, Handshake];

  return (
    <section id="how-it-works" className="relative scroll-mt-24">
      <div
        aria-hidden="true"
        className="how-bg pointer-events-none absolute inset-x-0 -top-12 -bottom-12"
      >
        <div className="how-sweep absolute inset-0" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(73,199,253,0.18),transparent_58%)]" />
      </div>

      <div className="relative mx-auto max-w-[64rem] px-5 py-16 sm:px-8 sm:py-20">
        <div className="text-center">
          <p className="label-tech label-tech-line text-sm text-accent-strong">
            {t("howItWorksCta")}
          </p>
          <h2 className="mx-auto mt-3 text-h1">
            {t("howTitle")}{" "}
            <span className="text-primary">{t("howTitleAccent")}</span>
          </h2>
        </div>

        <ol className="mt-10">
          {steps.map((step, index) => {
            const Icon = icons[index];
            const isLeft = index % 2 === 0;

            return (
              <li
                key={step.title}
                className={cn("relative", index > 0 && "mt-12 lg:-mt-24")}
              >
                <div
                  className={cn(
                    "flex",
                    isLeft ? "lg:justify-start" : "lg:justify-end",
                  )}
                >
                  <article className="relative flex min-h-[12rem] w-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[linear-gradient(145deg,rgba(17,40,71,0.98),rgba(7,24,45,0.99))] p-5 text-footer-foreground shadow-panel sm:p-6 lg:w-[26.25rem]">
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

                    <h3 className="relative mt-5 font-heading text-2xl font-semibold">
                      {step.title}
                    </h3>
                    <p className="relative mt-2 max-w-[36ch] text-sm leading-relaxed text-footer-muted">
                      {step.body}
                    </p>

                    <div className="relative mt-auto flex items-center gap-3 pt-4">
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

                {index > 0 ? (
                  <>
                    <div
                      aria-hidden="true"
                      className="absolute -top-12 left-1/2 z-10 flex h-12 w-6 -translate-x-1/2 lg:hidden"
                    >
                      <VerticalArrow />
                    </div>
                    <div
                      aria-hidden="true"
                      className="absolute top-6 left-1/2 z-10 hidden w-[7.5rem] -translate-x-1/2 lg:block"
                    >
                      <HorizontalArrow direction={isLeft ? "left" : "right"} />
                    </div>
                  </>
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
