import { FormEvent, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { site } from "../content/site";
import { copyToClipboard } from "../lib/clipboard";
import { playChime } from "../lib/audio";
import { downloadResume } from "../lib/downloadResume";
import { Magnetic } from "../components/ui/Magnetic";
import { Reveal } from "../components/ui/Chapter";

type Status = "idle" | "sending" | "ok" | "error";

/* Colours adapted for the ink panel (which inverts in dark mode). */
const inkText = "text-[rgb(var(--ink-panel-text))]";
const inkMuted = "text-[rgb(var(--ink-panel-text)/0.68)]";
const inkRule = "border-[rgb(var(--ink-panel-text)/0.22)]";
const inkGhost =
  "btn-ghost !border-[rgb(var(--ink-panel-text)/0.35)] !text-[rgb(var(--ink-panel-text))]";
const fieldClass =
  "mt-2 w-full border border-[rgb(var(--ink-panel-text)/0.3)] bg-transparent px-4 py-3 text-base text-[rgb(var(--ink-panel-text))] outline-none transition-colors placeholder:text-[rgb(var(--ink-panel-text)/0.4)] focus:border-[rgb(var(--gold))]";
const labelClass =
  "block text-[11px] font-semibold uppercase tracking-[0.18em] text-[rgb(var(--ink-panel-text)/0.68)]";

export function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [messageText, setMessageText] = useState("");
  const [topic, setTopic] = useState("role");

  // Automatically hide the success message after 5 seconds
  useEffect(() => {
    if (status === "ok") {
      const timer = setTimeout(() => {
        setStatus("idle");
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [status]);

  const handleCopy = async (value: string, key: string) => {
    const success = await copyToClipboard(value);
    if (success) {
      playChime();
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2500);
    }
  };

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setError("");

    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = messageText.trim() || String(data.get("message") ?? "").trim();

    if (!name || !email || message.length < 3) {
      setStatus("error");
      setError("Please provide your name, email, and a message.");
      return;
    }

    const payload = {
      name,
      email,
      topic,
      message,
      website: String(data.get("website") ?? ""),
      source: window.location.pathname,
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const body = (await res.json().catch(() => ({}))) as { message?: string | string[] };
        const msg = Array.isArray(body.message) ? body.message.join(" ") : body.message;
        throw new Error(msg || `Request failed (${res.status})`);
      }

      playChime();
      setStatus("ok");
      setMessageText("");
      form.reset();
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Could not send. Please email me directly.");
    }
  }

  const whatsappIntents = [
    { href: site.whatsappLinks.recruiter, title: "Recruiter", note: "Role inquiry" },
    { href: site.whatsappLinks.techChat, title: "Tech chat", note: "Architecture" },
    { href: site.whatsappLinks.coffee, title: "Coffee", note: "Say hello" },
  ];

  return (
    <section id="contact" aria-label="Contact" className="panel-ink">
      <div className="shell chapter">
        <Reveal>
          <p className="kicker">
            <span className="no">No. 11</span> Contact
          </p>
          <h2 className="display-huge mt-10 max-w-5xl">
            Let&rsquo;s build{" "}
            <em className="italic text-[rgb(var(--gold))]">something worth shipping.</em>
          </h2>
          <p className="lede mt-8 max-w-2xl">
            Open to full-stack, GenAI and forward-deployed roles with distributed teams, plus
            select freelance builds shipped end to end. Based in {site.location}.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a href={`mailto:${site.publicEmail}`} className="btn-accent">
              Email me
            </a>
            <a
              href={site.whatsappLinks.recruiter}
              target="_blank"
              rel="noopener noreferrer"
              className={inkGhost}
            >
              WhatsApp · {site.phoneDisplay}
            </a>
            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              className={inkGhost}
            >
              GitHub <span aria-hidden="true">↗</span>
            </a>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-12 md:mt-20 lg:grid-cols-2 lg:gap-20">
          {/* Direct lines */}
          <Reveal>
            <div className="flex items-baseline justify-between gap-4">
              <h3 className={`font-display text-3xl ${inkText}`}>Direct lines</h3>
              <span className={`inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] ${inkMuted}`}>
                <span aria-hidden="true" className="h-1.5 w-1.5 animate-pulse rounded-full bg-[rgb(var(--gold))]" />
                Active
              </span>
            </div>
            <p className={`mt-2 text-sm ${inkMuted}`}>Instant priority touchpoints</p>

            <p className={`${labelClass} mt-10`}>WhatsApp, by topic</p>
            <div className={`mt-3 border-b ${inkRule}`}>
              {whatsappIntents.map((intent) => (
                <a
                  key={intent.title}
                  href={intent.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group flex items-baseline justify-between gap-4 border-t ${inkRule} py-5`}
                >
                  <span className={`font-display text-2xl italic ${inkText} transition-colors group-hover:text-[rgb(var(--gold))]`}>
                    {intent.title}
                  </span>
                  <span className={`text-sm ${inkMuted}`}>
                    {intent.note} <span aria-hidden="true">↗</span>
                  </span>
                </a>
              ))}
            </div>

            <div className={`mt-10 border-b ${inkRule}`}>
              <div className={`flex items-center justify-between gap-4 border-t ${inkRule} py-5`}>
                <div>
                  <p className={`text-[11px] font-semibold uppercase tracking-[0.14em] ${inkMuted}`}>
                    Direct email
                  </p>
                  <p className={`mt-1 select-all text-[15px] ${inkText}`}>{site.publicEmail}</p>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(site.publicEmail, "email")}
                  className="shrink-0 rounded-full border border-[rgb(var(--ink-panel-text)/0.35)] min-h-[44px] px-4 py-2 text-xs font-semibold transition-colors hover:border-[rgb(var(--gold))]"
                >
                  {copiedKey === "email" ? "✓ Copied" : "Copy"}
                </button>
              </div>

              <div className={`flex items-center justify-between gap-4 border-t ${inkRule} py-5`}>
                <div>
                  <p className={`text-[11px] font-semibold uppercase tracking-[0.14em] ${inkMuted}`}>
                    Phone / WhatsApp
                  </p>
                  <p className={`mt-1 select-all text-[15px] ${inkText}`}>{site.phoneDisplay}</p>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(site.phoneDisplay, "phone")}
                  className="shrink-0 rounded-full border border-[rgb(var(--ink-panel-text)/0.35)] min-h-[44px] px-4 py-2 text-xs font-semibold transition-colors hover:border-[rgb(var(--gold))]"
                >
                  {copiedKey === "phone" ? "✓ Copied" : "Copy"}
                </button>
              </div>

              <div className={`flex items-center justify-between gap-4 border-t ${inkRule} py-5`}>
                <div>
                  <p className={`text-[11px] font-semibold uppercase tracking-[0.14em] ${inkMuted}`}>
                    LinkedIn profile
                  </p>
                  <p className={`mt-1 text-[15px] ${inkText}`}>in/im-kaushal</p>
                </div>
                <a
                  href={site.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-line shrink-0 text-sm"
                >
                  Open ↗
                </a>
              </div>

              <div className={`flex items-center justify-between gap-4 border-t ${inkRule} py-5`}>
                <div>
                  <p className={`text-[11px] font-semibold uppercase tracking-[0.14em] ${inkMuted}`}>
                    GitHub
                  </p>
                  <p className={`mt-1 text-[15px] ${inkText}`}>github.com/im-kaushal</p>
                </div>
                <a
                  href={site.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-line shrink-0 text-sm"
                >
                  Open ↗
                </a>
              </div>

              <div className={`flex items-center justify-between gap-4 border-t ${inkRule} py-5`}>
                <div>
                  <p className={`text-[11px] font-semibold uppercase tracking-[0.14em] ${inkMuted}`}>
                    Résumé (PDF)
                  </p>
                  <p className={`mt-1 text-[15px] ${inkText}`}>Full-stack & GenAI profile on this site; PDF below</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    playChime();
                    downloadResume("Kaushal_Kumar_Resume.pdf");
                  }}
                  className="shrink-0 rounded-full border border-[rgb(var(--ink-panel-text)/0.35)] min-h-[44px] px-4 py-2 text-xs font-semibold transition-colors hover:border-[rgb(var(--gold))]"
                >
                  Download PDF ↓
                </button>
              </div>
            </div>
          </Reveal>

          {/* Send a note */}
          <Reveal delay={0.08}>
            <h3 className={`font-display text-3xl ${inkText}`}>Send a note</h3>
            <p className={`mt-2 text-sm ${inkMuted}`}>Directly reaches my primary inbox</p>

            <form onSubmit={onSubmit} className="relative mt-10 space-y-6" noValidate>
              <div>
                <label htmlFor="contact-name" className={labelClass}>
                  Your name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  required
                  minLength={2}
                  maxLength={80}
                  placeholder="e.g. Priya Sharma"
                  className={fieldClass}
                />
              </div>

              <div>
                <label htmlFor="contact-email" className={labelClass}>
                  Email address
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  placeholder="e.g. priya@company.com"
                  className={fieldClass}
                />
              </div>

              <div>
                <label htmlFor="contact-topic" className={labelClass}>
                  Topic
                </label>
                <select
                  id="contact-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className={`${fieldClass} bg-[rgb(var(--ink-panel))]`}
                >
                  <option value="role">Full-Stack / GenAI / Forward-Deployed Role</option>
                  <option value="freelance">Freelance Project / Build</option>
                  <option value="advisory">Technical Advisory / Consultation</option>
                  <option value="tech">Architecture &amp; Engineering Discussion</option>
                  <option value="other">General Inquiries / Say Hello</option>
                </select>
              </div>

              <div>
                <label htmlFor="contact-message" className={labelClass}>
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value)}
                  required
                  minLength={3}
                  maxLength={4000}
                  rows={5}
                  placeholder="Role scope, engineering project, or any questions..."
                  className={fieldClass}
                />
              </div>

              <div className="absolute -left-[9999px]" aria-hidden>
                <label>
                  Website
                  <input name="website" tabIndex={-1} autoComplete="off" />
                </label>
              </div>

              <div className="pt-2">
                <Magnetic strength={0.2} className="w-full sm:w-auto">
                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="btn-accent w-full justify-center disabled:opacity-50 sm:w-auto"
                  >
                    {status === "sending" ? "Sending…" : "Send message →"}
                  </button>
                </Magnetic>
              </div>

              <AnimatePresence>
                {status === "ok" && (
                  <motion.div
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.3 }}
                    role="status"
                    className="border border-[rgb(var(--gold))] p-4 text-sm"
                  >
                    <p className="font-semibold">✓ Message delivered successfully.</p>
                    <p className={`mt-1 ${inkMuted}`}>
                      Thank you for getting in touch. I will reply promptly.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

              {status === "error" && (
                <div
                  role="alert"
                  className="border border-[rgb(var(--gold))] p-4 text-sm font-medium"
                >
                  {error}
                </div>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
