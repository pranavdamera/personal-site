"use client";

import { useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import ProjectLinks from "@/app/components/ProjectLinks";
import VideoEmbed from "@/app/components/VideoEmbed";

const STAGE = {
    building: { label: "in development", tone: "var(--brass)" },
    prototype: { label: "prototype", tone: "var(--metal-lo)" },
    live: { label: "live", tone: "var(--moss)" },
};

/** Pulls a YouTube id out of a watch/short/embed URL, or passes an id through. */
function youtubeId(url) {
    if (!url) return null;
    const m = url.match(
        /(?:youtu\.be\/|v=|embed\/|shorts\/)([A-Za-z0-9_-]{11})/
    );
    if (m) return m[1];
    return /^[A-Za-z0-9_-]{11}$/.test(url) ? url : null;
}

export default function ProjectCard({ project, index }) {
    const [open, setOpen] = useState(false);
    const cardRef = useRef(null);
    const flagship = project.flagship;
    const stage = STAGE[project.stage] ?? STAGE.building;
    const videoId = youtubeId(project.links?.video);

    /* card-local pointer tracking for the hover sheen */
    const onMove = (e) => {
        const el = cardRef.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        el.style.setProperty("--cx", `${e.clientX - r.left}px`);
        el.style.setProperty("--cy", `${e.clientY - r.top}px`);
    };

    return (
        <article
            ref={cardRef}
            onPointerMove={onMove}
            className={`panel group relative overflow-hidden rounded-xl transition-[border-color,transform] duration-300 hover:border-[var(--moss)]/40 ${
                flagship
                    ? "p-6 md:p-9 border-[var(--moss)]/25"
                    : "p-5 md:p-7"
            }`}
        >
            {/* pointer-follow wash */}
            <span
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{
                    background:
                        "radial-gradient(420px circle at var(--cx, 50%) var(--cy, 50%), var(--glow), transparent 65%)",
                }}
                aria-hidden="true"
            />
            {flagship && (
                <span
                    className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--moss)] to-transparent opacity-60"
                    aria-hidden="true"
                />
            )}

            <div className="relative">
                {/* header */}
                <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-baseline gap-3">
                        <span className="font-mono text-[11px] tracking-[0.25em] text-muted">
                            {String(index + 1).padStart(2, "0")}
                        </span>
                        <div>
                            <h3
                                className={`font-semibold tracking-tight ${
                                    flagship
                                        ? "text-2xl md:text-4xl"
                                        : "text-xl md:text-2xl"
                                }`}
                            >
                                {project.name}
                            </h3>
                            <p className="pt-1 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
                                {project.kicker}
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-2">
                        {flagship && (
                            <span className="rounded-full border border-[var(--brass)]/50 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--brass)]">
                                flagship
                            </span>
                        )}
                        <span
                            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--edge)] px-2.5 py-1 font-mono text-[10px] tracking-wide text-muted"
                            title={`status: ${stage.label}`}
                        >
                            <span
                                className="h-1.5 w-1.5 rounded-full"
                                style={{ background: stage.tone }}
                            />
                            {stage.label}
                        </span>
                    </div>
                </div>

                {/* summary */}
                <p
                    className={`max-w-prose leading-relaxed text-muted ${
                        flagship
                            ? "pt-5 text-base md:text-lg"
                            : "pt-4 text-sm md:text-base"
                    }`}
                >
                    {project.summary}
                </p>

                {/* tags */}
                <div className="flex flex-wrap items-center gap-2 pt-5">
                    {project.tags.map((t) => (
                        <span
                            key={t}
                            className="rounded-full border border-[var(--edge)] px-2.5 py-1 font-mono text-[10px] tracking-wide text-muted transition-colors duration-300 group-hover:border-[var(--moss)]/30"
                        >
                            {t}
                        </span>
                    ))}
                </div>

                {/* flagship pipeline strip, always visible */}
                {flagship && (
                    <div className="scroll-fade -mx-1 mt-6 overflow-x-auto pb-1">
                        <div className="flex w-max items-center gap-2 px-1">
                            {project.pipeline.map((step, i) => (
                                <span
                                    key={step}
                                    className="flex items-center gap-2"
                                >
                                    <span className="whitespace-nowrap rounded border border-[var(--edge)] bg-[var(--elev)]/60 px-2.5 py-1.5 font-mono text-[10px] tracking-wide text-muted">
                                        {step}
                                    </span>
                                    {i < project.pipeline.length - 1 && (
                                        <span className="text-[var(--moss)]/60">
                                            →
                                        </span>
                                    )}
                                </span>
                            ))}
                        </div>
                    </div>
                )}

                {videoId && (
                    <div className="pt-6">
                        <VideoEmbed
                            id={videoId}
                            title={`${project.name} demo`}
                        />
                    </div>
                )}

                {/* links + expand control */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-6">
                    <ProjectLinks
                        links={project.links}
                        stage={project.stage}
                    />
                    <button
                        type="button"
                        onClick={() => setOpen((v) => !v)}
                        aria-expanded={open}
                        aria-controls={`${project.id}-detail`}
                        className="focus-ring inline-flex items-center gap-1.5 font-mono text-[11px] tracking-wide text-muted transition-colors duration-300 hover:text-[var(--moss)]"
                    >
                        {open ? "less" : "how it works"}
                        <ChevronDown
                            className={`h-3.5 w-3.5 transition-transform duration-300 ${
                                open ? "rotate-180" : ""
                            }`}
                        />
                    </button>
                </div>

                {/* expandable detail */}
                <div
                    id={`${project.id}-detail`}
                    className={`grid transition-[grid-template-rows,opacity] duration-500 ease-out ${
                        open
                            ? "grid-rows-[1fr] opacity-100 pt-6"
                            : "grid-rows-[0fr] opacity-0"
                    }`}
                >
                    <div className="overflow-hidden">
                        <div className="rule mb-6" />

                        <p className="max-w-prose text-sm leading-relaxed text-muted">
                            {project.detail}
                        </p>

                        {!flagship && (
                            <div className="scroll-fade -mx-1 mt-6 overflow-x-auto pb-1">
                                <div className="flex w-max items-center gap-2 px-1">
                                    {project.pipeline.map((step, i) => (
                                        <span
                                            key={step}
                                            className="flex items-center gap-2"
                                        >
                                            <span className="whitespace-nowrap rounded border border-[var(--edge)] bg-[var(--elev)]/60 px-2.5 py-1.5 font-mono text-[10px] tracking-wide text-muted">
                                                {step}
                                            </span>
                                            {i <
                                                project.pipeline.length - 1 && (
                                                <span className="text-[var(--moss)]/60">
                                                    →
                                                </span>
                                            )}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        )}

                        <div className="grid gap-6 pt-6 md:grid-cols-2">
                            <div>
                                <h4 className="pb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--moss)]">
                                    what it does
                                </h4>
                                <ul className="space-y-2">
                                    {project.capabilities.map((c) => (
                                        <li
                                            key={c}
                                            className="flex gap-2.5 text-sm leading-relaxed text-muted"
                                        >
                                            <span className="mt-[7px] h-1 w-1 flex-none rounded-full bg-[var(--moss)]" />
                                            {c}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div>
                                {project.scorecard && (
                                    <div className="pb-6">
                                        <h4 className="pb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--moss)]">
                                            example site score ·{" "}
                                            {project.scorecard.total}/100
                                        </h4>
                                        <div className="space-y-2.5">
                                            {project.scorecard.factors.map(
                                                (f) => (
                                                    <div key={f.label}>
                                                        <div className="flex justify-between pb-1 font-mono text-[10px] tracking-wide text-muted">
                                                            <span>
                                                                {f.label}
                                                            </span>
                                                            <span>
                                                                {f.value}
                                                            </span>
                                                        </div>
                                                        <div className="h-1 w-full overflow-hidden rounded-full bg-[var(--edge)]">
                                                            <div
                                                                className="h-full rounded-full bg-[var(--moss)] transition-[width] duration-700 ease-out"
                                                                style={{
                                                                    width: open
                                                                        ? `${f.value}%`
                                                                        : "0%",
                                                                }}
                                                            />
                                                        </div>
                                                    </div>
                                                )
                                            )}
                                        </div>
                                    </div>
                                )}

                                {project.swaras && (
                                    <div className="pb-6">
                                        <h4 className="pb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--moss)]">
                                            classes
                                        </h4>
                                        <div className="flex flex-wrap gap-1.5">
                                            {project.swaras.map((s) => (
                                                <span
                                                    key={s}
                                                    className="rounded border border-[var(--edge)] px-2 py-1 font-mono text-[10px] text-muted"
                                                >
                                                    {s}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                <h4 className="pb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--moss)]">
                                    stack
                                </h4>
                                <div className="flex flex-wrap gap-1.5">
                                    {project.stack.map((s) => (
                                        <span
                                            key={s}
                                            className="rounded border border-[var(--edge)] px-2 py-1 font-mono text-[10px] text-muted"
                                        >
                                            {s}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <p className="pt-6 font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--metal-lo)]">
                            demonstrates · {project.competency}
                        </p>
                    </div>
                </div>
            </div>
        </article>
    );
}
