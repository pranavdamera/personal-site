"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import ProjectCard from "@/app/components/ProjectCard";
import { projects, domains } from "@/data/projects";

export default function ProjectsExplorer() {
    const [filter, setFilter] = useState("all");

    const shown = useMemo(
        () =>
            filter === "all"
                ? projects
                : projects.filter((p) => p.domains.includes(filter)),
        [filter]
    );

    return (
        <>
            <div className="flex flex-wrap items-center gap-2 pb-8">
                {["all", ...domains].map((d) => {
                    const active = filter === d;
                    return (
                        <button
                            key={d}
                            type="button"
                            onClick={() => setFilter(d)}
                            aria-pressed={active}
                            className={`focus-ring rounded-full border px-3 py-1.5 font-mono text-[11px] tracking-wide transition-[background-color,border-color,color,transform] duration-300 hover:-translate-y-0.5 ${
                                active
                                    ? "border-[var(--moss)]/60 bg-[var(--moss-dim)]/50 text-ink"
                                    : "border-[var(--edge)] text-muted hover:text-ink"
                            }`}
                        >
                            {d.toLowerCase()}
                        </button>
                    );
                })}
            </div>

            <motion.div layout className="flex flex-col gap-5 md:gap-7">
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
                            <ProjectCard
                                project={p}
                                index={projects.indexOf(p)}
                            />
                        </motion.div>
                    ))}
                </AnimatePresence>
            </motion.div>

            {!shown.length && (
                <p className="font-mono text-xs text-muted">
                    nothing here yet under that filter.
                </p>
            )}
        </>
    );
}
