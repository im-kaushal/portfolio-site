import type { ReactNode } from "react";

/**
 * Marquee: infinite horizontal strip, pauses on hover.
 * Pattern adapted from Magic UI (MIT) marquee, rebuilt with CSS animation
 * (see .animate-marquee in index.css) so it costs no JS bundle.
 * The duplicated copy is aria-hidden; reduced motion stops the animation
 * via the global prefers-reduced-motion rule in index.css.
 */
export function Marquee({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`group relative flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)] ${className}`}
    >
      <div className="flex shrink-0 animate-marquee items-center gap-3 pr-3 group-hover:[animation-play-state:paused]">
        {children}
      </div>
      <div
        aria-hidden="true"
        className="flex shrink-0 animate-marquee items-center gap-3 pr-3 group-hover:[animation-play-state:paused]"
      >
        {children}
      </div>
    </div>
  );
}
