import Link from "next/link";
import PageTransition from "@/app/components/PageTransition";
import MusicShelf from "@/app/components/MusicShelf";
import SwaraKeys from "@/app/components/SwaraKeys";
import Reveal from "@/app/components/Reveal";

export const metadata = {
    title: "music · pranav damera",
    description: "bansuri solos and pieces played with friends.",
};

export default function Music() {
    return (
        <PageTransition>
            <main className="max-w-content mx-auto px-5 sm:px-8 pt-12 md:pt-20">
                <header className="max-w-prose pb-10 md:pb-14">
                    <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-[var(--moss)] pb-4">
                        music
                    </p>
                    <h1 className="text-3xl md:text-4xl font-semibold tracking-tight pb-5">
                        bansuri, mostly solo
                    </h1>
                    <p className="text-sm md:text-base leading-relaxed text-muted pb-4">
                        flute solos, plus whatever i end up playing with
                        friends. it&apos;s the half of me that doesn&apos;t
                        compile — though it did leak into{" "}
                        <Link
                            href="/projects"
                            className="link-underline focus-ring text-ink hover:text-[var(--moss)]"
                        >
                            BansuriAI
                        </Link>
                        , which listens to these notes and tries to name them.
                    </p>
                </header>

                <SwaraKeys />

                <section className="pt-14 md:pt-20">
                    <Reveal>
                        <MusicShelf />
                    </Reveal>
                </section>
            </main>
        </PageTransition>
    );
}
