"use client";

import { useEffect, useRef, useState } from "react";
import { Play, Pause } from "lucide-react";

const BARS = 28;

/** Small inline player: play/pause, scrubbable progress, reactive bars. */
export default function AudioPlayer({ src, label }) {
    const audioRef = useRef(null);
    const [playing, setPlaying] = useState(false);
    const [progress, setProgress] = useState(0);
    const [elapsed, setElapsed] = useState(0);
    const [total, setTotal] = useState(0);

    useEffect(() => {
        const a = audioRef.current;
        if (!a) return;
        const onTime = () => {
            setElapsed(a.currentTime);
            setProgress(a.duration ? a.currentTime / a.duration : 0);
        };
        const onMeta = () => setTotal(a.duration || 0);
        const onEnd = () => {
            setPlaying(false);
            setProgress(0);
        };
        a.addEventListener("timeupdate", onTime);
        a.addEventListener("loadedmetadata", onMeta);
        a.addEventListener("ended", onEnd);
        return () => {
            a.removeEventListener("timeupdate", onTime);
            a.removeEventListener("loadedmetadata", onMeta);
            a.removeEventListener("ended", onEnd);
        };
    }, []);

    const toggle = () => {
        const a = audioRef.current;
        if (!a) return;
        if (a.paused) {
            a.play();
            setPlaying(true);
        } else {
            a.pause();
            setPlaying(false);
        }
    };

    const seek = (e) => {
        const a = audioRef.current;
        if (!a || !a.duration) return;
        const r = e.currentTarget.getBoundingClientRect();
        a.currentTime = ((e.clientX - r.left) / r.width) * a.duration;
    };

    const clock = (s) =>
        `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

    return (
        <div className="flex items-center gap-4">
            <audio ref={audioRef} src={src} preload="metadata" />

            <button
                type="button"
                onClick={toggle}
                aria-label={`${playing ? "pause" : "play"} ${label}`}
                className="focus-ring grid h-10 w-10 flex-none place-items-center rounded-full border border-[var(--moss)]/50 bg-[var(--moss-dim)]/30 text-[var(--moss)] transition-[transform,background-color] duration-300 hover:scale-105 hover:bg-[var(--moss-dim)]/60"
            >
                {playing ? (
                    <Pause className="h-4 w-4" />
                ) : (
                    <Play className="h-4 w-4 translate-x-[1px]" />
                )}
            </button>

            <div className="flex-1">
                {/* bars double as the scrub track */}
                <div
                    onClick={seek}
                    role="slider"
                    tabIndex={0}
                    aria-label={`seek ${label}`}
                    aria-valuenow={Math.round(progress * 100)}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    className="focus-ring flex h-8 cursor-pointer items-center gap-[3px]"
                >
                    {Array.from({ length: BARS }).map((_, i) => {
                        const passed = i / BARS <= progress;
                        return (
                            <span
                                key={i}
                                className={`h-full flex-1 origin-center rounded-sm transition-colors duration-200 ${
                                    passed
                                        ? "bg-[var(--moss)]"
                                        : "bg-[var(--edge)]"
                                } ${playing ? "animate-bar" : ""}`}
                                style={{
                                    animationDelay: `${(i % 7) * 90}ms`,
                                    transform: playing
                                        ? undefined
                                        : `scaleY(${
                                              0.3 +
                                              0.55 *
                                                  Math.abs(
                                                      Math.sin(i * 1.7)
                                                  )
                                          })`,
                                }}
                            />
                        );
                    })}
                </div>
                <div className="flex justify-between pt-1 font-mono text-[10px] tracking-wide text-muted">
                    <span>{clock(elapsed)}</span>
                    <span>{total ? clock(total) : "--:--"}</span>
                </div>
            </div>
        </div>
    );
}
