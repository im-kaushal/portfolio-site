import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useAutoAnimate } from "@formkit/auto-animate/react";
import { blogPosts, blogCategories } from "../content/blogs";
import { Reveal } from "../components/ui/Chapter";
import { usePageSeo } from "../lib/seo";

const PART_BADGES: Record<string, string> = {
  "anthropic-claude-certified-developer-foundations-ccdv-f-guide": "Part 1 · Blueprint",
  "anthropic-ccdv-f-exam-quick-tips-trap-elimination-guide": "Part 2 · Tips & cheat sheet",
  "anthropic-ccdv-f-interactive-mock-test-practice-scenarios": "Part 3 · Mock exam",
};

export function BlogListPage() {
  usePageSeo(
    "Writing — Kaushal Kumar, Software Engineer, Bengaluru",
    "Technical writing by Kaushal Kumar on GenAI, RAG, React and TypeScript performance, enterprise frontend architecture and JavaScript interviews.",
    "/blog",
  );
  // AutoAnimate (MIT, ~3kb): filter/search list transitions with zero
  // config; honours prefers-reduced-motion itself.
  const [listRef] = useAutoAnimate<HTMLDivElement>({ duration: 260 });
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const filteredPosts = useMemo(() => {
    return blogPosts.filter((post) => {
      const matchesCategory =
        selectedCategory === "All" || post.category === selectedCategory;
      const query = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !query ||
        post.title.toLowerCase().includes(query) ||
        post.description.toLowerCase().includes(query) ||
        post.tags.some((t) => t.toLowerCase().includes(query));
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const featuredPost = blogPosts.find((p) => p.featured) ?? blogPosts[0];

  return (
    <div className="shell chapter">
      {/* Header */}
      <Reveal>
        <p className="kicker">
          <span className="no">Writing</span> Engineering insights
        </p>
        <h1 className="display-lg mt-8 max-w-4xl text-text-primary">
          Architecture, performance &amp; <em className="italic text-t-lime">systems engineering.</em>
        </h1>
        <p className="lede mt-8 max-w-3xl">
          In-depth technical writeups on web performance optimization, virtualized data grids,
          offline-first mobile architecture, and JavaScript runtime internals from enterprise
          production deployments at scale.
        </p>
      </Reveal>

      {/* Featured article */}
      {selectedCategory === "All" && !searchQuery && (
        <Reveal className="mt-16">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-text-muted">
            Featured deep dive
          </p>
          <Link
            to={`/blog/${featuredPost.slug}`}
            className="group mt-4 block border-y border-border-strong py-10 md:py-12"
          >
            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2 text-sm text-text-muted">
              <span className="font-semibold uppercase tracking-[0.14em] text-t-lime">
                {featuredPost.category}
              </span>
              <span aria-hidden="true">·</span>
              <span>{featuredPost.readTime}</span>
              <span aria-hidden="true">·</span>
              <span className="font-display italic">{featuredPost.publishedAt}</span>
              {featuredPost.views && (
                <span className="ml-auto">{featuredPost.views} reads</span>
              )}
            </div>

            <h2 className="display-md mt-6 max-w-4xl text-text-primary transition-colors group-hover:text-t-lime md:text-[44px] md:leading-[1.15]">
              {featuredPost.title}
            </h2>

            <p className="mt-5 max-w-3xl text-base leading-relaxed text-text-secondary">
              {featuredPost.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
              <ul className="flex flex-wrap gap-2">
                {featuredPost.tags.map((tag) => (
                  <li key={tag} className="chip">#{tag}</li>
                ))}
              </ul>
              <span className="link-line text-sm text-text-primary">
                Read deep dive <span aria-hidden="true">→</span>
              </span>
            </div>
          </Link>
        </Reveal>
      )}

      {/* Filters & search */}
      <div className="mt-16 flex flex-col justify-between gap-6 border-b border-border-strong pb-6 lg:flex-row lg:items-end">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          {blogCategories.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                aria-pressed={isActive}
                className={`relative rounded-full px-4 py-2 text-[13px] font-medium transition-colors ${
                  isActive
                    ? "text-canvas"
                    : "text-text-secondary hover:text-text-primary"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeBlogCat"
                    className="absolute inset-0 rounded-full bg-text-primary"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-72">
          <label htmlFor="blog-search" className="sr-only">
            Search articles
          </label>
          <input
            id="blog-search"
            type="text"
            placeholder="Search articles, tags…"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full border-b border-border-strong bg-transparent py-2.5 pl-8 pr-8 text-sm text-text-primary outline-none transition-colors placeholder:text-text-muted focus:border-t-lime"
          />
          <svg
            className="absolute left-0 top-3 h-4 w-4 text-text-muted"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="Clear search"
              className="absolute right-0 top-2.5 text-sm text-text-muted hover:text-text-primary"
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {/* Article index */}
      <div ref={listRef}>
        {filteredPosts.map((post) => (
          <div key={post.slug}>
            <Link
              to={`/blog/${post.slug}`}
              className="index-row group md:grid-cols-[160px_1fr_160px] md:gap-10"
            >
              <div>
                <p className="font-display text-lg italic text-t-lime">{post.publishedAt}</p>
                <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-text-muted">
                  {post.category}
                </p>
                {PART_BADGES[post.slug] && (
                  <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-t-lime">
                    {PART_BADGES[post.slug]}
                  </p>
                )}
              </div>

              <div>
                <h3 className="display-md text-text-primary transition-colors group-hover:text-t-lime">
                  {post.title}
                </h3>
                <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-text-secondary line-clamp-3">
                  {post.description}
                </p>
              </div>

              <div className="flex items-baseline gap-4 text-sm text-text-muted md:flex-col md:items-end md:gap-2 md:text-right">
                <span>{post.readTime}</span>
                <span className="link-line text-text-primary">
                  Read article <span aria-hidden="true">→</span>
                </span>
              </div>
            </Link>
          </div>
        ))}
        {filteredPosts.length > 0 && <div className="rule" aria-hidden="true" />}
      </div>

      {filteredPosts.length === 0 && (
        <div className="border-b border-border-subtle py-16 text-center">
          <p className="font-display text-2xl italic text-text-primary">
            No articles found matching &ldquo;{searchQuery}&rdquo;
          </p>
          <p className="mt-3 text-sm text-text-muted">
            Try searching for other keywords like performance, React, or SQLite.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery("");
              setSelectedCategory("All");
            }}
            className="btn-ghost mt-8"
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}
