import { Link } from "react-router-dom";
import { blogPosts } from "../content/blogs";
import { ChapterHead, Reveal } from "../components/ui/Chapter";

export function FeaturedBlogs() {
  const posts = [
    blogPosts.find((p) => p.slug === "anthropic-claude-certified-developer-foundations-ccdv-f-guide") || blogPosts[0],
    blogPosts.find((p) => p.slug === "top-tech-staffing-recruitment-agencies-india") || blogPosts[1],
    blogPosts.find((p) => p.slug === "a2z-javascript-interview-questions") || blogPosts[2],
  ];

  return (
    <section id="blog" aria-labelledby="blog-title" className="chapter">
      <div className="shell">
        <ChapterHead
          no="No. 08"
          label="Writing"
          id="blog-title"
          title={
            <>
              Notes from <em className="italic text-t-lime">the work.</em>
            </>
          }
          lede="In-depth architectural breakdowns covering Anthropic Claude certification, JavaScript runtime internals, Core Web Vitals optimization, and recruiter outreach playbooks."
        />

        {/* Article index */}
        <div className="mt-16">
          {posts.map((post, idx) => (
            <Reveal key={post.slug} delay={idx * 0.05}>
              <Link
                to={`/blog/${post.slug}`}
                className="index-row group md:grid-cols-[160px_1fr_180px] md:gap-10"
              >
                <div>
                  <p className="font-display text-lg italic text-t-lime">{post.publishedAt}</p>
                  <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-text-muted">
                    {post.category}
                  </p>
                  {post.sourceUrl && (
                    <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-text-muted">
                      via{" "}
                      {post.sourceUrl.includes("notion")
                        ? "Notion"
                        : post.sourceUrl.includes("google")
                        ? "Sheet"
                        : "Source"}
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
                  {post.views && <span>{post.views} reads</span>}
                  <span className="link-line text-text-primary">
                    Read article <span aria-hidden="true">→</span>
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
          <div className="rule" aria-hidden="true" />
        </div>

        <Reveal className="mt-12">
          <Link to="/blog" className="btn-ink">
            View all articles <span aria-hidden="true">→</span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
