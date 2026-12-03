import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { ContactContent } from "@/features/site/contact-content";
import { publicPageMetadata } from "@/lib/seo";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Metadata" });
  const path = locale === "pt" ? "/contacto" : "/contact";

  return publicPageMetadata({
    locale,
    path,
    title: t("contactTitle"),
    description: t("contactDescription"),
  });
}

export default function Page() {
  return <ContactContent />;
}
