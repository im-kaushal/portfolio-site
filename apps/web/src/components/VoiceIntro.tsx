import { useEffect, useRef, useState } from "react";
import { voiceIntro } from "../content/recruiter";
import { Icon } from "./telemetry/Icon";

function fmt(seconds: number) {
  if (!Number.isFinite(seconds)) return "0:00";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

/** Static bar heights so the waveform looks like speech, not a sine wave. */
const BARS = [30, 55, 42, 70, 48, 85, 60, 38, 66, 92, 58, 44, 74, 50, 36, 62, 80, 46, 68, 40, 56, 88, 52, 34, 64, 76, 45, 58];

/**
 * Voice intro player. Plays Kaushal's own recording (public/greeting.mp3).
 * Native <audio> underneath so it works with keyboard, screen readers and lock-screen controls.
 */
export function VoiceIntro({ className = "" }: { className?: string }) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const a = audioRef.current;
    if (!a) return;
    const onMeta = () => setDuration(a.duration);
    const onTime = () => setTime(a.currentTime);
    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    const onEnded = () => {
      setPlaying(false);
      setTime(0);
    };
    const onError = () => setFailed(true);
    a.addEventListener("loadedmetadata", onMeta);
    a.addEventListener("timeupdate", onTime);
    a.addEventListener("play", onPlay);
    a.addEventListener("pause", onPause);
    a.addEventListener("ended", onEnded);
    a.addEventListener("error", onError);
    if (a.readyState >= 1) onMeta();
    return () => {
      a.removeEventListener("loadedmetadata", onMeta);
      a.removeEventListener("timeupdate", onTime);
      a.removeEventListener("play", onPlay);
      a.removeEventListener("pause", onPause);
      a.removeEventListener("ended", onEnded);
      a.removeEventListener("error", onError);
    };
  }, []);

  const toggle = () => {
    const a = audioRef.current;
    if (!a) return;
    if (a.paused) void a.play().catch(() => setFailed(true));
    else a.pause();
  };

  const progress = duration ? time / duration : 0;
  const seek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const a = audioRef.current;
    if (!a || !duration) return;
    a.currentTime = (Number(e.target.value) / 1000) * duration;
  };

  if (failed) return null;

  return (
    <div
      className={`voice-intro relative overflow-hidden rounded-2xl border p-3 transition-colors sm:p-4 ${
        playing ? "border-t-lime/50 bg-t-lime/[0.06]" : "border-border-strong bg-raised/70"
      } ${className}`}
    >
      <audio ref={audioRef} src={voiceIntro.src} preload="metadata" />
      <div className="flex items-center gap-3 sm:gap-4">
        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? "Pause voice intro" : "Play voice intro from Kaushal"}
          className={`relative grid h-12 w-12 shrink-0 place-items-center rounded-full bg-t-lime text-on-accent transition-transform hover:scale-105 active:scale-95 ${
            playing ? "" : "voice-pulse"
          }`}
        >
          <Icon name={playing ? "pause" : "play"} className="h-5 w-5" strokeWidth={2.5} fill={playing ? "none" : "currentColor"} />
        </button>

        <div className="min-w-0 flex-1">
          <div className="flex items-baseline justify-between gap-2">
            <p className="truncate text-sm font-semibold text-text-primary">{voiceIntro.label}</p>
            <span className="shrink-0 font-mono text-[11px] tabular-nums text-text-muted">
              {playing || time > 0 ? fmt(time) : duration ? fmt(duration) : voiceIntro.fallbackDuration}
            </span>
          </div>

          {/* Waveform doubles as the progress bar; the range input on top makes it seekable. */}
          <div className="relative mt-2 h-7">
            <div className="flex h-full items-center gap-[3px]" aria-hidden="true">
              {BARS.map((h, i) => {
                const filled = i / BARS.length < progress;
                return (
                  <span
                    key={i}
                    className={`w-full rounded-full transition-colors ${filled ? "bg-t-lime" : "bg-text-muted/35"} ${
                      playing ? "voice-bar" : ""
                    }`}
                    style={{ height: `${h}%`, animationDelay: `${(i % 7) * 90}ms` }}
                  />
                );
              })}
            </div>
            <input
              type="range"
              min={0}
              max={1000}
              value={Math.round(progress * 1000)}
              onChange={seek}
              aria-label="Seek voice intro"
              aria-valuetext={`${fmt(time)} of ${fmt(duration)}`}
              className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
            />
          </div>
          <p className="mt-1 text-[11px] text-text-muted">{voiceIntro.hint}</p>
        </div>
      </div>
    </div>
  );
}
