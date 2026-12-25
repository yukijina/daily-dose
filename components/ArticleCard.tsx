import Image from "next/image";
import Link from "next/link";
import type { Article } from "@/lib/articles";

export function ArticleCard({ article, heading: Heading }: { article: Article; heading: "h2" | "h3" }) {
  return (
    <article className="article-card">
      {/* The title says what the article is about, so the image is decorative here. */}
      <Image src={article.image.src} alt="" width={1200} height={675} loading="eager" />
      <div className="article-card-copy">
        <Heading>
          <Link href={`/articles/${article.slug}`}>{article.title}</Link>
        </Heading>
        <p>{article.summary}</p>
      </div>
    </article>
  );
}
