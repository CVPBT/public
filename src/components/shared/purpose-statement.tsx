import { getTranslations } from "next-intl/server";

async function PurposeStatement() {
  const t = await getTranslations("HomePage");

  return (
    <h2 className="mx-auto mt-6 max-w-[68rem] text-center text-[clamp(2rem,4vw,3rem)] leading-[1.18] font-semibold tracking-[-0.012em] text-balance text-foreground">
      {t("missionStatementLead")}{" "}
      <span className="text-accent-strong">{t("missionStatementAccent1")}</span>
      {t("missionStatementMiddle")}{" "}
      <span className="text-accent-strong">{t("missionStatementAccent2")}</span>
    </h2>
  );
}

export { PurposeStatement };
