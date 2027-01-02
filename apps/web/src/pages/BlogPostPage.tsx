import { useState, useEffect, useMemo } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { motion, useScroll, useSpring } from "framer-motion";
import { blogPosts } from "../content/blogs";
import { copyToClipboard } from "../lib/clipboard";
import { site } from "../content/site";
import { getAnswerForQuestion } from "../content/javascriptInterviewDataset";
import {
  hiringAgenciesList,
  agencyCategories,
  type HiringAgency,
} from "../content/hiringAgenciesData";
import { playChime } from "../lib/audio";
import {
  examTrapRules,
  examPracticeScenarios,
  examCheatSheetData,
} from "../content/ccdvfExamData";
import {
  CCDV_SERIES,
  CcdvfPart1Suite,
  CcdvfPart2Suite,
  CcdvfPart3Suite,
  CcdvfSeriesBottomNav,
} from "../components/ccdvf/CcdvfSuites";
import { LcpInteractiveLab } from "../components/performance/LcpInteractiveLab";

export function BlogPostPage() {
  const { slug } = useParams();
  const [searchParams] = useSearchParams();
  const post = blogPosts.find(
    (p) =>
      p.slug === slug ||
      (slug === "javascript-interview-questions-architecture-guide" &&
        p.slug === "a2z-javascript-interview-questions") ||
      (slug === "a2z-javascript-interview-questions" &&
        p.slug === "javascript-interview-questions-architecture-guide")
  );
  const [copiedCodeIndex, setCopiedCodeIndex] = useState<number | null>(null);
  const [copiedLink, setCopiedLink] = useState<boolean>(false);
  const [activeSectionId, setActiveSectionId] = useState<string>("section-0");
  const [questionSearch, setQuestionSearch] = useState<string>("");
  const [copiedQuestionKey, setCopiedQuestionKey] = useState<string | null>(null);
  const [expandedQuestions, setExpandedQuestions] = useState<Record<string, boolean>>({});
  const [copiedSnippetKey, setCopiedSnippetKey] = useState<string | null>(null);
  const [allExpanded, setAllExpanded] = useState<boolean>(false);
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>("All");

  // Agency Directory state for hiring agencies article
  const [agencySearch, setAgencySearch] = useState<string>("");
  const [agencyCategory, setAgencyCategory] = useState<string>("All");
  const [agencyHub, setAgencyHub] = useState<string>("All");
  const [copiedAgencyEmailId, setCopiedAgencyEmailId] = useState<string | null>(null);
  const [copiedAgencyOutreachId, setCopiedAgencyOutreachId] = useState<string | null>(null);

  // CCDV-F Exam Guide interactive state
  const [examScenarioSearch, setExamScenarioSearch] = useState<string>("");
  const [examDomainFilter, setExamDomainFilter] = useState<string>("All");
  const [userSelectedAnswers, setUserSelectedAnswers] = useState<Record<string, "A" | "B" | "C" | "D">>({});
  const [revealedRationales, setRevealedRationales] = useState<Record<string, boolean>>({});
  const [allRationalesExpanded, setAllRationalesExpanded] = useState<boolean>(false);
  const [trapSearch, setTrapSearch] = useState<string>("");
  const [copiedCheatSheet, setCopiedCheatSheet] = useState<boolean>(false);

  // Sync domain filter from URL query param if present (e.g. ?domain=...)
  useEffect(() => {
    const domainQuery = searchParams.get("domain");
    if (domainQuery) {
      setExamDomainFilter(domainQuery);
    }
  }, [searchParams]);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  // Track active section for table of contents
  useEffect(() => {
    if (!post) return;
    const handleScroll = () => {
      const headings = post.content.sections.map((_, i) =>
        document.getElementById(`section-${i}`)
      );
      const scrollPos = window.scrollY + 160;

      for (let i = headings.length - 1; i >= 0; i--) {
        const el = headings[i];
        if (el && el.offsetTop <= scrollPos) {
          setActiveSectionId(`section-${i}`);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [post]);

  // Dynamically update SEO Metadata & Schema.org JSON-LD Structured Data
  useEffect(() => {
    if (!post) return;

    const originalTitle = document.title;
    document.title = `${post.title} | Kaushal Kumar`;

    // Meta Description
    let metaDesc = document.querySelector('meta[name="description"]');
    const originalDesc = metaDesc?.getAttribute("content") || "";
    if (metaDesc) {
      metaDesc.setAttribute("content", post.description);
    } else {
      metaDesc = document.createElement("meta");
      metaDesc.setAttribute("name", "description");
      metaDesc.setAttribute("content", post.description);
      document.head.appendChild(metaDesc);
    }

    // Canonical Link
    let canonical = document.querySelector('link[rel="canonical"]');
    const originalCanonical = canonical?.getAttribute("href") || "";
    const postCanonicalUrl = `https://www.kausal.in/blog/${post.slug}`;
    if (canonical) {
      canonical.setAttribute("href", postCanonicalUrl);
    } else {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      canonical.setAttribute("href", postCanonicalUrl);
      document.head.appendChild(canonical);
    }

    // OpenGraph & Twitter Tags
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute("content", post.title);

    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute("content", post.description);

    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) ogUrl.setAttribute("content", postCanonicalUrl);

    // Schema.org JSON-LD Structured Data
    const scriptId = "blog-post-json-ld";
    let scriptEl = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!scriptEl) {
      scriptEl = document.createElement("script");
      scriptEl.id = scriptId;
      scriptEl.type = "application/ld+json";
      document.head.appendChild(scriptEl);
    }

    const structuredData = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "TechArticle",
          "@id": `${postCanonicalUrl}#article`,
          "isPartOf": {
            "@type": "WebSite",
            "@id": "https://www.kausal.in/#website",
            "name": "Kaushal Kumar Portfolio",
            "url": "https://www.kausal.in/"
          },
          "headline": post.title,
          "description": post.description,
          "datePublished": "2026-09-20T00:00:00+05:30",
          "dateModified": "2026-09-27T21:00:00+05:30",
          "mainEntityOfPage": postCanonicalUrl,
          "inLanguage": "en-US",
          "author": {
            "@type": "Person",
            "name": "Kaushal Kumar",
            "url": "https://www.kausal.in/",
            "jobTitle": "Full-Stack & GenAI Engineer"
          },
          "publisher": {
            "@type": "Person",
            "name": "Kaushal Kumar"
          },
          "keywords": post.tags.join(", ")
        },
        {
          "@type": "BreadcrumbList",
          "@id": `${postCanonicalUrl}#breadcrumb`,
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Home",
              "item": "https://www.kausal.in/"
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "Technical Articles",
              "item": "https://www.kausal.in/blog"
            },
            {
              "@type": "ListItem",
              "position": 3,
              "name": post.title,
              "item": postCanonicalUrl
            }
          ]
        }
      ]
    };

    scriptEl.textContent = JSON.stringify(structuredData);

    return () => {
      document.title = originalTitle;
      if (metaDesc && originalDesc) metaDesc.setAttribute("content", originalDesc);
      if (canonical && originalCanonical) canonical.setAttribute("href", originalCanonical);
      const existingScript = document.getElementById(scriptId);
      if (existingScript) existingScript.remove();
    };
  }, [post]);

  // Filtered agencies for hiring agencies article
  const filteredAgencies = useMemo(() => {
    return hiringAgenciesList.filter((agency) => {
      if (agencyCategory !== "All" && agency.category !== agencyCategory) {
        return false;
      }
      if (agencyHub !== "All") {
        const matchesHub = agency.hubs.some((h) =>
          h.toLowerCase().includes(agencyHub.toLowerCase())
        );
        if (!matchesHub) return false;
      }
      if (agencySearch.trim()) {
        const q = agencySearch.toLowerCase().trim();
        const matchesName = agency.name.toLowerCase().includes(q);
        const matchesRoles = agency.roles.some((r) => r.toLowerCase().includes(q));
        const matchesCompanies = agency.companies.some((c) => c.toLowerCase().includes(q));
        const matchesNotes = agency.notes.toLowerCase().includes(q);
        const matchesHubs = agency.hubs.some((h) => h.toLowerCase().includes(q));
        if (!matchesName && !matchesRoles && !matchesCompanies && !matchesNotes && !matchesHubs) {
          return false;
        }
      }
      return true;
    });
  }, [agencyCategory, agencyHub, agencySearch]);

  const handleCopyAgencyEmail = async (email: string, agencyId: string) => {
    const success = await copyToClipboard(email);
    if (success) {
      playChime();
      setCopiedAgencyEmailId(agencyId);
      setTimeout(() => setCopiedAgencyEmailId(null), 2500);
    }
  };

    // Filtered CCDV-F Scenarios
  const filteredExamScenarios = useMemo(() => {
    return examPracticeScenarios.filter((sc) => {
      if (examDomainFilter !== "All" && sc.domain !== examDomainFilter) {
        return false;
      }
      if (!examScenarioSearch.trim()) return true;
      const q = examScenarioSearch.toLowerCase();
      return (
        sc.title.toLowerCase().includes(q) ||
        sc.context.toLowerCase().includes(q) ||
        sc.domain.toLowerCase().includes(q) ||
        sc.rationale.toLowerCase().includes(q) ||
        sc.options.some((o) => o.text.toLowerCase().includes(q))
      );
    });
  }, [examDomainFilter, examScenarioSearch]);

  // Filtered Trap Rules
  const filteredTrapRules = useMemo(() => {
    if (!trapSearch.trim()) return examTrapRules;
    const q = trapSearch.toLowerCase();
    return examTrapRules.filter(
      (t) =>
        t.suggestedAction.toLowerCase().includes(q) ||
        t.whyItFails.toLowerCase().includes(q) ||
        t.correctEngineeringApproach.toLowerCase().includes(q)
    );
  }, [trapSearch]);

  // Calculate user score for attempted scenarios
  const examScore = useMemo(() => {
    let attempted = 0;
    let correct = 0;
    examPracticeScenarios.forEach((sc) => {
      const selected = userSelectedAnswers[sc.id];
      if (selected) {
        attempted++;
        if (selected === sc.correctAnswer) {
          correct++;
        }
      }
    });
    return { attempted, correct, total: examPracticeScenarios.length };
  }, [userSelectedAnswers]);

  const handleSelectScenarioAnswer = (scenarioId: string, answer: "A" | "B" | "C" | "D") => {
    setUserSelectedAnswers((prev) => ({ ...prev, [scenarioId]: answer }));
    // Auto-reveal rationale when answered
    setRevealedRationales((prev) => ({ ...prev, [scenarioId]: true }));
    playChime();
  };

  const handleCopyCheatSheet = async () => {
    const text = `ANTHROPIC CLAUDE CERTIFIED DEVELOPER - FOUNDATIONS (CCDV-F) CHEAT SHEET\n` +
      `${examCheatSheetData.examSpecs}\n` +
      `${examCheatSheetData.topDomains}\n\n` +
      examCheatSheetData.sections
        .map(
          (sec) => `=== ${sec.domain} ===\n${sec.points.map((p) => `• ${p}`).join("\n")}`
        )
        .join("\n\n");
    await copyToClipboard(text);
    setCopiedCheatSheet(true);
    playChime();
    setTimeout(() => setCopiedCheatSheet(false), 2500);
  };

  const handleCopyAgencyOutreach = async (agency: HiringAgency) => {
    const text = `Hey, hope you're having a great week! Reaching out since I know ${agency.name} partners with fantastic tech teams like ${agency.companies.slice(0, 3).join(", ") || "top product engineering firms"}. I'm a Frontend / Software Engineer with 3.5+ years of experience specializing in React, TypeScript, and React Native (recently building financial trade settlement data grids and enterprise operational platforms). Currently exploring SDE-2 opportunities in Bengaluru (open to hybrid/remote): https://www.kausal.in — I'd really appreciate your guidance if any mandates align. Thanks so much! – Kaushal Kumar`;
    const success = await copyToClipboard(text);
    if (success) {
      playChime();
      setCopiedAgencyOutreachId(agency.id);
      setTimeout(() => setCopiedAgencyOutreachId(null), 2500);
    }
  };

  const handleCopyCode = async (code: string, index: number) => {
    const success = await copyToClipboard(code);
    if (success) {
      setCopiedCodeIndex(index);
      setTimeout(() => setCopiedCodeIndex(null), 2500);
    }
  };

  const handleCopyPostLink = async () => {
    const success = await copyToClipboard(window.location.href);
    if (success) {
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    }
  };

  if (!post) {
    return (
      <main className="shell chapter">
        <p className="kicker"><span className="no">—</span> Writing</p>
        <h1 className="display-lg mt-8 text-text-primary">Article not found.</h1>
        <p className="lede mt-6 max-w-xl">The requested technical deep dive could not be found.</p>
        <Link
          to="/blog"
          className="btn-ink mt-10"
        >
          ← Back to Tech Blogs
        </Link>
      </main>
    );
  }

  // Related posts
  const relatedPosts = blogPosts
    .filter((p) => p.slug !== post.slug)
    .slice(0, 2);

  return (
    <>
      {/* Top Reading Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[3px] bg-t-lime z-50 origin-left"
        style={{ scaleX }}
      />

      <article className="shell w-full min-w-0 py-14 md:py-20">
        {/* Breadcrumb Navigation */}
        <div className="mb-12 flex items-center justify-between gap-4 border-b border-border-strong pb-5 text-[11px] font-semibold uppercase tracking-[0.16em]">
          <Link
            to="/blog"
            className="inline-flex items-center gap-1.5 text-text-secondary hover:text-t-lime transition-colors font-medium"
          >
            <span>← Back to All Articles</span>
          </Link>

          <div className="flex items-center gap-3 text-text-secondary">
            <span>{post.category}</span>
            <span>•</span>
            <span>{post.readTime}</span>
          </div>
        </div>

        {/* Main Content Layout with Sticky TOC Sidebar on Desktop */}
        <div className="grid gap-12 lg:grid-cols-[1fr_260px] items-start">
          <div className="min-w-0 max-w-[72ch]">
            {/* Post Header */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-t-lime">
                {post.category}
              </span>
              <span className="text-xs font-mono text-text-secondary">Published {post.publishedAt}</span>
              {post.views && (
                <span className="text-xs font-mono text-t-emerald ml-auto">
                  {post.views} views
                </span>
              )}
            </div>

            <h1 className="display-lg mt-6 text-text-primary">
              {post.title}
            </h1>

            {/* Author Profile Strip */}
            <div className="mt-6 flex items-center justify-between border-y border-border-subtle/60 py-4">
              <div className="flex items-center gap-3">
                <img
                  src={site.headshotSrc}
                  alt={site.name}
                  className="h-10 w-10 rounded-full border border-border-strong object-cover"
                />
                <div>
                  <div className="text-xs font-bold text-text-primary">{site.name}</div>
                  <div className="text-[11px] text-text-secondary font-mono">Software Engineer @ HashedIn by Deloitte</div>
                </div>
              </div>

              {/* Share Buttons */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopyPostLink}
                  className="rounded-lg border border-border-strong bg-card px-2.5 py-1 text-xs font-mono text-text-secondary hover:border-t-lime hover:text-text-primary transition-colors"
                  title="Copy Article Link"
                >
                  {copiedLink ? "✓ Link Copied" : "Share"}
                </button>
              </div>
            </div>

            {/* Lead Narrative */}
            <div className="mt-10 border-l-2 border-t-lime pl-6 font-display text-xl italic leading-relaxed text-text-primary md:text-2xl">
              {post.content.lead}
            </div>

            {/* CCDV-F Certification Series Navigator Banner (Shared across all 3 parts) */}
            {CCDV_SERIES.some((s) => s.slug === post.slug) && (
              <div className="mt-12 border border-border-strong bg-card p-6 sm:p-8">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border-subtle/50 pb-4">
                  <div>
                    <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-t-lime">
                      <span>Anthropic CCDV-F certification series</span>
                      <span>•</span>
                      <span>3-part master guide</span>
                    </div>
                    <h3 className="display-md mt-3 text-text-primary">
                      Curated 3-Part Exam Preparation Series
                    </h3>
                  </div>
                  <div className="text-xs font-mono text-text-secondary">
                    Official Passing Benchmark: 720/1000 (~72%)
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-3">
                  {CCDV_SERIES.map((item) => {
                    const isCurrent = item.slug === post.slug;
                    return (
                      <div
                        key={item.slug}
                        className={` border p-3.5 flex flex-col justify-between transition-all ${
                          isCurrent
                            ? "border-t-lime bg-subtle"
                            : "border-border-subtle bg-transparent hover:border-border-strong"
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between gap-1 text-[11px] font-mono">
                            <span className="font-bold text-t-lime">
                              {item.icon} PART {item.part}
                            </span>
                            {isCurrent ? (
                              <span className="rounded bg-t-lime px-1.5 py-0.5 text-[10px] font-bold text-on-accent">
                                CURRENT
                              </span>
                            ) : (
                              <span className="text-text-secondary text-[10px]">{item.readTime}</span>
                            )}
                          </div>
                          <h4 className="mt-2 text-xs font-bold text-text-primary leading-snug">
                            {item.title}
                          </h4>
                          <p className="mt-1 text-[11px] text-text-secondary leading-relaxed line-clamp-2">
                            {item.summary}
                          </p>
                        </div>

                        <div className="mt-3 pt-2.5 border-t border-border-subtle/40">
                          {isCurrent ? (
                            <span className="inline-flex items-center gap-1 text-[11px] font-mono font-semibold text-t-lime">
                              ✓ You are reading Part {item.part}
                            </span>
                          ) : (
                            <Link
                              to={`/blog/${item.slug}`}
                              className="inline-flex items-center gap-1 text-[11px] font-mono text-text-secondary hover:text-t-lime transition-colors font-medium"
                            >
                              <span>Read Part {item.part}</span>
                              <span>→</span>
                            </Link>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Original Source / Notion Badge Banner */}
            {post.sourceUrl && (
              <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-y border-border-strong py-6">
                <div className="flex items-center gap-3.5">
                  <div aria-hidden="true" className="flex h-11 w-11 shrink-0 items-center justify-center border border-border-strong font-display text-xl italic text-t-lime">N</div>
                  <div>
                    <div className="text-sm font-bold text-text-primary flex items-center gap-2">
                      <span>Curated Notion Sheet</span>
                      <span className="rounded bg-t-lime/20 px-1.5 py-0.2 text-[10px] font-mono text-t-lime font-semibold">
                        ORIGINAL WORKSPACE
                      </span>
                    </div>
                    <div className="text-xs text-text-secondary mt-0.5">
                      Access, bookmark, or duplicate the live interactive curriculum on Notion
                    </div>
                  </div>
                </div>

                <a
                  href={post.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ink shrink-0 !px-5 !py-2.5 text-[13px]"
                >
                  <span>Open in Notion ↗</span>
                </a>
              </div>
            )}

            {/* Interactive Question Search for Study & Interview Guides */}
            {post.content.sections.some((s) =>
              s.paragraphs.some((p) => p.startsWith("Q") && p.includes("\n🏷️"))
            ) && (
              <div className="mt-12 border border-border-strong bg-card p-5">
                <div className="flex items-center gap-3">
                  <span aria-hidden="true" className="font-display text-lg italic text-t-lime">?</span>
                  <input
                    type="text"
                    value={questionSearch}
                    onChange={(e) => setQuestionSearch(e.target.value)}
                    placeholder="Search 200 questions by topic, company (#Google, #Amazon, #Meta, #Razorpay), or keyword..."
                    className="w-full bg-transparent text-xs sm:text-sm text-text-primary placeholder-text-muted/60 focus:outline-none font-sans"
                  />
                  {questionSearch && (
                    <button
                      type="button"
                      onClick={() => setQuestionSearch("")}
                      className="text-xs font-mono text-text-secondary hover:text-text-primary shrink-0 px-2 py-1 rounded bg-subtle"
                    >
                      ✕ Clear
                    </button>
                  )}
                </div>
                {questionSearch && (
                  <div className="mt-2 pt-2 border-t border-border-subtle/50 text-[11px] font-mono text-t-lime">
                    Showing questions matching &ldquo;{questionSearch}&rdquo;
                  </div>
                )}

                {/* Filter and Action Bar */}
                <div className="mt-3 space-y-2 border-t border-border-subtle/50 pt-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div className="flex flex-wrap items-center gap-1.5 font-mono text-[11px]">
                      <span className="text-text-secondary">Difficulty:</span>
                      {(["All", "Beginner", "Intermediate", "Advanced"] as const).map((diff) => (
                        <button
                          key={diff}
                          type="button"
                          onClick={() => setSelectedDifficulty(diff)}
                          className={`rounded px-2 py-0.5 transition-colors ${
                            selectedDifficulty === diff
                              ? "bg-t-lime text-on-accent font-semibold"
                              : "bg-subtle text-text-secondary hover:text-text-primary"
                          }`}
                        >
                          {diff}
                        </button>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        const next = !allExpanded;
                        setAllExpanded(next);
                        if (!next) {
                          setExpandedQuestions({});
                        } else {
                          const newExp: Record<string, boolean> = {};
                          post.content.sections.forEach((sec, sIdx) => {
                            sec.paragraphs.forEach((p, pIdx) => {
                              if (p.startsWith("Q") && p.includes("\n🏷️")) {
                                newExp[`${sIdx}-${pIdx}`] = true;
                              }
                            });
                          });
                          setExpandedQuestions(newExp);
                        }
                      }}
                      className="font-mono text-[11px] text-t-lime hover:text-t-lime font-semibold transition-colors"
                    >
                      {allExpanded ? "− Collapse all answers" : "+ Expand all answers"}
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5 pt-1 text-[10px] font-mono text-text-secondary">
                    <span className="text-text-secondary/70">Top Targets:</span>
                    {["#Google", "#Amazon", "#Meta", "#Razorpay", "#Flipkart", "#CRED", "#Zoho"].map((tag) => (
                      <button
                        key={tag}
                        type="button"
                        onClick={() => setQuestionSearch(questionSearch === tag ? "" : tag)}
                        className={`rounded px-1.5 py-0.5 border transition-colors ${
                          questionSearch === tag
                            ? "bg-t-lime/20 border-t-lime text-t-lime font-semibold"
                            : "bg-canvas border-border-subtle/60 text-text-secondary hover:border-t-lime hover:text-t-lime"
                        }`}
                      >
                        {tag}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Post Sections */}
            <div className="mt-10 space-y-12">
              {post.content.sections.map((section, idx) => {
                // If question search or difficulty filter is active, check matching questions
                const renderedParagraphs = section.paragraphs.filter((p) => {
                  const isQ = p.startsWith("Q") && p.includes("\n🏷️");
                  if (isQ && selectedDifficulty !== "All") {
                    const [, qMeta] = p.split("\n");
                    const metaParts = qMeta?.split("|").map((s) => s.trim()) || [];
                    const diff = metaParts[2]?.replace("🎯", "").trim();
                    if (diff !== selectedDifficulty) return false;
                  } else if (!isQ && selectedDifficulty !== "All") {
                    return false;
                  }

                  if (!questionSearch.trim()) return true;
                  const q = questionSearch.toLowerCase();
                  return p.toLowerCase().includes(q) || section.heading.toLowerCase().includes(q);
                });

                if ((questionSearch.trim() || selectedDifficulty !== "All") && renderedParagraphs.length === 0) {
                  return null;
                }

                return (
                  <section
                    key={idx}
                    id={`section-${idx}`}
                    className="scroll-mt-24 space-y-4"
                  >
                    <h2 className="display-md flex items-center justify-between gap-3 border-t border-border-strong pt-10 text-text-primary">
                      <span>{section.heading}</span>
                    </h2>

                    {renderedParagraphs.map((p, pIdx) => {
                      // Question card rendering
                      if (p.startsWith("Q") && p.includes("\n🏷️")) {
                        const [qTitle, qMeta] = p.split("\n");
                        const metaParts = qMeta.split("|").map((s) => s.trim());
                        const topic = metaParts[0]?.replace("🏷️", "").trim();
                        const companies = metaParts[1]
                          ?.replace("🏢", "")
                          .trim()
                          .split(",")
                          .map((c) => c.trim())
                          .filter(Boolean);
                        const difficulty = metaParts[2]?.replace("🎯", "").trim();

                        const diffColor =
                          difficulty === "Beginner"
                            ? "bg-t-emerald/15 text-t-emerald border-t-emerald/30"
                            : difficulty === "Advanced"
                            ? "bg-t-crimson/15 text-t-crimson border-t-crimson/30"
                            : "bg-t-lime/15 text-t-lime border-t-lime/30";

                        const qKey = `${idx}-${pIdx}`;
                        const qNumMatch = qTitle.match(/^Q(\d+)\./);
                        const qNum = qNumMatch ? parseInt(qNumMatch[1], 10) : 0;
                        const answer = getAnswerForQuestion(qNum, qTitle, topic);
                        const isExpanded = !!expandedQuestions[qKey];

                        return (
                          <div
                            key={pIdx}
                            className="group border-t border-border-subtle py-6"
                          >
                            <div className="flex items-start justify-between gap-3">
                              <span className="font-display text-xl leading-snug text-text-primary">
                                {qTitle}
                              </span>
                              <button
                                type="button"
                                onClick={async () => {
                                  await copyToClipboard(`${qTitle}\n${qMeta}`);
                                  setCopiedQuestionKey(qKey);
                                  setTimeout(() => setCopiedQuestionKey(null), 2000);
                                }}
                                className="shrink-0 opacity-80 group-hover:opacity-100 rounded border border-border-subtle/60 bg-subtle px-2 py-0.5 text-[10px] font-mono text-text-secondary hover:text-t-lime hover:border-t-lime transition-colors"
                                title="Copy Question and Tags"
                              >
                                {copiedQuestionKey === qKey ? "✓ Copied" : "Copy"}
                              </button>
                            </div>

                            <div className="mt-2.5 flex flex-wrap items-center gap-1.5 text-[10px] font-mono">
                              {topic && (
                                <span className="rounded bg-canvas px-2 py-0.5 border border-border-subtle/80 text-text-secondary">
                                  {topic}
                                </span>
                              )}
                              {companies?.map((comp) => (
                                <span
                                  key={comp}
                                  className="rounded bg-canvas px-1.5 py-0.5 border border-border-subtle/60 text-text-primary font-medium"
                                >
                                  {comp}
                                </span>
                              ))}
                              {difficulty && (
                                <span
                                  className={`ml-auto rounded px-2 py-0.5 border font-semibold ${diffColor}`}
                                >
                                  {difficulty}
                                </span>
                              )}
                            </div>

                            {/* Collapsible Answer & Senior Interview Guide */}
                            <div className="mt-3 pt-2.5 border-t border-border-subtle/50 flex items-center justify-between">
                              <button
                                type="button"
                                onClick={() =>
                                  setExpandedQuestions((prev) => ({
                                    ...prev,
                                    [qKey]: !prev[qKey],
                                  }))
                                }
                                className="inline-flex items-center gap-1 text-xs font-semibold text-t-lime hover:text-t-lime transition-colors group cursor-pointer"
                              >
                                <span>{isExpanded ? "▾ Hide Answer & Notes" : "▸ Show Answer & Notes"}</span>
                              </button>
                              <span className="text-[10px] font-mono text-text-secondary">
                                {isExpanded ? "Click to collapse" : "Intuition • Code • Gotchas"}
                              </span>
                            </div>

                            {isExpanded && answer && (
                              <div className="mt-3.5 space-y-3 pt-3 border-t border-border-subtle/40 text-xs sm:text-sm">
                                {/* 1. Plain English Explanation */}
                                <div className="border-l-2 border-t-lime bg-subtle p-4">
                                  <div className="flex items-center gap-1.5 font-semibold text-t-lime font-mono text-[11px] mb-1">
                                    <span>Plain-English intuition</span>
                                  </div>
                                  <p className="text-text-secondary leading-relaxed text-xs sm:text-sm">
                                    {answer.plainEnglish}
                                  </p>
                                </div>

                                {/* 1b. Runtime Mechanics & Concepts */}
                                {answer.explanation && answer.explanation.length > 0 && (
                                  <div className="border-l-2 border-border-strong bg-subtle p-4">
                                    <div className="flex items-center gap-1.5 font-semibold text-text-primary font-mono text-[11px] mb-1.5">
                                      <span>Runtime mechanics &amp; deep dive</span>
                                    </div>
                                    <ul className="space-y-1 list-disc list-inside text-text-secondary text-xs sm:text-sm leading-relaxed">
                                      {answer.explanation.map((item, itemIdx) => (
                                        <li key={itemIdx} className="marker:text-t-lime">
                                          <span>{item}</span>
                                        </li>
                                      ))}
                                    </ul>
                                  </div>
                                )}

                                {/* 2. Clean Minimal Code Snippet */}
                                {answer.codeSnippet && (
                                  <div className="overflow-hidden border border-border-strong bg-subtle font-mono text-xs">
                                    <div className="flex items-center justify-between border-b border-border-subtle bg-card px-3 py-2 text-[11px] text-text-secondary">
                                      <span>{answer.codeSnippet.language}</span>
                                      <button
                                        type="button"
                                        onClick={async () => {
                                          await copyToClipboard(answer.codeSnippet.code);
                                          setCopiedSnippetKey(qKey);
                                          setTimeout(() => setCopiedSnippetKey(null), 2000);
                                        }}
                                        className="text-[10px] text-t-lime hover:underline cursor-pointer"
                                      >
                                        {copiedSnippetKey === qKey ? "✓ Code Copied" : "Copy Code"}
                                      </button>
                                    </div>
                                    <pre className="p-3 text-text-primary overflow-x-auto text-[11px] sm:text-xs leading-relaxed">
                                      <code>{answer.codeSnippet.code}</code>
                                    </pre>
                                    {answer.codeSnippet.output && (
                                      <div className="px-3 py-1.5 bg-canvas/80 border-t border-border-subtle/40 text-[11px] text-t-emerald font-mono">
                                        <span className="text-text-secondary">Output: </span>
                                        {answer.codeSnippet.output}
                                      </div>
                                    )}
                                  </div>
                                )}

                                {/* 3. Interviewer Traps & Senior Signals */}
                                {answer.interviewerGotchas && (
                                  <div className="grid sm:grid-cols-2 gap-2 text-xs">
                                    <div className="rounded-lg border border-t-crimson/30 bg-t-crimson/5 p-2.5">
                                      <div className="font-semibold text-t-crimson font-mono text-[11px] mb-1">
                                        Interviewer trap
                                      </div>
                                      <p className="text-text-secondary leading-snug text-[11px]">
                                        {answer.interviewerGotchas.trap}
                                      </p>
                                    </div>

                                    <div className="rounded-lg border border-t-emerald/30 bg-t-emerald/5 p-2.5">
                                      <div className="font-semibold text-t-emerald font-mono text-[11px] mb-1">
                                        Senior candidate signal
                                      </div>
                                      <p className="text-text-secondary leading-snug text-[11px]">
                                        {answer.interviewerGotchas.seniorSignal}
                                      </p>
                                    </div>
                                  </div>
                                )}

                                {/* 4. Key Takeaway */}
                                {answer.keyTakeaway && (
                                  <div className="flex items-start gap-2 border-l-2 border-t-lime bg-subtle p-3 text-[12px]">
                                    <span className="font-bold text-t-lime shrink-0">Takeaway:</span>
                                    <span className="text-text-primary leading-snug">{answer.keyTakeaway}</span>
                                  </div>
                                )}
                              </div>
                            )}
                          </div>
                        );
                      }

                      return (
                        <p key={pIdx} className="text-base leading-[1.85] text-text-secondary">
                          {p}
                        </p>
                      );
                    })}

                    {/* Code Snippet Box with Copy Button */}
                    {section.codeSnippet && (!questionSearch.trim() || section.codeSnippet.code.toLowerCase().includes(questionSearch.toLowerCase())) && (
                      <div className="mt-6 overflow-hidden border border-border-strong bg-subtle font-mono text-xs">
                        <div className="flex items-center justify-between border-b border-border-subtle bg-card px-4 py-2.5 text-text-secondary">
                          <div className="flex items-center gap-2">
                            <span className="h-2.5 w-2.5 rounded-full bg-t-crimson/70" />
                            <span className="h-2.5 w-2.5 rounded-full bg-t-amber/70" />
                            <span className="h-2.5 w-2.5 rounded-full bg-t-emerald/70" />
                            <span className="ml-1.5 text-[11px] text-text-primary">
                              {section.codeSnippet.filename || `${section.codeSnippet.language}.ts`}
                            </span>
                          </div>

                          <button
                            type="button"
                            onClick={() => handleCopyCode(section.codeSnippet!.code, idx)}
                            className="rounded border border-border-subtle/60 bg-canvas px-2 py-0.5 text-[11px] text-text-secondary hover:text-t-lime transition-colors"
                          >
                            {copiedCodeIndex === idx ? "✓ Copied" : "Copy Code"}
                          </button>
                        </div>

                        <pre className="overflow-x-auto p-4 text-[12px] leading-relaxed text-text-primary">
                          <code>{section.codeSnippet.code}</code>
                        </pre>
                      </div>
                    )}

                    {/* Callout Box */}
                    {section.callout && (
                      <div
                        className={`mt-6 border-l-2 p-5 text-sm leading-relaxed ${
                          section.callout.type === "important"
                            ? "border-t-lime/40 bg-t-lime/10 text-t-lime"
                            : section.callout.type === "tip"
                            ? "border-t-emerald/40 bg-t-emerald/10 text-t-emerald"
                            : "border-border-strong bg-card text-text-secondary"
                        }`}
                      >
                        <strong className="uppercase font-mono text-[10px] tracking-wider block mb-1">
                          {section.callout.type === "important"
                            ? "Important note"
                            : section.callout.type === "tip"
                            ? "Architecture pro-tip"
                            : "Context"}
                        </strong>
                        <p className="font-sans text-text-primary/90">{section.callout.text}</p>
                      </div>
                    )}
                  </section>
                );
              })}
            </div>

            {/* Interactive 60 Agencies Directory Component */}
            {post.slug === "top-tech-staffing-recruitment-agencies-india" && (
              <div className="mt-12 space-y-8" id="agency-directory">
                {/* Directory Controls Panel */}
                <div className="space-y-5 border border-border-strong bg-card p-6 sm:p-8">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <h3 className="display-md flex flex-wrap items-center gap-3 text-text-primary">
                        <span>60 verified tech recruitment agencies</span>
                        <span className="rounded-full bg-t-lime/15 border border-t-lime/30 px-2 py-0.5 text-xs font-mono text-t-lime">
                          {filteredAgencies.length} Active
                        </span>
                      </h3>
                      <p className="text-xs text-text-secondary mt-0.5 font-sans">
                        Filter by hiring domain, metropolitan hub, client companies, or tech roles
                      </p>
                    </div>

                    <a
                      href={post.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="self-start sm:self-auto inline-flex items-center gap-1.5  border border-border-strong bg-subtle px-3 py-1.5 text-xs font-mono text-text-primary hover:border-t-lime hover:text-t-lime transition-colors"
                    >
                      <span>Open raw Google Sheet ↗</span>
                    </a>
                  </div>

                  {/* Search Bar */}
                  <div className="relative">
                    <span aria-hidden="true" className="absolute left-3.5 top-1/2 -translate-y-1/2 font-display text-base italic text-t-lime">?</span>
                    <input
                      type="text"
                      value={agencySearch}
                      onChange={(e) => setAgencySearch(e.target.value)}
                      placeholder="Search by agency, client (e.g. Swiggy, Amazon, Citi), location (Bengaluru), or role (React)..."
                      className="w-full  border border-border-strong bg-subtle pl-10 pr-10 py-2.5 text-xs sm:text-sm text-text-primary placeholder-text-muted/60 focus:border-t-lime focus:outline-none transition-colors"
                    />
                    {agencySearch && (
                      <button
                        type="button"
                        onClick={() => setAgencySearch("")}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-mono text-text-secondary hover:text-text-primary px-1.5 py-0.5 rounded bg-subtle"
                      >
                        ✕
                      </button>
                    )}
                  </div>

                  {/* Category Filter Pills */}
                  <div className="space-y-2 pt-1">
                    <div className="text-[11px] font-mono text-text-secondary uppercase tracking-wider font-semibold">
                      Hiring Category:
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      <button
                        type="button"
                        onClick={() => setAgencyCategory("All")}
                        className={`rounded-lg px-2.5 py-1 text-xs font-mono transition-colors ${
                          agencyCategory === "All"
                            ? "bg-t-lime text-on-accent font-semibold"
                            : "bg-subtle text-text-secondary hover:text-text-primary"
                        }`}
                      >
                        All Categories ({hiringAgenciesList.length})
                      </button>
                      {agencyCategories.map((cat) => {
                        const count = hiringAgenciesList.filter((a) => a.category === cat).length;
                        return (
                          <button
                            key={cat}
                            type="button"
                            onClick={() => setAgencyCategory(cat)}
                            className={`rounded-lg px-2.5 py-1 text-xs font-mono transition-colors ${
                              agencyCategory === cat
                                ? "bg-t-lime text-on-accent font-semibold"
                                : "bg-subtle text-text-secondary hover:text-text-primary"
                            }`}
                          >
                            {cat} ({count})
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Metropolitan Hub Filter Pills */}
                  <div className="space-y-1.5 pt-1 border-t border-border-subtle/50">
                    <div className="text-[11px] font-mono text-text-secondary uppercase tracking-wider font-semibold">
                      Major Indian Tech Hub:
                    </div>
                    <div className="flex flex-wrap gap-1.5 text-xs font-mono">
                      {[
                        "All",
                        "Bengaluru",
                        "Hyderabad",
                        "Delhi-NCR",
                        "Pune",
                        "Mumbai",
                        "Chennai",
                      ].map((hub) => (
                        <button
                          key={hub}
                          type="button"
                          onClick={() => setAgencyHub(hub)}
                          className={`rounded px-2 py-0.5 border transition-colors ${
                            agencyHub === hub
                              ? "bg-t-emerald/20 border-t-emerald text-t-emerald font-semibold"
                              : "bg-subtle border-border-subtle/60 text-text-secondary hover:border-t-lime hover:text-text-primary"
                          }`}
                        >
                          {hub === "All" ? "All Hubs" : hub}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Directory Cards Grid */}
                <div className="grid gap-5 md:grid-cols-2">
                  {filteredAgencies.map((agency) => {
                    const isCopiedEmail = copiedAgencyEmailId === agency.id;
                    const isCopiedOutreach = copiedAgencyOutreachId === agency.id;

                    return (
                      <div
                        key={agency.id}
                        className="group flex flex-col justify-between border border-border-subtle bg-card p-6 transition-colors hover:border-border-strong"
                      >
                        <div className="space-y-3.5">
                          {/* Top Badges */}
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="rounded bg-t-lime/10 border border-t-lime/30 px-2 py-0.5 text-[10px] font-mono font-semibold text-t-lime">
                              {agency.category}
                            </span>
                            <span className="text-[11px] font-mono text-text-secondary truncate max-w-[200px]">
                              {agency.hubs[0] || "India"}
                            </span>
                          </div>

                          {/* Agency Title & Website Link */}
                          <div>
                            <h4 className="flex items-center justify-between gap-3 font-display text-2xl text-text-primary transition-colors group-hover:text-t-lime">
                              <span>{agency.name}</span>
                              {agency.website && (
                                <a
                                  href={agency.website}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-xs font-mono text-text-secondary hover:text-t-lime font-normal transition-colors"
                                  title="Visit Official Website"
                                >
                                  website ↗
                                </a>
                              )}
                            </h4>
                          </div>

                          {/* Associated Client Companies */}
                          {agency.companies.length > 0 && (
                            <div>
                              <div className="text-[10px] font-mono uppercase tracking-wider text-text-secondary font-semibold mb-1">
                                Known Client Companies:
                              </div>
                              <div className="flex flex-wrap gap-1">
                                {agency.companies.slice(0, 6).map((comp) => (
                                  <span
                                    key={comp}
                                    className="rounded bg-canvas px-1.5 py-0.5 border border-border-subtle/60 text-[10px] font-mono text-text-primary font-medium"
                                  >
                                    #{comp}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Tech Roles */}
                          {agency.roles.length > 0 && (
                            <div className="text-xs text-text-secondary">
                              <span className="font-mono text-[10px] uppercase text-text-secondary/70 font-semibold block mb-0.5">
                                Roles Recruited:
                              </span>
                              <span className="text-text-primary/90 text-[11px] leading-relaxed">
                                {agency.roles.join(" · ")}
                              </span>
                            </div>
                          )}

                          {/* Insider Notes / Hunting Tips */}
                          {agency.notes && (
                            <div className="rounded-lg bg-subtle/70 p-2.5 border border-border-subtle/50 text-[11px] text-text-secondary leading-relaxed">
                              <span className="mr-1 font-semibold text-t-lime">Note:</span>
                              <span>{agency.notes}</span>
                            </div>
                          )}
                        </div>

                        {/* Recruiter Contact & Action Strip */}
                        <div className="mt-5 pt-3.5 border-t border-border-subtle/60 space-y-2.5">
                          {agency.contactInfo && (
                            <div className="text-[11px] font-mono text-text-secondary truncate">
                              <span className="text-text-primary font-semibold">Contact: </span>
                              <span>{agency.contactInfo}</span>
                            </div>
                          )}

                          <div className="flex flex-wrap items-center gap-2 pt-1">
                            {agency.primaryEmail && (
                              <button
                                type="button"
                                onClick={() => handleCopyAgencyEmail(agency.primaryEmail!, agency.id)}
                                className="inline-flex items-center gap-1 rounded-lg border border-border-strong bg-subtle px-2.5 py-1 text-[11px] font-mono text-text-secondary hover:border-t-lime hover:text-t-lime transition-colors"
                                title={`Copy email: ${agency.primaryEmail}`}
                              >
                                <span>{isCopiedEmail ? "✓ Email copied" : "Copy email"}</span>
                              </button>
                            )}

                            <button
                              type="button"
                              onClick={() => handleCopyAgencyOutreach(agency)}
                              className="inline-flex items-center gap-1 rounded-lg border border-t-lime/40 bg-t-lime/10 px-2.5 py-1 text-[11px] font-mono text-t-lime hover:bg-t-lime hover:text-on-accent transition-colors"
                              title="Copy tailored recruiter outreach pitch"
                            >
                              <span>{isCopiedOutreach ? "✓ Pitch copied" : "Copy outreach"}</span>
                            </button>

                            {agency.linkedinUrl && (
                              <a
                                href={agency.linkedinUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="ml-auto text-[11px] font-mono text-text-secondary hover:text-t-lime transition-colors"
                              >
                                LinkedIn ↗
                              </a>
                            )}

                            {agency.careersUrl && (
                              <a
                                href={agency.careersUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-[11px] font-mono text-text-secondary hover:text-t-lime transition-colors"
                              >
                                Jobs Portal ↗
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {filteredAgencies.length === 0 && (
                  <div className="border-y border-border-subtle py-12 text-center font-display text-xl italic text-text-secondary">
                    No agencies match your active filters. Try clearing the search query or selecting &quot;All Categories&quot;.
                  </div>
                )}
              </div>
            )}

            {/* Interactive LCP Performance Sandbox */}
            {post.slug === "optimizing-lcp-core-web-vitals-enterprise-react" && (
              <LcpInteractiveLab />
            )}

            {/* Interactive CCDV-F Exam Suites: Segregated by Post */}
            {post.slug === "anthropic-claude-certified-developer-foundations-ccdv-f-guide" && (
              <CcdvfPart1Suite />
            )}

            {post.slug === "anthropic-ccdv-f-exam-quick-tips-trap-elimination-guide" && (
              <CcdvfPart2Suite
                trapSearch={trapSearch}
                setTrapSearch={setTrapSearch}
                filteredTrapRules={filteredTrapRules}
                handleCopyCheatSheet={handleCopyCheatSheet}
                copiedCheatSheet={copiedCheatSheet}
                examCheatSheetData={examCheatSheetData}
              />
            )}

            {post.slug === "anthropic-ccdv-f-interactive-mock-test-practice-scenarios" && (
              <CcdvfPart3Suite
                examScenarioSearch={examScenarioSearch}
                setExamScenarioSearch={setExamScenarioSearch}
                examDomainFilter={examDomainFilter}
                setExamDomainFilter={setExamDomainFilter}
                filteredExamScenarios={filteredExamScenarios}
                userSelectedAnswers={userSelectedAnswers}
                revealedRationales={revealedRationales}
                setRevealedRationales={setRevealedRationales}
                allRationalesExpanded={allRationalesExpanded}
                setAllRationalesExpanded={setAllRationalesExpanded}
                examScore={examScore}
                handleSelectScenarioAnswer={handleSelectScenarioAnswer}
                setUserSelectedAnswers={setUserSelectedAnswers}
              />
            )}

            {/* CCDV Series Bottom Crosslink Navigator */}
            {CCDV_SERIES.some((s) => s.slug === post.slug) && (
              <CcdvfSeriesBottomNav currentSlug={post.slug} />
            )}

            {/* Author Conversation Box */}
            <div className="mt-16 border-y border-border-strong py-10">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <img
                    src={site.headshotSrc}
                    alt={site.name}
                    className="h-14 w-14 rounded-full border-2 border-t-lime object-cover"
                  />
                  <div>
                    <h4 className="font-display text-2xl text-text-primary">Curated by {site.name}</h4>
                    <p className="text-xs text-text-secondary font-mono">
                      Software Engineer @ HashedIn by Deloitte · AWS Certified Developer
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href={site.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-accent !px-5 !py-2.5 text-[13px]"
                  >
                    Discuss on WhatsApp
                  </a>
                  <a
                    href={site.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-ghost !px-5 !py-2.5 text-[13px]"
                  >
                    LinkedIn ↗
                  </a>
                </div>
              </div>
              <p className="mt-4 text-xs sm:text-sm text-text-primary/85 leading-relaxed">
                Found this breakdown helpful? I regularly publish deep-dives on React 19, web performance, and enterprise frontend architecture. If you&apos;re preparing for engineering rounds or looking to collaborate, feel free to reach out!
              </p>
            </div>

            {/* Tags Cloud */}
            <div className="mt-12 pt-6 border-t border-border-subtle/60 flex flex-wrap items-center gap-2">
              <span className="font-mono text-xs text-text-secondary uppercase tracking-wider">Tags:</span>
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="chip"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          {/* Sticky Desktop Table of Contents Sidebar */}
          <aside className="hidden lg:block sticky top-28 space-y-6">
            <div className="border-t-2 border-t-lime pt-6">
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-text-muted">
                Table of Contents
              </h3>
              <nav className="mt-3 space-y-2">
                {post.content.sections.map((sec, i) => {
                  const isActive = activeSectionId === `section-${i}`;
                  return (
                    <a
                      key={i}
                      href={`#section-${i}`}
                      className={`block text-xs leading-snug transition-colors ${
                        isActive
                          ? "text-t-lime font-semibold pl-2 border-l-2 border-t-lime"
                          : "text-text-secondary hover:text-text-primary"
                      }`}
                    >
                      {sec.heading}
                    </a>
                  );
                })}
              </nav>

              <div className="mt-6 pt-4 border-t border-border-subtle/60">
                <button
                  type="button"
                  onClick={handleCopyPostLink}
                  className="btn-ink w-full justify-center !py-3 text-[13px]"
                >
                  {copiedLink ? "✓ Link Copied" : "Share This Article"}
                </button>
              </div>
            </div>
          </aside>
        </div>

        {/* Next Articles Navigation */}
        <div className="mt-16 pt-12 border-t border-border-subtle/60">
          <h2 className="display-md text-text-primary">More technical articles</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {relatedPosts.map((related) => (
              <Link key={related.slug} to={`/blog/${related.slug}`} className="group block">
                <div className="border-t border-border-strong py-7">
                  <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-t-lime">{related.category}</div>
                  <h3 className="mt-3 font-display text-2xl leading-snug text-text-primary transition-colors group-hover:text-t-lime">
                    {related.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-secondary line-clamp-2">{related.description}</p>
                  <div className="link-line mt-4 inline-block text-sm text-text-primary">
                    Read Article →
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </article>
    </>
  );
}
