import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { NewsContent } from "@/features/site/news-content";
import { publicPageMetadata } from "@/lib/seo";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Metadata" });
  const path = locale === "pt" ? "/novidades" : "/news";

  return publicPageMetadata({
    locale,
    path,
    title: t("newsTitle"),
    description: t("newsDescription"),
  });
}

export default function Page() {
  return <NewsContent />;
}
