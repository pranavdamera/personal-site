import Link from "next/link";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import PageTransition from "@/app/components/PageTransition";
import SpotlightLink from "@/app/components/SpotlightLink";
import Reveal from "@/app/components/Reveal";
import SectionHeading from "@/app/components/SectionHeading";
import FocusAreas from "@/app/components/FocusAreas";
import { projects } from "@/data/projects";

export default function Home() {
    const flagship = projects.find((p) => p.flagship) ?? projects[0];

    return (
        <PageTransition>
            <main className="max-w-content mx-auto px-5 sm:px-8 pt-12 md:pt-20">
                {/* ── intro ─────────────────────────────────────────────── */}
                <section className="max-w-prose">
                    <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-[var(--moss)] pb-5">
                        software · physical-world systems
                    </p>
                    <h1 className="text-3xl md:text-[2.6rem] font-semibold leading-[1.15] tracking-tight pb-6">
                        hi, i&apos;m pranav. i build software and machine
                        learning for systems that touch the{" "}
                        <span className="metal-text">physical world</span>.
                    </h1>
                    <p className="text-base md:text-lg leading-relaxed text-muted pb-4">
                        energy infrastructure, geospatial intelligence,
                        telemetry, and signal processing — the places where a
                        model is the easy part and everything around it
                        (unreliable links, messy sensors, data nobody cleaned)
                        is the actual work.
                    </p>
                    <p className="text-base md:text-lg leading-relaxed text-muted">
                        i also play the bansuri. some of that ends up in the
                        code, and the rest of it is{" "}
                        <Link
                            href="/music"
                            className="link-underline focus-ring text-ink hover:text-[var(--moss)]"
                        >
                            over here
                        </Link>
                        .
                    </p>
                </section>

                {/* ── focus areas ───────────────────────────────────────── */}
                <section className="pt-16 md:pt-24">
                    <Reveal>
                        <SectionHeading
                            index="01"
                            title="what i'm pointed at"
                            aside="hover to focus"
                        />
                        <FocusAreas />
                    </Reveal>
                </section>

                {/* ── flagship teaser ───────────────────────────────────── */}
                <section className="pt-16 md:pt-24">
                    <Reveal>
                        <SectionHeading
                            index="02"
                            title="currently building"
                            aside={flagship.kicker}
                        />
                        <SpotlightLink
                            href="/projects"
                            className="panel panel-rule focus-ring group relative block overflow-hidden rounded-xl p-6 md:p-8 transition-[transform,border-color] duration-300 hover:-translate-y-1 hover:border-[var(--moss)]/40"
                        >
                            <div className="relative flex flex-wrap items-baseline gap-3 pb-3">
                                <h3 className="text-2xl md:text-3xl font-semibold tracking-tight">
                                    {flagship.name}
                                </h3>
                                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--brass)]">
                                    flagship
                                </span>
                            </div>
                            <p className="relative max-w-prose text-sm md:text-base leading-relaxed text-muted pb-5">
                                {flagship.summary}
                            </p>
                            <div className="relative flex flex-wrap items-center gap-2 pb-6">
                                {flagship.tags.map((t) => (
                                    <span
                                        key={t}
                                        className="rounded-full border border-[var(--edge)] px-2.5 py-1 font-mono text-[10px] tracking-wide text-muted"
                                    >
                                        {t}
                                    </span>
                                ))}
                            </div>
                            <span className="relative inline-flex items-center gap-1.5 font-mono text-xs tracking-wide text-[var(--moss)]">
                                see all four projects
                                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                            </span>
                        </SpotlightLink>
                    </Reveal>
                </section>

                {/* ── elsewhere ─────────────────────────────────────────── */}
                <section className="pt-16 md:pt-24">
                    <Reveal>
                        <SectionHeading index="03" title="elsewhere" />
                        <div className="grid gap-3 sm:grid-cols-3">
                            {[
                                {
                                    label: "github",
                                    href: "https://github.com/pranavdamera",
                                    sub: "@pranavdamera",
                                },
                                {
                                    label: "linkedin",
                                    href: "https://www.linkedin.com/in/psdamera/",
                                    sub: "/in/psdamera",
                                },
                                {
                                    label: "x",
                                    href: "https://x.com/pranav_damera",
                                    sub: "@pranav_damera",
                                },
                            ].map((l) => (
                                <Link
                                    key={l.label}
                                    href={l.href}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="panel focus-ring group flex items-center justify-between rounded-lg px-4 py-3 transition-[transform,border-color] duration-300 hover:-translate-y-1 hover:border-[var(--moss)]/40"
                                >
                                    <span>
                                        <span className="block font-mono text-[11px] uppercase tracking-[0.2em]">
                                            {l.label}
                                        </span>
                                        <span className="block pt-1 font-mono text-[11px] text-muted">
                                            {l.sub}
                                        </span>
                                    </span>
                                    <ArrowUpRight className="h-4 w-4 text-muted transition-[transform,color] duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--moss)]" />
                                </Link>
                            ))}
                        </div>
                    </Reveal>
                </section>
            </main>
        </PageTransition>
    );
}
