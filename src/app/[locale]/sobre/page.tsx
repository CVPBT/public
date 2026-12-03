import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { AboutContent } from "@/features/site/about-content";
import { publicPageMetadata } from "@/lib/seo";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Metadata" });

  return publicPageMetadata({
    locale,
    pathKey: "about",
    title: t("aboutTitle"),
    description: t("aboutDescription"),
  });
}

export default function Page() {
  return <AboutContent />;
}
