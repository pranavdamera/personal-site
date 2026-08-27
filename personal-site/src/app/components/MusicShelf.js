"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Music2 } from "lucide-react";
import AudioPlayer from "@/app/components/AudioPlayer";
import VideoEmbed from "@/app/components/VideoEmbed";
import { pieces, kinds } from "@/data/music";

function PieceCard({ piece }) {
    return (
        <article className="panel group relative overflow-hidden rounded-xl p-5 md:p-6 transition-[border-color,transform] duration-300 hover:-translate-y-1 hover:border-[var(--moss)]/40">
            <div className="flex flex-wrap items-start justify-between gap-3 pb-4">
                <div>
                    <h3 className="text-lg md:text-xl font-semibold tracking-tight">
                        {piece.title}
                    </h3>
                    <p className="pt-1 font-mono text-[11px] tracking-wide text-muted">
                        {[piece.instrument, piece.with, piece.year]
                            .filter(Boolean)
                            .join(" · ")}
                    </p>
                </div>
                {piece.kind && (
                    <span className="rounded-full border border-[var(--edge)] px-2.5 py-1 font-mono text-[10px] tracking-wide text-muted">
                        {piece.kind}
                    </span>
                )}
            </div>

            {piece.note && (
                <p className="max-w-prose pb-5 text-sm leading-relaxed text-muted">
                    {piece.note}
                </p>
            )}

            {piece.youtube && (
                <div className="pb-4">
                    <VideoEmbed id={piece.youtube} title={piece.title} />
                </div>
            )}

            {piece.audio && (
                <AudioPlayer src={piece.audio} label={piece.title} />
            )}
        </article>
    );
}

export default function MusicShelf() {
    const [filter, setFilter] = useState("all");

    const shown = useMemo(
        () =>
            filter === "all"
                ? pieces
                : pieces.filter((p) => p.kind === filter),
        [filter]
    );

    if (!pieces.length) {
        return (
            <div className="panel relative overflow-hidden rounded-xl p-6 md:p-8">
                <span
                    className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--moss)] to-transparent opacity-50"
                    aria-hidden="true"
                />
                <Music2 className="h-5 w-5 text-[var(--moss)]" />
                <h2 className="pt-4 text-lg md:text-xl font-semibold tracking-tight">
                    recordings go here
                </h2>
                <p className="max-w-prose pt-3 text-sm leading-relaxed text-muted">
                    every piece gets a card with a player — an inline waveform
                    player for an audio file, or a click-to-load video for
                    anything filmed. add one by dropping an object into{" "}
                    <code className="rounded border border-[var(--edge)] px-1.5 py-0.5 font-mono text-[11px]">
                        src/data/music.js
                    </code>
                    ; the file has a commented template with every field.
                </p>
            </div>
        );
    }

    return (
        <>
            <div className="flex flex-wrap items-center gap-2 pb-8">
                {["all", ...kinds].map((k) => {
                    const active = filter === k;
                    return (
                        <button
                            key={k}
                            type="button"
                            onClick={() => setFilter(k)}
                            aria-pressed={active}
                            className={`focus-ring rounded-full border px-3 py-1.5 font-mono text-[11px] tracking-wide transition-[background-color,border-color,color,transform] duration-300 hover:-translate-y-0.5 ${
                                active
                                    ? "border-[var(--moss)]/60 bg-[var(--moss-dim)]/50 text-ink"
                                    : "border-[var(--edge)] text-muted hover:text-ink"
                            }`}
                        >
                            {k}
                        </button>
                    );
                })}
            </div>

            <motion.div layout className="grid gap-5 md:grid-cols-2">
                <AnimatePresence mode="popLayout" initial={false}>
                    {shown.map((p) => (
                        <motion.div
                            key={p.id}
                            layout
                            initial={{ opacity: 0, y: 14 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            transition={{
                                duration: 0.35,
                                ease: [0.4, 0, 0.2, 1],
                            }}
                        >
                            <PieceCard piece={p} />
                        </motion.div>
                    ))}
                </AnimatePresence>
            </motion.div>
        </>
    );
}
