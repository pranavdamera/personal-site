import Link from "next/link";
import { Github, ExternalLink, PlayCircle, FileText } from "lucide-react";

const SPEC = [
    { key: "demo", label: "live demo", icon: ExternalLink, primary: true },
    { key: "video", label: "watch demo", icon: PlayCircle },
    { key: "repo", label: "github", icon: Github },
    { key: "writeup", label: "case study", icon: FileText },
];

/**
 * Renders only the links that exist. A project with nothing published yet
 * says so plainly rather than shipping a dead button.
 */
export default function ProjectLinks({ links = {}, stage }) {
    const present = SPEC.filter((s) => links[s.key]);

    if (!present.length) {
        return (
            <p className="font-mono text-[11px] tracking-wide text-muted">
                {stage === "building"
                    ? "in development — demo and source going up as it lands"
                    : "demo and source going up soon"}
            </p>
        );
    }

    return (
        <div className="flex flex-wrap items-center gap-2">
            {present.map(({ key, label, icon: Icon, primary }) => (
                <Link
                    key={key}
                    href={links[key]}
                    target={links[key].startsWith("/") ? undefined : "_blank"}
                    rel="noreferrer"
                    className={`focus-ring group inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono text-[11px] tracking-wide transition-[transform,background-color,border-color,color] duration-300 hover:-translate-y-0.5 ${
                        primary
                            ? "border-[var(--moss)]/50 bg-[var(--moss-dim)]/40 text-ink hover:border-[var(--moss)] hover:bg-[var(--moss-dim)]/70"
                            : "border-[var(--edge)] text-muted hover:border-[var(--moss)]/50 hover:text-ink"
                    }`}
                >
                    <Icon className="h-3.5 w-3.5" />
                    {label}
                </Link>
            ))}
        </div>
    );
}
