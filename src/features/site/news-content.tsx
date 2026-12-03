import { ArrowRight } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { buttonVariants } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { siteRoutes } from "@/lib/site-routes";

async function NewsContent() {
  const t = await getTranslations("News");
  const home = await getTranslations("HomePage");
  const locale = await getLocale();
  const routes = siteRoutes(locale);

  const articles = [
    {
      id: "capacidade-ociosa",
      category: t("article1Category"),
      date: t("article1Date"),
      title: t("article1Title"),
      paragraphs: [t("article1Body1"), t("article1Body2")],
    },
    {
      id: "producao-cnc",
      category: t("article2Category"),
      date: t("article2Date"),
      title: t("article2Title"),
      paragraphs: [t("article2Body1"), t("article2Body2")],
    },
    {
      id: "armazenagem",
      category: t("article3Category"),
      date: t("article3Date"),
      title: t("article3Title"),
      paragraphs: [t("article3Body1"), t("article3Body2")],
    },
  ];

  return (
    <div className="mx-auto w-full max-w-[78rem] px-5 py-12 sm:px-8 sm:py-16">
      <header className="max-w-[70ch] border-b border-border pb-10">
        <p className="label-tech flex items-center gap-3">
          <span aria-hidden="true" className="h-0.5 w-8 bg-primary" />
          {t("eyebrow")}
        </p>
        <h1 className="mt-5 text-h1">{t("title")}</h1>
        <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
          {t("intro")}
        </p>
      </header>

      <div className="divide-y divide-border">
        {articles.map((article) => (
          <article
            key={article.id}
            id={article.id}
            className="grid scroll-mt-24 gap-6 py-10 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-12"
          >
            <div className="flex flex-col gap-2">
              <p className="label-tech">{article.category}</p>
              <time className="text-sm text-muted-foreground">
                {article.date}
              </time>
            </div>
            <div className="max-w-[70ch]">
              <h2 className="text-h2">{article.title}</h2>
              <div className="mt-4 flex flex-col gap-4">
                {article.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="leading-relaxed text-muted-foreground"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>

      <section className="mt-6 flex flex-col gap-5 border-l-4 border-accent bg-surface p-7 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-h3">{t("title")}</h2>
          <p className="mt-2 max-w-[52ch] text-sm leading-relaxed text-muted-foreground">
            {t("intro")}
          </p>
        </div>
        <Link
          href={routes.contact}
          className={buttonVariants({ variant: "outline", size: "sm" })}
        >
          {home("talkToUs")}
          <ArrowRight aria-hidden="true" className="size-3.5" />
        </Link>
      </section>
    </div>
  );
}

export { NewsContent };
