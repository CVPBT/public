import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { PlatformContent } from "@/features/site/platform-content";
import { publicPageMetadata } from "@/lib/seo";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Metadata" });
  const path = locale === "pt" ? "/plataforma" : "/platform";

  return publicPageMetadata({
    locale,
    path,
    title: t("platformTitle"),
    description: t("platformDescription"),
  });
}

export default function Page() {
  return <PlatformContent />;
}
