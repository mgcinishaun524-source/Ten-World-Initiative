import React from 'react';
import {
  ArrowLeft,
  Calendar,
  Clock,
  User,
  FileQuestion,
  ChevronRight,
} from 'lucide-react';
import { Reveal, IOSButton } from '../components/ui/Primitives';
import { RoutePath, useRouter } from '../lib/router';
import { NEWS_ARTICLES, NewsArticle } from '../data/newsContent';

export function NewsArticlePage() {
  const { routeState, navigate } = useRouter();
  const slug = routeState?.slug ?? null;
  const article: NewsArticle | null = slug
    ? NEWS_ARTICLES.find((a) => a.slug === slug) ?? null
    : null;

  // ── NOT FOUND ──────────────────────────────────────────────────────
  if (!article) {
    return (
      <div className="min-h-screen bg-[#FFFFFF] flex items-center justify-center">
        <section className="py-32 text-center px-5">
          <FileQuestion className="h-20 w-20 text-[#183B63]/20 mx-auto" />
          <h1 className="font-[family-name:var(--font-display)] text-2xl font-semibold text-[#183B63] mt-6">
            Article not found.
          </h1>
          <p className="text-[#64748B] mt-3">
            The article you're looking for doesn't exist or may have moved.
          </p>
          <IOSButton
            variant="navy"
            onClick={() => navigate('/news')}
            className="mt-8"
          >
            ← Back to News
          </IOSButton>
        </section>
      </div>
    );
  }

  // ── RELATED ARTICLES ───────────────────────────────────────────────
  let related = NEWS_ARTICLES.filter(
    (a) => a.slug !== article.slug && a.category === article.category
  ).slice(0, 3);
  if (related.length < 3) {
    const others = NEWS_ARTICLES.filter(
      (a) => a.slug !== article.slug && a.category !== article.category
    );
    related = [...related, ...others].slice(0, 3);
  }

  function goToArticle(a: NewsArticle) {
    navigate('/news/article' as RoutePath, { state: { slug: a.slug } });
  }

  return (
    <div className="bg-[#FFFFFF]">
      {/* ── HERO ──────────────────────────────────────────────────────── */}
      <div className="relative -mt-[74px] sm:-mt-[84px] min-h-[520px] sm:min-h-[640px]">
        <img
          src={article.coverImage}
          alt={article.title}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover"
        />
        {/* Dark gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#102B49]/95 via-[#102B49]/55 to-[#183B63]/30" />

        {/* Metadata overlay */}
        <div className="absolute bottom-0 inset-x-0 z-10 p-6 sm:p-10 lg:p-16 max-w-[900px]">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-[#A9D4F5]/70 text-xs mb-4">
            <button
              type="button"
              onClick={() => navigate('/news')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              News &amp; Blogs
            </button>
            <ChevronRight className="h-3 w-3" />
            <span className="capitalize">{article.category}</span>
          </div>

          {/* Category badge */}
          <span className="inline-block bg-[#C9A34A] text-[#102B49] text-[10px] font-bold uppercase tracking-[0.14em] rounded-full px-3 py-1 mb-4">
            {article.category}
          </span>

          {/* Title */}
          <h1 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl lg:text-5xl font-semibold text-white leading-[1.1] tracking-[-0.025em] mb-6">
            {article.title}
          </h1>

          {/* Author + meta row */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[#A9D4F5]/80">
            <span className="flex items-center gap-2">
              <span className="inline-flex h-8 w-8 rounded-full bg-[#C9A34A] items-center justify-center text-[#102B49] font-bold text-sm shrink-0">
                {article.author.charAt(0)}
              </span>
              <span>
                <span className="font-medium text-white">{article.author}</span>
                <span className="ml-1 text-[#A9D4F5]/70">· {article.authorRole}</span>
              </span>
            </span>
            <span className="flex items-center gap-1.5">
              <Calendar className="h-4 w-4 shrink-0" />
              {new Date(article.publishedAt).toLocaleDateString('en-GB', {
                day: 'numeric',
                month: 'long',
                year: 'numeric',
              })}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="h-4 w-4 shrink-0" />
              {article.readTime}
            </span>
          </div>
        </div>
      </div>

      {/* ── ARTICLE BODY ──────────────────────────────────────────────── */}
      <div className="max-w-[780px] mx-auto px-5 sm:px-8 py-14 sm:py-20">
        {/* Back link */}
        <button
          type="button"
          onClick={() => navigate('/news')}
          className="flex items-center gap-2 text-[#64748B] hover:text-[#183B63] transition-colors text-sm font-medium mb-10 group cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
          <span>Back to News &amp; Blogs</span>
        </button>

        <Reveal>
          {/* Article body */}
          <div
            className="text-[#172B43] text-[16.5px] leading-[1.85] [&_h3]:font-[family-name:var(--font-display)] [&_h3]:text-2xl [&_h3]:font-semibold [&_h3]:text-[#183B63] [&_h3]:mt-10 [&_h3]:mb-4 [&_p]:mb-5 [&_strong]:font-semibold [&_strong]:text-[#183B63]"
            dangerouslySetInnerHTML={{ __html: article.body }}
          />

          {/* Tags row */}
          <div className="flex flex-wrap gap-2 mt-8 pt-8 border-t border-[#183B63]/10 items-center">
            <span className="text-xs font-semibold text-[#64748B] mr-1">Tags:</span>
            {article.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-[#EAF4FC] text-[#183B63] text-xs font-medium px-3 py-1"
              >
                {tag}
              </span>
            ))}
          </div>
        </Reveal>
      </div>

      {/* ── RELATED ARTICLES ──────────────────────────────────────────── */}
      {related.length > 0 && (
        <section className="py-14 sm:py-20 bg-[#F5F8FC] border-t border-[#183B63]/8">
          <div className="max-w-[1340px] mx-auto px-5 sm:px-8">
            <Reveal>
              <h2 className="font-[family-name:var(--font-display)] text-2xl font-semibold text-[#183B63] mb-8">
                More From Ten World Initiative
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {related.map((rel) => (
                  <div
                    key={rel.id}
                    onClick={() => goToArticle(rel)}
                    className="bg-white rounded-3xl border border-[#183B63]/10 overflow-hidden shadow-[0_4px_24px_-8px_rgba(24,59,99,0.10)] hover:shadow-[0_12px_36px_-10px_rgba(24,59,99,0.18)] transition-all duration-300 cursor-pointer group"
                  >
                    <div className="aspect-[16/9] relative overflow-hidden">
                      <img
                        src={rel.coverImage}
                        alt={rel.title}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute top-3 left-3 bg-[#183B63] text-white text-[10px] font-semibold uppercase tracking-[0.14em] rounded-full px-2.5 py-1">
                        {rel.category}
                      </span>
                    </div>
                    <div className="p-5 sm:p-6">
                      <h3 className="font-[family-name:var(--font-display)] text-[16px] font-semibold text-[#183B63] leading-snug line-clamp-2">
                        {rel.title}
                      </h3>
                      <p className="mt-2 text-sm text-[#64748B] leading-relaxed line-clamp-2">
                        {rel.excerpt}
                      </p>
                      <div className="mt-4 pt-4 border-t border-[#183B63]/8 flex items-center gap-3 text-xs text-[#64748B] flex-wrap">
                        <span className="flex items-center gap-1">
                          <User className="h-3.5 w-3.5" />
                          {rel.author}
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3.5 w-3.5" />
                          {new Date(rel.publishedAt).toLocaleDateString('en-GB', {
                            month: 'short',
                            year: 'numeric',
                          })}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5" />
                          {rel.readTime}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-10 text-center">
                <IOSButton
                  variant="outline-navy"
                  onClick={() => navigate('/news')}
                >
                  View All News
                </IOSButton>
              </div>
            </Reveal>
          </div>
        </section>
      )}
    </div>
  );
}
