import type { Metadata } from "next";
import { ArticleCard } from "@/components/ArticleCard";
import { articles } from "@/lib/articles";

export const metadata: Metadata = {
  title: "Articles | Daily Dose",
  description: "Short, plain-language reads on supplements, exercise and recovery.",
};

export default function ArticlesPage() {
  return (
    <main id="main" className="page-section articles" tabIndex={-1}>
      <h1>Articles</h1>
      <p>Short, plain-language reads on supplements, exercise and recovery.</p>
      <ul className="article-grid">
        {articles.map((article) => (
          <li key={article.slug}>
            <ArticleCard article={article} heading="h2" />
          </li>
        ))}
      </ul>
    </main>
  );
}
