import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import PageTransition from "@/app/components/PageTransition";
import CopyEmail from "@/app/components/CopyEmail";
import { profile, socials } from "@/data/site";

export const metadata = {
    title: "contact · pranav damera",
    description: "get in touch.",
};

export default function Contact() {
    return (
        <PageTransition>
            <main className="max-w-content mx-auto px-5 sm:px-8 pt-12 md:pt-20">
                <header className="max-w-prose pb-10 md:pb-14">
                    <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-[var(--moss)] pb-4">
                        contact
                    </p>
                    <h1 className="text-3xl md:text-4xl font-semibold tracking-tight pb-5">
                        say hello
                    </h1>
                    <p className="text-sm md:text-base leading-relaxed text-muted">
                        open to conversations about defense, geospatial, and
                        energy systems — internships, collaborations, or just
                        an argument about how to make telemetry survive a bad
                        network. also happy to talk flute.
                    </p>
                </header>

                <div className="grid max-w-3xl gap-3 sm:grid-cols-3">
                    {socials.map((s) => (
                        <Link
                            key={s.label}
                            href={s.href}
                            target="_blank"
                            rel="noreferrer"
                            className="panel focus-ring group flex items-center justify-between rounded-lg px-4 py-4 transition-[transform,border-color] duration-300 hover:-translate-y-1 hover:border-[var(--moss)]/40"
                        >
                            <span>
                                <span className="block font-mono text-[11px] uppercase tracking-[0.2em]">
                                    {s.label}
                                </span>
                                <span className="block pt-1 font-mono text-[11px] text-muted">
                                    {s.handle}
                                </span>
                            </span>
                            <ArrowUpRight className="h-4 w-4 text-muted transition-[transform,color] duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--moss)]" />
                        </Link>
                    ))}
                </div>

                {profile.email && (
                    <div className="panel mt-3 flex max-w-3xl flex-wrap items-center justify-between gap-3 rounded-lg px-4 py-4">
                        <div>
                            <span className="block font-mono text-[11px] uppercase tracking-[0.2em]">
                                email
                            </span>
                            <Link
                                href={`mailto:${profile.email}`}
                                className="link-underline focus-ring block pt-1 font-mono text-[11px] text-muted hover:text-[var(--moss)]"
                            >
                                {profile.email}
                            </Link>
                        </div>
                        <CopyEmail email={profile.email} />
                    </div>
                )}
            </main>
        </PageTransition>
    );
}
