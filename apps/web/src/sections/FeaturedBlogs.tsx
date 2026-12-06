import { Link } from "react-router-dom";
import { blogPosts } from "../content/blogs";
import { CardSpotlight } from "../components/ui/CardSpotlight";
import { BorderBeam } from "../components/ui/BorderBeam";

export function FeaturedBlogs() {
  const posts = [
    blogPosts.find((p) => p.slug === "anthropic-claude-certified-developer-foundations-ccdv-f-guide") || blogPosts[0],
    blogPosts.find((p) => p.slug === "top-tech-staffing-recruitment-agencies-india") || blogPosts[1],
    blogPosts.find((p) => p.slug === "a2z-javascript-interview-questions") || blogPosts[2],
  ];

  return (
    <section id="blog" className="relative mx-auto w-full max-w-page scroll-mt-24 border-t border-border-strong/70 px-6 py-16 md:px-12 md:py-20">
      {/* Section Header & View All Link */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="max-w-2xl">
          <div className="flex items-center gap-2">
            <span className="section-label">
            08 / Engineering Knowledge Base
          </span>
            <span className="rounded-full bg-phosphor/10 border border-phosphor/30 px-2 py-0.5 font-mono text-[10px] text-phosphor">
              Technical Writing
            </span>
          </div>
          <h2 className="mt-2 font-display text-headline-lg-mobile text-text-primary md:text-headline-lg">
            Featured Tech Articles & Deep Dives
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-text-muted md:text-base">
            In-depth architectural breakdowns covering Anthropic Claude certification, JavaScript runtime internals, Core Web Vitals optimization, and recruiter outreach playbooks.
          </p>
        </div>

        <Link
          to="/blog"
          className="self-start sm:self-auto inline-flex items-center gap-1.5 rounded-xl border border-amber/40 bg-amber/10 px-4 py-2.5 font-mono text-xs font-semibold text-amber hover:bg-amber hover:text-on-accent transition-all shadow-glow"
        >
          <span>View All Articles</span>
          <span>→</span>
        </Link>
      </div>

      {/* Articles Grid */}
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {posts.map((post, idx) => (
          <Link key={post.slug} to={`/blog/${post.slug}`} className="group block h-full">
            <CardSpotlight className="relative h-full p-6 sm:p-7 flex flex-col justify-between border border-line/70 bg-ink-2/80 hover:-translate-y-1 hover:border-amber/50 transition-all">
              {idx === 0 && (
                <BorderBeam size={180} duration={8} colorFrom="#2F4BFF" colorTo="#7C8CFF" />
              )}

              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-steel">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="rounded bg-amber/10 border border-amber/25 px-2 py-0.5 text-amber text-[10px] font-medium">
                      {post.category}
                    </span>
                    {post.sourceUrl && (
                      <span className="rounded bg-amber/20 border border-amber/40 px-1.5 py-0.5 text-[9px] font-bold text-amber">
                        {post.sourceUrl.includes("notion")
                          ? "NOTION"
                          : post.sourceUrl.includes("google")
                          ? "SHEET"
                          : "SOURCE"}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2 whitespace-nowrap">
                    {post.views && (
                      <span className="text-phosphor text-[10px] font-semibold">👁 {post.views}</span>
                    )}
                    <span>{post.readTime}</span>
                  </div>
                </div>

                <h3 className="mt-4 text-base sm:text-lg font-bold text-paper group-hover:text-amber transition-colors leading-snug">
                  {post.title}
                </h3>

                <p className="mt-2.5 text-xs text-steel leading-relaxed line-clamp-3">
                  {post.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-line/60 flex items-center justify-between text-xs">
                <span className="font-mono text-[11px] text-steel">
                  {post.publishedAt}
                </span>

                <span className="font-mono text-xs font-semibold text-amber group-hover:underline flex items-center gap-1">
                  <span>Read Article</span>
                  <span>→</span>
                </span>
              </div>
            </CardSpotlight>
          </Link>
        ))}
      </div>
    </section>
  );
}
