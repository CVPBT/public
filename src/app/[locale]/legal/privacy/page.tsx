import { getTranslations } from "next-intl/server";
import { LegalDocument } from "@/features/legal/components/legal-document";
import { privacySections } from "@/features/legal/sections";
import { publicPageMetadata } from "@/lib/seo";

type Props = {
  params: Promise<{ locale: string }>;
};

// Alias em inglês de `/legal/privacidade`.
export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({
    locale,
    namespace: "Legal.privacy",
  });

  return publicPageMetadata({
    locale,
    path: "/legal/privacy",
    title: t("metaTitle"),
    description: t("metaDescription"),
  });
}

export default function PrivacyAliasPage() {
  return <LegalDocument namespace="Legal.privacy" sections={privacySections} />;
}
