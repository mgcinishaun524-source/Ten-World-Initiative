# Implementation Plan — News & Blogs Page

## Overview

Six coordinated file changes: data layer → router → App.tsx → two new pages → Navbar (auto-updated via ROUTES). The work splits into two separable features: **FEAT-001** covers the data model and all routing wiring; **FEAT-002** covers the two page components and verifies the full build.

---

## Design Decisions

**Router constraint — slug via state, not URL segment.**
The custom SPA router uses `normalizePath` which does string-exact matching against `VALID_PRIMARY_PATHS`. URL segments like `/news/abc-slug` cannot be matched. The article page therefore lives at the fixed path `/news/article` and receives its slug via `navigate('/news/article' as RoutePath, { state: { slug: article.slug } })`. Direct-URL access to `/news/article` falls back to `/news` via `PATH_ALIASES`, matching the established `/approach → /solutions` pattern already in the router.

**Hero style — editorial gradient, not particle.**
`QuantalParticleHero` uses Three.js and is heavy. The Impact page uses it because interactivity is core to that page's UX. The News page hero is decorative; a CSS gradient editorial hero (same pattern as sections inside other pages) keeps the bundle lean and loads immediately.

**Article body — `dangerouslySetInnerHTML`.**
Bodies are authored in `newsContent.ts` as trusted internal strings, not user input. This matches the established pattern for rich editorial content and avoids pulling in a markdown parser.

**Category filter + search — local React state.**
No external state library. `useState` for `activeCategory` and `searchQuery`; `useMemo` to derive the filtered list. Identical to the tab-filter pattern in `GetInvolvedPage`.

---

## Implementation Plan

- [ ] 1. **Create `src/data/newsContent.ts`** — typed data module with `NewsArticle` interface, `NEWS_CATEGORIES` array, and `NEWS_ARTICLES` array (8 articles, 2 featured).

  **What to do:** Define and export the `NewsArticle` TypeScript interface with all required fields. Export `NEWS_CATEGORIES` as a `const` array of `{ id, label }` objects. Export `NEWS_ARTICLES` as an array of 8 `NewsArticle` objects covering Zimbabwe digital access, Munyoro Secondary School, Africa 2035 ambition, educator training, hardware deployments, partnerships, and organisation news. Two articles must have `featured: true`. Article `body` fields must be valid HTML strings with `<p>`, `<strong>`, and `<h3>` tags. Cover images must reuse paths from `SITE_IMAGES` in `siteContent.ts`.

  **Files:** `src/data/newsContent.ts` (new)

  **Verify:** `VITE_CONFIG_NATIVE_IGNORE_WARNING=true node node_modules/vite/bin/vite.js build` — exits 0 (TypeScript strict mode catches type errors at build time via `tsc --noEmit` which Vite runs implicitly).

---

- [ ] 2. **Modify `src/lib/router.tsx`** — extend `RoutePath`, `PrimaryRoutePath`, `ROUTES`, and `PATH_ALIASES` for the News pages.

  **What to do:**
  - Add `'/news'` and `'/news/article'` to the `RoutePath` union type.
  - Add `'/news'` to the `PrimaryRoutePath` union type.
  - Append a new `RouteMeta` entry to the `ROUTES` array:
    ```ts
    {
      path: '/news',
      label: 'News & Blogs',
      title: 'News & Blogs | Ten World Initiative',
      description:
        'Verified field updates, partnership announcements, and editorial stories from Ten World Initiative's digital-access work across Africa.',
    }
    ```
  - Add `'/news/article': '/news'` to `PATH_ALIASES` so direct-URL access to `/news/article` falls back to the listing page.

  The Navbar reads `ROUTES` directly — adding the entry here makes the new nav item appear automatically in both desktop and mobile menus without any further changes to `Navbar.tsx`.

  **Files:** `src/lib/router.tsx` (modify)

  **Verify:** `VITE_CONFIG_NATIVE_IGNORE_WARNING=true node node_modules/vite/bin/vite.js build` — exits 0, TypeScript errors would surface here if the type unions were wrong.

---

- [ ] 3. **Create `src/pages/NewsPage.tsx`** — the `/news` listing page.

  **What to do:** Implement a full-page React component `NewsPage` with these sections in order:

  **3a. Hero section**
  - Outer `<div>` with class `-mt-[74px] sm:-mt-[84px]` to clear the sticky navbar (same negative margin as `ImpactPage`).
  - Gradient background: `bg-gradient-to-br from-[#102B49] via-[#183B63] to-[#102B49]`.
  - Kicker: `'News & Blogs · Ten World Initiative'` in champagne gold `#C9A34A`.
  - `<h1>` heading: `'Stories From the Front Lines of Digital Access.'` in white, font-display, `text-4xl sm:text-5xl lg:text-6xl`, `font-semibold`, `tracking-[-0.025em]`.
  - Subtitle: `'We publish verified updates, partnership announcements, and editorial stories from our digital-access work across Africa.'` in `text-[#A9D4F5]/90`.
  - Layout: `pt-32 pb-20 sm:pt-40 sm:pb-28` with `max-w-[1340px] mx-auto px-5 sm:px-8`.

  **3b. Featured Stories section** (`id="featured"`)
  - `<SectionHeader kicker="Featured Stories" title="From the Field." />` using the primitive.
  - 2-column asymmetric bento grid: `grid grid-cols-1 lg:grid-cols-12 gap-5`. First card `lg:col-span-7`, second card `lg:col-span-5`. Both share `min-h-[380px]`.
  - Each card: full-width cover image with `absolute inset-0 object-cover`, dark gradient overlay (`bg-gradient-to-t from-[#102B49]/90 via-[#102B49]/40 to-transparent`), category badge, title in white `font-display text-xl sm:text-2xl font-semibold`, excerpt in `text-[#A9D4F5]/80 text-sm`, author + date in bottom bar.
  - Each card is a `<button type="button" onClick={() => navigate('/news/article' as RoutePath, { state: { slug: article.slug } })}` — note the `as RoutePath` cast.
  - Pull the two articles where `featured === true` from `NEWS_ARTICLES`.

  **3c. Filter + Search bar**
  - `useState<string>('all')` for `activeCategory`.
  - `useState<string>('')` for `searchQuery`.
  - Category pills: horizontal `flex gap-2 overflow-x-auto pb-2 scrollbar-hide`, one pill per `NEWS_CATEGORIES` entry. Active pill: `bg-[#183B63] text-white`. Inactive: `bg-[#F5F8FC] text-[#64748B] border border-[#183B63]/10 hover:border-[#183B63]/30`.
  - Search input: `flex items-center gap-3 rounded-2xl bg-white border border-[#183B63]/10 px-4 py-3`, lucide `Search` icon in `text-[#64748B]`, `<input type="text" placeholder="Search articles…" value={searchQuery} onChange={e => setSearchQuery(e.target.value)} />`.
  - Both are inside a `<div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">`.

  **3d. Article grid** (`useMemo` derived list)
  - Filter logic:
    ```ts
    const filtered = useMemo(() => {
      const q = searchQuery.toLowerCase();
      return NEWS_ARTICLES.filter(a => {
        const matchCat = activeCategory === 'all' || a.category === activeCategory;
        const matchSearch =
          !q ||
          a.title.toLowerCase().includes(q) ||
          a.excerpt.toLowerCase().includes(q) ||
          a.tags.some(t => t.toLowerCase().includes(q));
        return matchCat && matchSearch;
      });
    }, [activeCategory, searchQuery]);
    ```
  - Grid: `grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6`.
  - Each article card: white bg `rounded-3xl border border-[#183B63]/10 overflow-hidden shadow-[0_4px_24px_-8px_rgba(24,59,99,0.10)] hover:shadow-[0_12px_36px_-10px_rgba(24,59,99,0.18)] transition-all duration-300 cursor-pointer`.
    - Top image: `aspect-[16/9] relative overflow-hidden`, cover image with `object-cover h-full w-full`, category badge absolutely positioned top-left.
    - Body padding `p-5 sm:p-6`: title `font-display text-[17px] font-semibold text-[#183B63] leading-snug line-clamp-2`, excerpt `mt-2 text-sm text-[#64748B] leading-relaxed line-clamp-2`.
    - Footer: author name + date + read time with `·` separators in `text-xs text-[#64748B]`.
  - Clicking navigates: `navigate('/news/article' as RoutePath, { state: { slug: article.slug } })`.
  - **Empty state** when `filtered.length === 0`: centered div with lucide `SearchX` icon, heading `'No articles found.'`, subtext `'Try a different search term or category.'`, and a button to clear filters.

  **3e. Newsletter section**
  - `useState<boolean>(false)` for `submitted`.
  - Dark card: `rounded-[2rem] bg-[#102B49] px-8 py-14 sm:px-14 sm:py-20 text-white` (same treatment as the CTA block in `ImpactPage`).
  - Heading: `'Stay Informed on Africa's Digital Access Journey.'` via `<SectionHeader dark title=... />`.
  - Input row: `flex flex-col sm:flex-row gap-3`, email `<input type="email">` with `flex-1 rounded-xl bg-white/10 border border-white/20 px-4 py-3 text-white placeholder:text-[#A9D4F5]/60` and an `<IOSButton variant="gold">Subscribe</IOSButton>`.
  - Submitted state: replace input row with `<div className="flex items-center gap-3 text-[#C9A34A]"><CheckCircle2 /> Subscribed! We'll keep you informed.</div>`.

  **Files:** `src/pages/NewsPage.tsx` (new)

  **Verify:** `VITE_CONFIG_NATIVE_IGNORE_WARNING=true node node_modules/vite/bin/vite.js build` — exits 0.

---

- [ ] 4. **Create `src/pages/NewsArticlePage.tsx`** — the article detail page at `/news/article`.

  **What to do:** Implement `NewsArticlePage` component that:

  **4a. Reads slug from routeState**
  ```ts
  const { routeState, navigate } = useRouter();
  const slug = routeState?.slug ?? null;
  const article = slug ? NEWS_ARTICLES.find(a => a.slug === slug) : null;
  ```

  **4b. Not-found state** when `article` is null:
  - Centered section `py-32 text-center`.
  - `FileQuestion` lucide icon large in `text-[#183B63]/30`.
  - Heading `'Article not found.'` in `text-[#183B63]`.
  - Paragraph `'The article you're looking for doesn't exist or the link has expired.'`.
  - `<IOSButton onClick={() => navigate('/news')} variant="navy">Back to News</IOSButton>`.

  **4c. Article hero** (full-width, when article exists):
  - Outer `<div className="relative -mt-[74px] sm:-mt-[84px] min-h-[500px] sm:min-h-[600px]">`.
  - `<img src={article.coverImage}>` absolutely positioned, full-cover.
  - Dark gradient overlay.
  - Metadata overlay at bottom: breadcrumb `News & Blogs / {article.category}` in `text-[#A9D4F5]/70 text-xs`, category badge `bg-[#C9A34A] text-[#102B49]`, `<h1>` title in `font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-white`, author avatar initial circle + `{article.author}` + `{article.authorRole}`, published date formatted with `new Date(article.publishedAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })`, read time badge.

  **4d. Article body**
  - `max-w-[780px] mx-auto px-5 sm:px-8 py-14 sm:py-20`.
  - Back link at top: `<button onClick={() => navigate('/news')} className="...flex items-center gap-2 text-[#64748B] hover:text-[#183B63]"><ArrowLeft /> Back to News & Blogs</button>`.
  - `<div className="prose-article" dangerouslySetInnerHTML={{ __html: article.body }} />`.
  - Add a `prose-article` CSS utility that the coder defines inline via Tailwind classes on the wrapper: `text-[#172B43] text-[16.5px] leading-[1.85] [&_h3]:font-display [&_h3]:text-2xl [&_h3]:font-semibold [&_h3]:text-[#183B63] [&_h3]:mt-10 [&_h3]:mb-4 [&_p]:mb-5 [&_strong]:font-semibold [&_strong]:text-[#183B63]`.

  **4e. Tags row**
  - Below the body: `flex flex-wrap gap-2`, each `article.tags[i]` rendered as a pill `rounded-full bg-[#EAF4FC] text-[#183B63] text-xs font-medium px-3 py-1`.

  **4f. Related articles**
  - Heading: `'More From Ten World Initiative'`.
  - Derive 3 articles: prefer same category, fill from rest, exclude current.
  - Same card pattern as the article grid in `NewsPage` (cover image, category badge, title, excerpt, author+date+readtime, clicking navigates with slug state).
  - Grid: `grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6`.

  **Files:** `src/pages/NewsArticlePage.tsx` (new)

  **Verify:** `VITE_CONFIG_NATIVE_IGNORE_WARNING=true node node_modules/vite/bin/vite.js build` — exits 0.

---

- [ ] 5. **Modify `src/App.tsx`** — import and render the two new pages.

  **What to do:**
  - Add imports:
    ```ts
    import { NewsPage } from './pages/NewsPage';
    import { NewsArticlePage } from './pages/NewsArticlePage';
    ```
  - In the `renderPage()` switch, add before the `default` case:
    ```ts
    case '/news':
      return <NewsPage />;
    case '/news/article':
      return <NewsArticlePage />;
    ```
  - Note: `currentPath` is typed `PrimaryRoutePath` which now includes `'/news'`. The `/news/article` case must be cast: `case '/news/article' as PrimaryRoutePath:` or guarded — the cleanest pattern given the router's design is to add `'/news/article'` to `PrimaryRoutePath` as well, since the router's `normalizePath` will never actually set `currentPath` to it (aliases resolve it to `'/news'`), but the case must compile. **Decision**: do NOT add `'/news/article'` to `PrimaryRoutePath`; instead drop the `case` for it since `normalizePath` will redirect it to `'/news'`. The `<NewsArticlePage>` is rendered when `currentPath === '/news'` and `routeState?.slug` is set. Update the `/news` case to conditionally render:
    ```ts
    case '/news':
      return routeState?.slug ? <NewsArticlePage /> : <NewsPage />;
    ```
  - This is the correct pattern: both pages share the `/news` primary path; the article page is shown when a slug is present in routeState, the listing when it isn't. Remove the separate `/news/article` case entirely. **This also means `NewsArticlePage` does not need its own import alias** — just import both pages normally.
  - Also import `useRouter` to get `routeState` inside `PageView`:
    ```ts
    const { currentPath, routeState } = useRouter();
    ```

  **Files:** `src/App.tsx` (modify)

  **Verify:** `VITE_CONFIG_NATIVE_IGNORE_WARNING=true node node_modules/vite/bin/vite.js build` — exits 0.

---

- [ ] 6. **Final full build verification**

  **What to do:** Run the production build. Confirm it exits 0 and the `dist/` directory is created. No separate Navbar change is needed — step 2's `ROUTES` addition automatically populates it.

  **Files:** no file changes.

  **Verify:** `VITE_CONFIG_NATIVE_IGNORE_WARNING=true node node_modules/vite/bin/vite.js build`

---

## Critical Routing Pattern (read before implementing step 5)

```
User clicks article card in NewsPage
  → navigate('/news/article' as RoutePath, { state: { slug: 'my-slug' } })
  → normalizePath('/news/article') resolves via PATH_ALIASES → '/news'
  → setCurrentPath('/news'), setRouteState({ slug: 'my-slug' })
  → App.tsx switch('/news'): routeState?.slug exists → render <NewsArticlePage />
  → NewsArticlePage reads routeState.slug → finds article → renders

User hits browser back
  → popstate fires → normalizePath(window.location.pathname) → '/news'
  → setRouteState(null)
  → App.tsx switch('/news'): no slug → render <NewsPage />
```

## Router type pattern for navigate call

```ts
// In NewsPage.tsx and NewsArticlePage.tsx:
import { useRouter } from '../lib/router';
// ...
const { navigate } = useRouter();
// navigate's first param is RoutePath, which now includes '/news/article'
navigate('/news/article' as RoutePath, { state: { slug: article.slug } });
//       ^^^^^^^^^^^^^^^^^^^^^^^^^^^ This cast is intentional (see router constraint note above)
```

## Article data structure reference

```ts
export interface NewsArticle {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  body: string;         // rich HTML: <p>, <strong>, <h3>
  category: 'impact' | 'technology' | 'partnerships' | 'education' | 'organisation';
  tags: string[];
  author: string;
  authorRole: string;
  publishedAt: string;  // ISO 8601 e.g. '2025-03-15T09:00:00Z'
  readTime: string;     // e.g. '4 min read'
  featured: boolean;
  coverImage: string;   // path from SITE_IMAGES, e.g. SITE_IMAGES.heroClassroom.src value
}
```

## NEWS_CATEGORIES reference

```ts
export const NEWS_CATEGORIES = [
  { id: 'all', label: 'All' },
  { id: 'impact', label: 'Impact' },
  { id: 'technology', label: 'Technology' },
  { id: 'partnerships', label: 'Partnerships' },
  { id: 'education', label: 'Education' },
  { id: 'organisation', label: 'Organisation' },
] as const;
```

## 8 article topics (for newsContent.ts)

1. **Munyoro Secondary School: The Founding Spark** — `slug: 'munyoro-secondary-school-founding-spark'`, category: `'impact'`, `featured: true`
2. **Zimbabwe's Digital Divide: Why Rural Schools Need a New Model** — `slug: 'zimbabwe-digital-divide-rural-schools'`, category: `'impact'`, `featured: true`
3. **Hardware That Lasts: Our Approach to Classroom Technology Selection** — `slug: 'hardware-approach-classroom-technology'`, category: `'technology'`
4. **Training Teachers First: Why Human Capacity Precedes Device Deployment** — `slug: 'training-teachers-human-capacity'`, category: `'education'`
5. **Our 2035 Ambition: One Million People Across Africa** — `slug: 'our-2035-ambition-one-million-africa'`, category: `'organisation'`
6. **Offline-First: Connecting Classrooms Without Reliable Internet** — `slug: 'offline-first-classroom-connectivity'`, category: `'technology'`
7. **Building Partnership Tracks: How We Work With Funders and NGOs** — `slug: 'building-partnership-tracks-funders-ngos'`, category: `'partnerships'`
8. **Educator Voices: Reflections From Early School Cohort Readiness** — `slug: 'educator-voices-early-cohort-readiness'`, category: `'education'`

Each body must be 3–5 `<p>` paragraphs with `<strong>` for emphasis and at least one `<h3>` subheading.

Cover image assignment (reuse SITE_IMAGES src path strings):
- Articles 1, 2: `'/src/assets/images/hero_learners_laptops_1796708042943.jpg'`
- Article 3: `'/src/assets/images/approach_hardware_lab_1796708044794.jpg'`
- Article 4: `'/src/assets/images/mission_teacher_guidance_1796708044899.jpg'`
- Article 5: `'https://i.pinimg.com/736x/01/66/e0/0166e0984ae05ca86279f2c996e626e9.jpg'`
- Article 6: `'/src/assets/images/programmes_collaborative_stem_1796708049486.jpg'`
- Article 7: `'/src/assets/images/partnerships_connected_africa_1796708053756.jpg'`
- Article 8: `'/src/assets/images/digital_divide_classroom_1796708046357.jpg'`
