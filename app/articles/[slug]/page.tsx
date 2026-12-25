import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleCard } from "@/components/ArticleCard";
import { articles } from "@/lib/articles";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return articles.map(({ slug }) => ({ slug }));
}

async function getArticle(params: Props["params"]) {
  const { slug } = await params;
  return articles.find((article) => article.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { title, summary } = await getArticle(params);
  return { title: `${title} | Daily Dose`, description: summary };
}

export default async function ArticlePage({ params }: Props) {
  const article = await getArticle(params);
  const related = articles.filter(({ slug }) => slug !== article.slug);

  return (
    <main id="main" className="page-section" tabIndex={-1}>
      <article className="article">
        <Link className="text-link" href="/articles">
          All articles
        </Link>
        <h1>{article.title}</h1>
        <p className="article-intro">{article.intro}</p>
        <Image
          src={article.image.src}
          alt={article.image.alt}
          width={1200}
          height={675}
          loading="eager"
        />

        {article.sections.map(({ heading, paragraphs }) => (
          <section key={heading}>
            <h2>{heading}</h2>
            {paragraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </section>
        ))}

        <Link className="button" href="/discover">
          Browse supplements
        </Link>

        <section className="article-sources">
          <h2>Sources</h2>
          <ul>
            {article.sources.map(({ label, url }) => (
              <li key={url}>
                <a className="text-link" href={url} target="_blank" rel="noopener noreferrer">
                  {label}
                  <span className="visually-hidden"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      </article>

      <aside className="related" aria-labelledby="related-title">
        <h2 id="related-title">Read next</h2>
        <ul className="article-grid">
          {related.map((item) => (
            <li key={item.slug}>
              <ArticleCard article={item} heading="h3" />
            </li>
          ))}
        </ul>
      </aside>
    </main>
  );
}
