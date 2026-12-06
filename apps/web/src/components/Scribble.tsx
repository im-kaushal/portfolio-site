/**
 * Handwritten margin note with a hand-drawn arrow, used sparingly (2–3 places) to point at
 * the things a recruiter should not miss. Decorative: the arrow is hidden from screen readers.
 */
type ArrowDir = "down-right" | "down" | "down-left";

const ARROWS: Record<ArrowDir, { d: string; head: string; box: string }> = {
  // Swoops down and to the right, ends pointing right.
  "down-right": { d: "M6 6 C 14 40, 40 58, 82 54", head: "M70 44 L84 54 L70 62", box: "0 0 92 70" },
  // Loops gently, ends pointing down.
  down: { d: "M20 4 C 4 20, 36 30, 24 58", head: "M14 48 L24 60 L33 49", box: "0 0 44 66" },
  // Swoops down and to the left, ends pointing left.
  "down-left": { d: "M86 6 C 78 40, 52 58, 10 54", head: "M22 44 L8 54 L22 62", box: "0 0 92 70" },
};

export function Arrow({ dir = "down-right", className = "" }: { dir?: ArrowDir; className?: string }) {
  const a = ARROWS[dir];
  return (
    <svg viewBox={a.box} fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d={a.d} />
      <path d={a.head} />
    </svg>
  );
}

export function Scribble({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <span className={`font-hand text-[26px] font-semibold leading-none text-t-lime ${className}`}>{children}</span>;
}
