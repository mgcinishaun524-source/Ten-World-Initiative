import React, { useState, useMemo } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Search,
  SearchX,
  CheckCircle2,
  Calendar,
  Clock,
  User,
} from 'lucide-react';
import { Reveal, SectionHeader, IOSButton } from '../components/ui/Primitives';
import { RoutePath, useRouter } from '../lib/router';
import { NEWS_ARTICLES, NEWS_CATEGORIES, NewsArticle } from '../data/newsContent';
import HelixRibbonHero from '../components/ui/helix-ribbon-hero';

/* Map every article to a helix project — the cover images ride the ribbon */
const HELIX_PROJECTS = NEWS_ARTICLES.map((a) => ({
  src: a.coverImage,
  title: a.title,
}));

export function NewsPage() {
  const { navigate } = useRouter();

  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [submitted, setSubmitted] = useState<boolean>(false);

  const featuredArticles = NEWS_ARTICLES.filter((a) => a.featured);

  const filtered = useMemo<NewsArticle[]>(() => {
    let result = NEWS_ARTICLES;
    if (activeCategory !== 'all') {
      result = result.filter((a) => a.category === activeCategory);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (a) =>
          a.title.toLowerCase().includes(q) ||
          a.excerpt.toLowerCase().includes(q) ||
          a.tags.some((t) => t.toLowerCase().includes(q))
      );
    }
    return result;
  }, [activeCategory, searchQuery]);

  function goToArticle(article: NewsArticle) {
    navigate('/news/article' as RoutePath, { state: { slug: article.slug } });
  }

  return (
    <div className="bg-[#FFFFFF]">

      {/* ── HELIX RIBBON HERO ─────────────────────────────────────────
          Sticky scroll-pinned stage. The nav inside the component has
          -mt to slide under the site Navbar (which is 74px / 84px tall).
          We compensate with a negative top margin on the outer wrapper. */}
      <div className="-mt-[74px] sm:-mt-[84px]">
        <HelixRibbonHero
          /* TWI branding */
          background="#183B63"
          foreground="#F5F8FC"
          brand="Ten World Initiative"
          /* Headline: "NEWS &" splits right, "BLOGS." splits left */
          greeting="News &"
          name="Blogs."
          /* Article covers ride the 3D helix ribbon; first 6 land as grid */
          projects={HELIX_PROJECTS}
          count={`( ${NEWS_ARTICLES.length} stories )`}
          bio="Verified field updates, partnership milestones, and editorial perspectives from Ten World Initiative's digital-access work across Africa."
          scrollHint="Scroll to explore"
          /* In-hero nav links */
          links={[
            { label: 'Home', href: '/' },
            { label: 'About', href: '/about' },
            { label: 'Solutions', href: '/solutions' },
            { label: 'Impact', href: '/impact' },
          ]}
          cta={{ label: 'Read Latest', href: '#news-articles' }}
          /* Anton + Inter Tight for the headline; Google Fonts CDN */
          fontHref="https://fonts.googleapis.com/css2?family=Anton&family=Inter+Tight:wght@500;600;700&display=swap"
          screens={5}
          height="100svh"
          autoPlay={false}
        />
      </div>

      {/* ── FEATURED STORIES ────────────────────────────────────────── */}
      <section id="news-articles" className="py-16 sm:py-24 bg-[#FFFFFF] border-b border-[#183B63]/8 scroll-mt-20">
        <div className="max-w-[1340px] mx-auto px-5 sm:px-8">
          <Reveal>
            <SectionHeader
              kicker="Featured Stories"
              title="From the Field."
              align="left"
            />
          </Reveal>

          <Reveal delay={0.1}>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 mt-10">
              {featuredArticles[0] && (
                <div
                  className="lg:col-span-7 relative min-h-[380px] rounded-3xl overflow-hidden cursor-pointer"
                  onClick={() => goToArticle(featuredArticles[0])}
                >
                  <img
                    src={featuredArticles[0].coverImage}
                    alt={featuredArticles[0].title}
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#102B49]/90 via-[#102B49]/40 to-transparent" />
                  <div className="relative z-10 absolute bottom-0 inset-x-0 p-6 sm:p-8 flex flex-col justify-end">
                    <span className="inline-block bg-[#C9A34A] text-[#102B49] text-[10px] font-bold uppercase tracking-[0.14em] rounded-full px-3 py-1 w-fit">
                      {featuredArticles[0].category}
                    </span>
                    <h2 className="font-[family-name:var(--font-display)] text-xl sm:text-2xl font-semibold text-white mt-3">
                      {featuredArticles[0].title}
                    </h2>
                    <p className="text-[#A9D4F5]/80 text-sm mt-2 line-clamp-2">
                      {featuredArticles[0].excerpt}
                    </p>
                    <div className="text-xs text-[#A9D4F5]/60 mt-4 flex items-center gap-3">
                      <User className="h-3.5 w-3.5" />
                      <span>{featuredArticles[0].author}</span>
                      <Calendar className="h-3.5 w-3.5 ml-1" />
                      <span>
                        {new Date(featuredArticles[0].publishedAt).toLocaleDateString('en-GB', {
                          month: 'short',
                          year: 'numeric',
                        })}
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {featuredArticles[1] && (
                <div
                  className="lg:col-span-5 relative min-h-[380px] rounded-3xl overflow-hidden cursor-pointer"
                  onClick={() => goToArticle(featuredArticles[1])}
                >
                  <img
                    src={featuredArticles[1].coverImage}
                    alt={featuredArticles[1].title}
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#102B49]/90 via-[#102B49]/40 to-transparent" />
                  <div className="relative z-10 absolute bottom-0 inset-x-0 p-6 sm:p-8 flex flex-col justify-end">
                    <span className="inline-block bg-[#C9A34A] text-[#102B49] text-[10px] font-bold uppercase tracking-[0.14em] rounded-full px-3 py-1 w-fit">
                      {featuredArticles[1].category}
                    </span>
                    <h2 className="font-[family-name:var(--font-display)] text-xl sm:text-2xl font-semibold text-white mt-3">
                      {featuredArticles[1].title}
                    </h2>
                    <p className="text-[#A9D4F5]/80 text-sm mt-2 line-clamp-2">
                      {featuredArticles[1].excerpt}
                    </p>
                    <div className="text-xs text-[#A9D4F5]/60 mt-4 flex items-center gap-3">
                      <User className="h-3.5 w-3.5" />
                      <span>{featuredArticles[1].author}</span>
                      <Calendar className="h-3.5 w-3.5 ml-1" />
                      <span>
                        {new Date(featuredArticles[1].publishedAt).toLocaleDateString('en-GB', {
                          month: 'short',
                          year: 'numeric',
                        })}
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── FILTER + SEARCH + ARTICLE GRID ───────────────────────────── */}
      <section className="py-14 sm:py-20 bg-[#F5F8FC]">
        <div className="max-w-[1340px] mx-auto px-5 sm:px-8">
          <Reveal>
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
              {/* Category pills */}
              <div className="flex gap-2 overflow-x-auto pb-2 flex-wrap">
                {NEWS_CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveCategory(cat.id)}
                    className={`rounded-full px-4 py-2 text-[13px] font-medium whitespace-nowrap transition-all duration-150 cursor-pointer ${
                      activeCategory === cat.id
                        ? 'bg-[#183B63] text-white'
                        : 'bg-white text-[#64748B] border border-[#183B63]/10 hover:border-[#183B63]/30'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>

              {/* Search */}
              <div className="flex items-center gap-3 rounded-2xl bg-white border border-[#183B63]/10 px-4 py-2.5 w-full sm:w-72">
                <Search className="text-[#64748B] h-4 w-4 shrink-0" />
                <input
                  type="text"
                  placeholder="Search articles…"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="flex-1 bg-transparent text-sm text-[#172B43] placeholder:text-[#64748B]/60 outline-none"
                />
              </div>
            </div>
          </Reveal>

          <AnimatePresence mode="wait">
            {filtered.length === 0 ? (
              <motion.div
                key="empty"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="py-20 text-center"
              >
                <SearchX className="h-16 w-16 text-[#183B63]/20 mx-auto" />
                <h3 className="text-xl font-semibold text-[#183B63] mt-6">No articles found.</h3>
                <p className="text-[#64748B] mt-2">Try a different search term or category.</p>
                <IOSButton
                  onClick={() => { setActiveCategory('all'); setSearchQuery(''); }}
                  variant="outline-navy"
                  className="mt-6"
                >
                  Clear filters
                </IOSButton>
              </motion.div>
            ) : (
              <motion.div
                key="grid"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10"
              >
                {filtered.map((article) => (
                  <div
                    key={article.id}
                    onClick={() => goToArticle(article)}
                    className="bg-white rounded-3xl border border-[#183B63]/10 overflow-hidden shadow-[0_4px_24px_-8px_rgba(24,59,99,0.10)] hover:shadow-[0_12px_36px_-10px_rgba(24,59,99,0.18)] transition-all duration-300 cursor-pointer group"
                  >
                    <div className="aspect-[16/9] relative overflow-hidden">
                      <img
                        src={article.coverImage}
                        alt={article.title}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute top-3 left-3 bg-[#183B63] text-white text-[10px] font-semibold uppercase tracking-[0.14em] rounded-full px-2.5 py-1">
                        {article.category}
                      </span>
                    </div>
                    <div className="p-5 sm:p-6">
                      <h3 className="font-[family-name:var(--font-display)] text-[16px] font-semibold text-[#183B63] leading-snug line-clamp-2">
                        {article.title}
                      </h3>
                      <p className="mt-2 text-sm text-[#64748B] leading-relaxed line-clamp-2">
                        {article.excerpt}
                      </p>
                      <div className="mt-4 pt-4 border-t border-[#183B63]/8 flex items-center gap-3 text-xs text-[#64748B] flex-wrap">
                        <span className="flex items-center gap-1">
                          <User className="h-3.5 w-3.5" />
                          {article.author}
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3.5 w-3.5" />
                          {new Date(article.publishedAt).toLocaleDateString('en-GB', {
                            month: 'short',
                            year: 'numeric',
                          })}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5" />
                          {article.readTime}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* ── NEWSLETTER ───────────────────────────────────────────────── */}
      <section className="py-16 sm:py-24 bg-[#FFFFFF]">
        <div className="max-w-[1340px] mx-auto px-5 sm:px-8">
          <Reveal>
            <div className="rounded-[2rem] bg-[#102B49] px-8 py-14 sm:px-14 sm:py-20">
              <SectionHeader
                kicker="Stay Informed"
                title="Stay Informed on Africa's Digital Access Journey."
                description="Get verified updates from Ten World Initiative delivered to your inbox."
                align="center"
                dark
              />
              {!submitted ? (
                <div className="flex flex-col sm:flex-row gap-3 justify-center mt-8">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your email address"
                    className="flex-1 max-w-sm rounded-xl bg-white/10 border border-white/20 px-4 py-3 text-white placeholder:text-[#A9D4F5]/60 outline-none focus:border-[#C9A34A]/60 text-sm"
                  />
                  <IOSButton
                    variant="gold"
                    onClick={() => { if (email) setSubmitted(true); }}
                  >
                    Subscribe
                  </IOSButton>
                </div>
              ) : (
                <div className="flex items-center gap-3 justify-center text-[#C9A34A] mt-8">
                  <CheckCircle2 className="h-5 w-5" />
                  <span>Subscribed! We will keep you informed.</span>
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
