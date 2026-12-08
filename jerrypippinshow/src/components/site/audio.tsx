import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { Pause, Play, X } from "lucide-react";
import type { Show } from "@/data/mock";

interface AudioState {
  current: Show | null;
  playing: boolean;
  time: number;
  duration: number;
  toggle: (show: Show) => void;
  seek: (t: number) => void;
  skip: (delta: number) => void;
  rate: number;
  setRate: (r: number) => void;
  close: () => void;
}

const AudioCtx = createContext<AudioState | null>(null);

export function useAudio() {
  const ctx = useContext(AudioCtx);
  if (!ctx) throw new Error("useAudio must be used inside AudioProvider");
  return ctx;
}

export function formatTime(sec: number) {
  if (!Number.isFinite(sec) || sec < 0) return "0:00";
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = Math.floor(sec % 60).toString().padStart(2, "0");
  return h ? `${h}:${m.toString().padStart(2, "0")}:${s}` : `${m}:${s}`;
}

export function AudioProvider({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLAudioElement>(null);
  const [current, setCurrent] = useState<Show | null>(null);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [rate, setRateState] = useState(1);

  useEffect(() => {
    const a = ref.current;
    if (!a) return;
    const onTime = () => setTime(a.currentTime);
    const onDur = () => setDuration(a.duration);
    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    a.addEventListener("timeupdate", onTime);
    a.addEventListener("loadedmetadata", onDur);
    a.addEventListener("play", onPlay);
    a.addEventListener("pause", onPause);
    a.addEventListener("ended", onPause);
    return () => {
      a.removeEventListener("timeupdate", onTime);
      a.removeEventListener("loadedmetadata", onDur);
      a.removeEventListener("play", onPlay);
      a.removeEventListener("pause", onPause);
      a.removeEventListener("ended", onPause);
    };
  }, []);

  const toggle = (show: Show) => {
    const a = ref.current;
    if (!a) return;
    if (current?.id !== show.id) {
      setCurrent(show);
      setTime(0);
      setDuration(show.durationSec ?? 0);
      a.playbackRate = rate;
      a.src = show.audioUrl;
      void a.play();
      return;
    }
    if (a.paused) void a.play();
    else a.pause();
  };

  const value: AudioState = {
    current,
    playing,
    time,
    duration,
    toggle,
    seek: (t) => {
      if (ref.current) ref.current.currentTime = t;
    },
    skip: (delta) => {
      if (ref.current) ref.current.currentTime = Math.max(0, ref.current.currentTime + delta);
    },
    rate,
    setRate: (r) => {
      setRateState(r);
      if (ref.current) ref.current.playbackRate = r;
    },
    close: () => {
      ref.current?.pause();
      setCurrent(null);
    },
  };

  return (
    <AudioCtx.Provider value={value}>
      {children}
      <audio ref={ref} preload="none" />
    </AudioCtx.Provider>
  );
}

export function ProgressBar({ label }: { label: string }) {
  const { time, duration, seek } = useAudio();
  return (
    <div className="flex items-center gap-3 text-sm text-muted-foreground">
      <span className="tabular-nums">{formatTime(time)}</span>
      <input
        type="range"
        min={0}
        max={duration || 0}
        step={1}
        value={Math.min(time, duration || 0)}
        onChange={(e) => seek(Number(e.target.value))}
        aria-label={label}
        className="h-11 flex-1 accent-gold"
      />
      <span className="tabular-nums">{formatTime(duration)}</span>
    </div>
  );
}

export function PlayButton({ show, size = "lg" }: { show: Show; size?: "lg" | "sm" }) {
  const { current, playing, toggle } = useAudio();
  const isPlaying = current?.id === show.id && playing;
  const dim = size === "lg" ? "size-16" : "size-12";
  return (
    <button
      type="button"
      onClick={() => toggle(show)}
      aria-label={isPlaying ? `Pause ${show.title}` : `Play ${show.title}`}
      className={`${dim} inline-flex shrink-0 items-center justify-center rounded-full bg-gold text-gold-foreground hover:brightness-95`}
    >
      {isPlaying ? <Pause className="size-7" /> : <Play className="size-7 translate-x-0.5" />}
    </button>
  );
}

export function MiniPlayer() {
  const { current, close } = useAudio();
  if (!current) return null;
  return (
    <>
      <div className="h-28" aria-hidden />
      <div role="region" aria-label="Now playing" className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-card">
        <div className="mx-auto grid max-w-6xl grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 px-4 py-2">
          <PlayButton show={current} size="sm" />
          <div className="min-w-0">
            <p className="truncate font-semibold">{current.title}</p>
            <ProgressBar label="Mini player position" />
          </div>
          <button type="button" onClick={close} aria-label="Close player" className="inline-flex size-11 items-center justify-center rounded-md hover:bg-tint">
            <X className="size-5" />
          </button>
        </div>
      </div>
    </>
  );
}
