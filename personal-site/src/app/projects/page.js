import PageTransition from "@/app/components/PageTransition";
import ProjectsExplorer from "@/app/components/ProjectsExplorer";

export const metadata = {
    title: "projects · pranav damera",
    description:
        "energy telemetry, geospatial intelligence, and real-time audio ML.",
};

export default function Projects() {
    return (
        <PageTransition>
            <main className="max-w-content mx-auto px-5 sm:px-8 pt-12 md:pt-20">
                <header className="max-w-prose pb-10 md:pb-14">
                    <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-[var(--moss)] pb-4">
                        projects
                    </p>
                    <h1 className="text-3xl md:text-4xl font-semibold tracking-tight pb-5">
                        computational systems that understand the physical
                        world
                    </h1>
                    <p className="text-sm md:text-base leading-relaxed text-muted">
                        four builds, four different competencies — distributed
                        telemetry, geospatial ML, infrastructure decision
                        support, and digital signal processing. filter by
                        domain, or open a card to see how it actually works.
                    </p>
                </header>

                <ProjectsExplorer />
            </main>
        </PageTransition>
    );
}
