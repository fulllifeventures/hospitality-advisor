"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { articles } from "@/data/articles";
import { ShineCard } from "@/components/AnimatedElements";

export default function ArticlesPage() {
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );

    const elements = document.querySelectorAll(
      ".animate-on-scroll, .blur-reveal, .stagger-children"
    );
    elements.forEach((el) => observerRef.current?.observe(el));

    return () => observerRef.current?.disconnect();
  }, []);

  return (
    <>
      {/* Header with Diagonal Pattern */}
      <section
        className="py-24 border-b border-[#e5e5e5] relative overflow-hidden"
        style={{
          background: `repeating-linear-gradient(
            45deg,
            transparent,
            transparent 10px,
            rgba(62, 207, 142, 0.03) 10px,
            rgba(62, 207, 142, 0.03) 11px
          )`,
        }}
      >
        {/* Floating decorative elements */}
        <div className="absolute top-10 right-20 w-20 h-20 rounded-full bg-[#3ecf8e]/10 floating-slow hidden lg:block" />
        <div className="absolute bottom-10 left-32 w-16 h-16 rounded-full bg-[#059669]/10 floating hidden lg:block" />

        <div className="mx-auto max-w-[72rem] px-6 relative z-10">
          <p
            className="text-xs font-medium tracking-[0.05em] text-[#a3a3a3] uppercase"
            style={{ animation: "fade-in-up 0.6s ease forwards", animationDelay: "0.1s", opacity: 0 }}
          >
            Knowledge Base
          </p>
          <h1
            className="mt-2 font-[family-name:var(--font-serif)] text-4xl sm:text-5xl font-semibold tracking-[-0.02em]"
            style={{ animation: "fade-in-up 0.8s ease forwards", animationDelay: "0.2s", opacity: 0 }}
          >
            Articles
          </h1>
          <p
            className="mt-6 text-lg text-[#737373] max-w-2xl leading-relaxed"
            style={{ animation: "fade-in-up 0.8s ease forwards", animationDelay: "0.3s", opacity: 0 }}
          >
            In-depth guides and strategic insights for hospitality finance
            professionals seeking clarity in a complex industry.
          </p>
        </div>
      </section>

      {/* Articles List */}
      <section className="py-16">
        <div className="mx-auto max-w-[72rem] px-6">
          <div className="space-y-4">
            {articles.map((article, index) => (
              <ShineCard key={article.slug} className="animate-on-scroll" style={{ transitionDelay: `${Math.min(index * 0.05, 0.3)}s` } as React.CSSProperties}>
                <article className="group">
                  <Link
                    href={`/articles/${article.slug}`}
                    className="block rounded-2xl border border-[#e5e5e5] overflow-hidden hover:border-[#3ecf8e]/50 hover:shadow-lg transition-all duration-300"
                  >
                    <div className="flex flex-col md:flex-row">
                      {article.featuredImage && (
                        <div className="relative w-full md:w-64 h-48 md:h-auto shrink-0 overflow-hidden bg-[#f5f5f5]">
                          <img
                            src={article.featuredImage}
                            alt={article.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          {/* Hover overlay */}
                          <div className="absolute inset-0 bg-gradient-to-r from-[#3ecf8e]/0 to-[#3ecf8e]/0 group-hover:from-[#3ecf8e]/10 group-hover:to-transparent transition-all duration-500" />
                        </div>
                      )}
                      <div className="flex-1 p-6 md:p-8 flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-3">
                            <span className="inline-flex items-center rounded-full bg-[#3ecf8e]/10 px-3 py-1 text-xs font-medium text-[#059669]">
                              {article.category}
                            </span>
                            <span className="text-xs text-[#a3a3a3]">
                              {article.readTime}
                            </span>
                          </div>
                          <h2 className="mt-3 font-[family-name:var(--font-serif)] text-xl md:text-2xl font-semibold tracking-[-0.01em] group-hover:text-[#059669] transition-colors">
                            {article.title}
                          </h2>
                          <p className="mt-3 text-[#737373] leading-relaxed line-clamp-2">
                            {article.excerpt}
                          </p>
                        </div>
                        <div className="flex items-center gap-2 text-sm font-medium text-[#059669] shrink-0 md:mt-4">
                          <span>Read</span>
                          <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </Link>
                </article>
              </ShineCard>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-24 border-t border-[#e5e5e5] relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute -right-20 top-1/2 -translate-y-1/2 w-64 h-64 rounded-full bg-[#3ecf8e]/5 morph-blob hidden lg:block" />

        <div className="mx-auto max-w-[72rem] px-6 relative z-10">
          <div className="max-w-xl mx-auto text-center animate-on-scroll">
            <p className="text-xs font-medium tracking-[0.05em] text-[#a3a3a3] uppercase">
              Stay Informed
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-serif)] text-2xl sm:text-3xl font-semibold tracking-[-0.02em]">
              Get insights delivered
            </h2>
            <p className="mt-4 text-[#737373]">
              Join hospitality finance professionals receiving our latest articles.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 rounded-full border border-[#e5e5e5] px-5 py-3 text-sm focus:border-[#3ecf8e] focus:outline-none focus:ring-2 focus:ring-[#3ecf8e]/20 transition-all"
              />
              <button className="group rounded-full bg-[#0a0a0a] px-6 py-3 text-sm font-medium text-white hover:bg-[#262626] transition-all hover:shadow-lg hover:-translate-y-0.5">
                <span className="flex items-center gap-2">
                  Subscribe
                  <svg className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
