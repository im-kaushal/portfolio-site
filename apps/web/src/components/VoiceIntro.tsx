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
const BARS = [40, 70, 55, 90, 45, 75, 60, 95, 50, 72, 58, 88, 42, 66, 80, 52, 70, 46, 62, 85, 48, 76];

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

  const shown = playing || time > 0 ? fmt(time) : duration ? fmt(duration) : voiceIntro.fallbackDuration;

  return (
    <div className={`card-elevation p-6 sm:p-8 ${className}`}>
      <audio ref={audioRef} src={voiceIntro.src} preload="metadata" />
      <div className="flex items-center gap-5">
        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? "Pause voice intro" : "Play voice intro from Kaushal"}
          className={`grid h-16 w-16 shrink-0 place-items-center rounded-full bg-t-lime text-on-accent transition-transform hover:scale-105 active:scale-95 ${
            playing ? "" : "voice-pulse"
          }`}
        >
          <Icon name={playing ? "pause" : "play"} className="h-6 w-6" strokeWidth={2.5} fill={playing ? "none" : "currentColor"} />
        </button>
        <div className="min-w-0">
          <p className="font-display text-[28px] leading-tight text-text-primary sm:text-[32px]">{voiceIntro.title}</p>
          <p className="mt-1 text-[15px] text-text-secondary">{voiceIntro.hint}</p>
        </div>
      </div>

      {/* Waveform doubles as the progress bar; the range input on top makes it seekable. */}
      <div className="mt-6 rounded-xl border border-border-strong/70 bg-raised/60 px-4 pb-3 pt-4">
        <div className="relative h-10">
          <div className="flex h-full items-center gap-[6px]" aria-hidden="true">
            {BARS.map((h, i) => {
              const filled = i / BARS.length < progress;
              return (
                <span
                  key={i}
                  className={`w-[5px] shrink-0 rounded-full transition-colors bg-t-lime ${
                    playing ? "voice-bar" : ""
                  }`}
                  style={{ height: `${h}%`, opacity: filled || playing ? 1 : 0.35 + (i % 3) * 0.25, animationDelay: `${(i % 7) * 90}ms` }}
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
        <div className="mt-2 flex justify-between font-mono text-[11px] uppercase tracking-[0.12em] text-text-muted">
          <span>Voice intro</span>
          <span className="tabular-nums">{shown}</span>
        </div>
      </div>
    </div>
  );
}
