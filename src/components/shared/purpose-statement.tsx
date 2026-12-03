import { ArrowRight } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { buttonVariants } from "@/components/ui/button";
import { appUrl } from "@/lib/app-url";

async function PurposeStatement() {
  const t = await getTranslations("HomePage");
  const locale = await getLocale();
  const signUpHref = appUrl(`/${locale}/sign-up`);

  return (
    <div className="mx-auto mt-6 max-w-[68rem]">
      <h2 className="text-center text-[clamp(2rem,4vw,3rem)] leading-[1.18] font-semibold tracking-[-0.012em] text-balance text-foreground">
        {t("missionStatementLead")}{" "}
        <span className="text-accent-strong">
          {t("missionStatementAccent1")}
        </span>
        {t("missionStatementMiddle")}{" "}
        <span className="text-accent-strong">
          {t("missionStatementAccent2")}
        </span>
      </h2>

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <a
          href={signUpHref}
          className={buttonVariants({ variant: "outline", size: "sm" })}
        >
          {t("missionSupplyAction")}
          <ArrowRight aria-hidden="true" className="size-3.5" />
        </a>
        <a
          href={signUpHref}
          className={buttonVariants({ variant: "outline", size: "sm" })}
        >
          {t("missionDemandAction")}
          <ArrowRight aria-hidden="true" className="size-3.5" />
        </a>
      </div>
    </div>
  );
}

export { PurposeStatement };
