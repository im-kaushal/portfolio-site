import { useEffect } from "react";

// Per-route SEO for the SPA: title, description, canonical, OpenGraph and
// Twitter cards. Static defaults for crawlers that do not run JS live in
// index.html; this keeps every route correct once the app boots.
export function usePageSeo(title: string, description: string, path: string) {
  useEffect(() => {
    const url = `https://www.kausal.in${path}`;
    document.title = title;
    const setMeta = (selector: string, attr: string, value: string) => {
      let el = document.head.querySelector<HTMLMetaElement>(selector);
      if (!el) {
        el = document.createElement("meta");
        const [kind, name] = selector.includes("property")
          ? ["property", selector.match(/"([^"]+)"/)?.[1] ?? ""]
          : ["name", selector.match(/"([^"]+)"/)?.[1] ?? ""];
        el.setAttribute(kind, name);
        document.head.appendChild(el);
      }
      el.setAttribute(attr, value);
    };
    setMeta('meta[name="description"]', "content", description);
    setMeta('meta[property="og:title"]', "content", title);
    setMeta('meta[property="og:description"]', "content", description);
    setMeta('meta[property="og:url"]', "content", url);
    setMeta('meta[name="twitter:title"]', "content", title);
    setMeta('meta[name="twitter:description"]', "content", description);
    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", url);
  }, [title, description, path]);
}
