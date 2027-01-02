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
    <div className="panel-ink flex items-center gap-4 p-4 sm:gap-5 sm:p-5 md:p-6">
      <button type="button" aria-label={playing ? "Pause Kaushal's audio introduction" : "Play Kaushal's audio introduction"}
        aria-pressed={playing} onClick={() => (playing ? ref.current?.pause() : void ref.current?.play())}
        className="flex h-12 w-12 shrink-0 sm:h-14 sm:w-14 items-center justify-center rounded-full border border-current transition hover:scale-105">
        {playing
          ? <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><rect x="2" y="2" width="4" height="12" fill="currentColor"/><rect x="10" y="2" width="4" height="12" fill="currentColor"/></svg>
          : <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2l9 6-9 6z" fill="currentColor"/></svg>}
      </button>
      <div className="min-w-0 flex-1">
        <p className="font-display text-lg italic">Hear it from Kaushal</p>
        <p className="text-sm opacity-70">A short recorded introduction, in his own voice.</p>
        <div className="mt-3 flex items-center gap-3" aria-hidden="true">
          <div className={`eq ${playing ? "playing" : ""}`}>{Array.from({length:14}).map((_,i)=><span key={i}/>)}</div>
          <div className="relative h-px flex-1 bg-current opacity-25">
            <div className="absolute inset-y-0 left-0 bg-current" style={{width:`${duration?(progress/duration)*100:0}%`}}/>
          </div>
          <span className="font-mono text-[11px] opacity-70">{fmt(progress)}{duration?` / ${fmt(duration)}`:""}</span>
        </div>
      </div>
      <audio ref={ref} src="/greeting.mp3" preload="metadata" onPlay={()=>setPlaying(true)} onPause={()=>setPlaying(false)}
        onEnded={()=>{setPlaying(false);setProgress(0);}}
        onLoadedMetadata={(e)=>setDuration(e.currentTarget.duration||0)}
        onTimeUpdate={(e)=>setProgress(e.currentTarget.currentTime)} />
    </div>
  );
}
