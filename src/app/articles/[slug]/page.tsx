import Link from "next/link";
import { notFound } from "next/navigation";
import { articles, getArticleBySlug, getRecentArticles } from "@/data/articles";
import type { Metadata } from "next";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return articles.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    return {
      title: "Article Not Found",
    };
  }

  return {
    title: article.title,
    description: article.excerpt,
    openGraph: {
      title: article.title,
      description: article.excerpt,
      type: "article",
      publishedTime: article.publishedAt,
      authors: [article.author],
    },
  };
}

export default async function ArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const relatedArticles = getRecentArticles(3).filter(
    (a) => a.slug !== article.slug
  );

  return (
    <>
      {/* Article Header */}
      <section className="py-20 md:py-28 border-b border-[#e5e5e5]">
        <div className="mx-auto max-w-3xl px-6">
          <Link
            href="/articles"
            className="inline-flex items-center gap-2 text-sm text-[#737373] hover:text-[#059669] transition-colors"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 16l-4-4m0 0l4-4m-4 4h18" />
            </svg>
            Back to Articles
          </Link>

          <div className="mt-8 flex items-center gap-3">
            <span className="inline-flex items-center rounded-full bg-[#3ecf8e]/10 px-3 py-1 text-xs font-medium text-[#059669]">
              {article.category}
            </span>
            <span className="text-xs text-[#a3a3a3]">
              {article.readTime}
            </span>
          </div>

          <h1 className="mt-6 font-[family-name:var(--font-serif)] text-3xl sm:text-4xl md:text-5xl font-semibold tracking-[-0.02em] leading-[1.15]">
            {article.title}
          </h1>

          <p className="mt-6 text-lg text-[#737373] leading-relaxed">
            {article.excerpt}
          </p>

          <div className="mt-8 flex items-center gap-4 text-sm text-[#a3a3a3]">
            <span>{article.author}</span>
            <span>·</span>
            <time>
              {new Date(article.publishedAt).toLocaleDateString("en-US", {
                month: "long",
                day: "numeric",
                year: "numeric",
              })}
            </time>
          </div>
        </div>
      </section>

      {/* Article Content */}
      <article className="py-16 md:py-20">
        <div className="mx-auto max-w-3xl px-6">
          <div className="prose-article">
            {article.content.split('\n').map((line, i) => {
              const trimmed = line.trim();

              if (trimmed.startsWith('## ')) {
                return (
                  <h2 key={i} className="font-[family-name:var(--font-serif)] text-2xl md:text-3xl font-semibold tracking-[-0.02em] mt-16 mb-6 first:mt-0">
                    {trimmed.replace('## ', '')}
                  </h2>
                );
              }

              if (trimmed.startsWith('### ')) {
                return (
                  <h3 key={i} className="font-[family-name:var(--font-serif)] text-xl md:text-2xl font-semibold tracking-[-0.01em] mt-12 mb-4">
                    {trimmed.replace('### ', '')}
                  </h3>
                );
              }

              if (trimmed.startsWith('**') && trimmed.endsWith('**')) {
                return (
                  <p key={i} className="font-semibold text-[#171717] mt-8 mb-3">
                    {trimmed.replace(/\*\*/g, '')}
                  </p>
                );
              }

              if (trimmed.startsWith('- ')) {
                return (
                  <li key={i} className="text-[#525252] leading-relaxed ml-4 mb-2 list-disc">
                    {trimmed.replace('- ', '').replace(/\*\*(.+?)\*\*/g, '$1')}
                  </li>
                );
              }

              if (/^\d+\.\s/.test(trimmed)) {
                return (
                  <li key={i} className="text-[#525252] leading-relaxed ml-4 mb-2 list-decimal">
                    {trimmed.replace(/^\d+\.\s/, '').replace(/\*\*(.+?)\*\*/g, '$1')}
                  </li>
                );
              }

              if (trimmed && !trimmed.startsWith('-') && !trimmed.startsWith('*')) {
                return (
                  <p key={i} className="text-[#525252] leading-relaxed mb-4">
                    {trimmed.split(/\*\*(.+?)\*\*/g).map((part, j) =>
                      j % 2 === 1 ? <strong key={j} className="text-[#171717]">{part}</strong> : part
                    )}
                  </p>
                );
              }

              return null;
            })}
          </div>
        </div>
      </article>

      {/* Share */}
      <section className="border-t border-[#e5e5e5] py-8">
        <div className="mx-auto max-w-3xl px-6">
          <div className="flex items-center justify-between">
            <Link
              href="/articles"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#059669] hover:text-[#3ecf8e] transition-colors"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 16l-4-4m0 0l4-4m-4 4h18" />
              </svg>
              All Articles
            </Link>
            <div className="flex items-center gap-1">
              <span className="text-sm text-[#a3a3a3] mr-2">Share</span>
              <button className="w-10 h-10 rounded-full border border-[#e5e5e5] flex items-center justify-center text-[#a3a3a3] hover:border-[#3ecf8e] hover:text-[#3ecf8e] transition-colors">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
                </svg>
              </button>
              <button className="w-10 h-10 rounded-full border border-[#e5e5e5] flex items-center justify-center text-[#a3a3a3] hover:border-[#3ecf8e] hover:text-[#3ecf8e] transition-colors">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Related Articles */}
      {relatedArticles.length > 0 && (
        <section className="py-20 border-t border-[#e5e5e5]">
          <div className="mx-auto max-w-[72rem] px-6">
            <p className="text-xs font-medium tracking-[0.05em] text-[#a3a3a3] uppercase">
              Continue Reading
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-serif)] text-2xl sm:text-3xl font-semibold tracking-[-0.02em]">
              Related Articles
            </h2>

            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {relatedArticles.slice(0, 2).map((related) => (
                <article key={related.slug} className="group">
                  <Link href={`/articles/${related.slug}`} className="block h-full">
                    <div className="rounded-2xl border border-[#e5e5e5] p-8 h-full hover:border-[#3ecf8e]/50 hover:shadow-sm transition-all">
                      <div className="flex items-center gap-3">
                        <span className="inline-flex items-center rounded-full bg-[#3ecf8e]/10 px-3 py-1 text-xs font-medium text-[#059669]">
                          {related.category}
                        </span>
                        <span className="text-xs text-[#a3a3a3]">
                          {related.readTime}
                        </span>
                      </div>
                      <h3 className="mt-4 font-[family-name:var(--font-serif)] text-xl font-semibold tracking-[-0.01em] group-hover:text-[#059669] transition-colors">
                        {related.title}
                      </h3>
                      <p className="mt-3 text-sm text-[#737373] leading-relaxed">
                        {related.excerpt}
                      </p>
                      <div className="mt-4 flex items-center gap-2 text-sm font-medium text-[#059669]">
                        <span>Read article</span>
                        <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                      </div>
                    </div>
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
