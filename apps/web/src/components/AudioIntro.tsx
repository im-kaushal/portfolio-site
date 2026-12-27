import { useEffect, useRef, useState } from "react";

/** Kaushal's recorded audio introduction (/greeting.mp3). No autoplay. */
export function AudioIntro() {
  const ref = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => () => ref.current?.pause(), []);
  const fmt = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

  return (
    <div className="flex items-center gap-4 rounded-2xl border border-border-subtle bg-card/80 p-4 shadow-subtle">
      <button
        type="button"
        aria-label={playing ? "Pause Kaushal's audio introduction" : "Play Kaushal's audio introduction"}
        aria-pressed={playing}
        onClick={() => (playing ? ref.current?.pause() : void ref.current?.play())}
        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-t-lime text-on-accent transition hover:opacity-90"
      >
        {playing ? (
          <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><rect x="2" y="2" width="4" height="12" fill="currentColor"/><rect x="10" y="2" width="4" height="12" fill="currentColor"/></svg>
        ) : (
          <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2l9 6-9 6z" fill="currentColor"/></svg>
        )}
      </button>
      <div className="min-w-0 flex-1">
        <p className="font-display text-base text-text-primary">Hear it from Kaushal</p>
        <p className="text-sm text-text-muted">A short recorded introduction, in his own voice.</p>
        <div className="mt-2 flex items-center gap-2" aria-hidden="true">
          <div className="h-1 flex-1 overflow-hidden rounded-full bg-raised">
            <div className="h-full bg-t-lime transition-[width] duration-200" style={{ width: `${duration ? (progress / duration) * 100 : 0}%` }} />
          </div>
          <span className="font-mono text-[11px] text-text-muted">{fmt(progress)}{duration ? ` / ${fmt(duration)}` : ""}</span>
        </div>
      </div>
      <audio
        ref={ref}
        src="/greeting.mp3"
        preload="metadata"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => { setPlaying(false); setProgress(0); }}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration || 0)}
        onTimeUpdate={(e) => setProgress(e.currentTarget.currentTime)}
      />
    </div>
  );
}
