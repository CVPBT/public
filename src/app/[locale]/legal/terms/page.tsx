import { getTranslations } from "next-intl/server";
import { LegalDocument } from "@/features/legal/components/legal-document";
import { termsSections } from "@/features/legal/sections";
import { publicPageMetadata } from "@/lib/seo";

type Props = {
  params: Promise<{ locale: string }>;
};

// Alias em inglês de `/legal/termos`.
export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({
    locale,
    namespace: "Legal.terms",
  });

  return publicPageMetadata({
    locale,
    path: "/legal/terms",
    title: t("metaTitle"),
    description: t("metaDescription"),
  });
}

export default function TermsAliasPage() {
  return <LegalDocument namespace="Legal.terms" sections={termsSections} />;
}
